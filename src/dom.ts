import type { Anchor, Branch, Host } from "@miyauci/tree-reconciler";

export interface ElementMeta {
  type: "element";
  tagName: string;
  attrs: Record<string, string>;
  ref: Element | null;
  properties: Record<string, unknown>;
  namespace: string;
}

export interface TextMeta {
  type: "text";
  properties: Record<string, unknown>;
}

export interface ContainerMeta {
  type: "container";
}

export type DomMeta = ContainerMeta | ElementMeta | TextMeta;

export class DOMHost implements Host {
  readonly #bindings = new WeakMap<Branch, Node>();
  readonly #document: Document;
  readonly #container: ParentNode;
  readonly #metas: WeakMap<Branch, DomMeta>;

  constructor(
    document: Document,
    container: ParentNode,
    metas: WeakMap<Branch, DomMeta>,
  ) {
    this.#document = document;
    this.#container = container;
    this.#metas = metas;
  }

  adopt(prev: Branch, next: Branch): void {
    const node = this.#resolve(prev);
    this.#bindings.set(next, node);

    const p = this.#metas.get(prev)!;
    const n = this.#metas.get(next)!;

    if (p.type === "element" && n.type === "element") {
      for (const [key, value] of Object.entries(n.attrs)) {
        if (p.attrs[key] !== value) (node as Element).setAttribute(key, value);
      }
      for (const key of Object.keys(p.attrs)) {
        if (!(key in n.attrs)) (node as Element).removeAttribute(key);
      }
    }

    if (p.type === "container" || n.type === "container") return;

    for (const [key, value] of Object.entries(n.properties)) {
      if (!(key in p.properties) || p.properties[key] !== value) {
        Reflect.set(node, key, value);
      }
    }
    for (const key of Object.keys(p.properties)) {
      if (!(key in n.properties)) Reflect.set(node, key, null);
    }
  }

  create(vnode: Branch, at: Anchor): void {
    const node = this.#mount(vnode);

    // The container already exists in the document: nothing to insert.
    if (node === this.#container) return;

    this.#parentOf(at).insertBefore(node, this.#beforeOf(at));
  }

  move(vnode: Branch, at: Anchor): void {
    const parent = this.#parentOf(at);
    const node = this.#resolve(vnode);
    const before = this.#beforeOf(at);

    if ("moveBefore" in parent) parent.moveBefore(node, before);
    // Fallback for safari
    else parent.insertBefore(node, before);
  }

  remove(vnode: Branch): void {
    const node = this.#resolve(vnode);

    // The container is not owned: remove only what was placed in it.
    if (node === this.#container) {
      for (const child of vnode.children) this.remove(child);
      return;
    }

    node.parentNode?.removeChild(node);
  }

  #resolve(vnode: Branch): Node {
    const node = this.#bindings.get(vnode);

    if (!node) throw new Error("Branch is not bound to a DOM node");

    return node;
  }

  #parentOf(at: Anchor): Node | ParentNode {
    return at.parent ? this.#resolve(at.parent) : this.#container;
  }

  #beforeOf(at: Anchor): Node | null {
    return at.before ? this.#resolve(at.before) : null;
  }

  #mount(vnode: Branch): Node {
    const meta = this.#metas.get(vnode);

    if (!meta) throw new Error("Branch has no DomMeta");

    let node: Node;

    switch (meta.type) {
      case "container":
        node = this.#container;
        break;
      case "text":
        node = this.#document.createTextNode("");
        break;
      case "element": {
        const element =
          meta.ref ??
          this.#document.createElementNS(meta.namespace, meta.tagName);

        for (const [key, value] of Object.entries(meta.attrs)) {
          element.setAttribute(key, value);
        }

        node = element;
        break;
      }
    }

    this.#bindings.set(vnode, node);

    if (meta.type !== "container") {
      for (const [key, value] of Object.entries(meta.properties)) {
        Reflect.set(node, key, value);
      }
    }

    for (const child of vnode.children) {
      node.appendChild(this.#mount(child));
    }

    return node;
  }
}
