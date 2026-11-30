import type { Anchor, Branch, Host } from "@miyauci/tree-reconciler";

export interface DomMeta {
  meta:
    | {
        type: "element";
        tagName: string;
        attrs: Record<string, string>;
        ref: Element | null;
      }
    | { type: "text" }
    | { type: "container" };
  properties: Record<string, unknown>;
}

type DomNode = Element | Text;
type DomParent = Node & ParentNode;

export class DOMHost implements Host {
  readonly #bindings = new WeakMap<Branch, DomNode | DomParent>();
  readonly #document: Document;
  readonly #container: DomParent;
  readonly #metas: WeakMap<Branch, DomMeta>;

  constructor(
    document: Document,
    container: DomParent,
    metas: WeakMap<Branch, DomMeta>,
  ) {
    this.#document = document;
    this.#container = container;
    this.#metas = metas;
  }

  adopt(prev: Branch, next: Branch): void {
    const p = this.#metas.get(prev)!;
    const n = this.#metas.get(next)!;

    if (p.meta.type !== n.meta.type) {
      throw new Error(
        "Matched branches must have the same kind of node: include the type in the key",
      );
    }

    const node = this.#resolve(prev);
    this.#bindings.set(next, node);

    if (p.meta.type === "container") return;

    if (
      node instanceof Element &&
      p.meta.type === "element" &&
      n.meta.type === "element"
    ) {
      for (const [key, value] of Object.entries(n.meta.attrs)) {
        if (p.meta.attrs[key] !== value) node.setAttribute(key, value);
      }

      for (const key of Object.keys(p.meta.attrs)) {
        if (!(key in n.meta.attrs)) node.removeAttribute(key);
      }
    }
    for (const [key, value] of Object.entries(n.properties)) {
      if (!(key in p.properties) || p.properties[key] !== value)
        Reflect.set(node, key, value);
    }

    for (const key of Object.keys(p.properties)) {
      if (!(key in n.properties)) Reflect.set(node, key, null);
    }
  }

  create(vnode: Branch, at: Anchor): void {
    const meta = this.#metas.get(vnode);

    if (!meta) throw new Error("Branch has no DomMeta");

    if (meta.meta.type === "container") {
      this.#bindings.set(vnode, this.#container as DomNode);

      for (const child of vnode.children) {
        this.#container.appendChild(this.#mount(child));
      }

      return;
    }

    const parent = at.parent
      ? (this.#resolve(at.parent) as DomParent)
      : this.#container;
    const before = at.before ? (this.#resolve(at.before) as Node) : null;

    parent.insertBefore(this.#mount(vnode), before);
  }

  move(vnode: Branch, at: Anchor): void {
    const parent = this.#parentOf(at);
    const before = at.before ? (this.#resolve(at.before) as Node) : null;
    const node = this.#resolve(vnode) as Node;
    const moveBefore = (
      parent as { moveBefore?: (n: Node, b: Node | null) => void }
    ).moveBefore;

    if (moveBefore) moveBefore.call(parent, node, before);
    else parent.insertBefore(node, before);
  }

  remove(vnode: Branch): void {
    const node = this.#resolve(vnode) as Node;
    node.parentNode?.removeChild(node);
  }

  #parentOf(at: Anchor): DomParent {
    return at.parent
      ? (this.#resolve(at.parent) as DomParent)
      : this.#container;
  }

  #resolve(vnode: Branch): DomNode | DomParent {
    const meta = this.#metas.get(vnode);

    if (meta?.meta.type === "container") return this.#container;

    const node = this.#bindings.get(vnode);

    if (!node) throw new Error("Branch is not bound to a DOM node");

    return node;
  }

  #mount(vnode: Branch): DomNode {
    const meta = this.#metas.get(vnode);

    if (!meta) throw new Error("Branch has no DomMeta");

    if (meta.meta.type === "container")
      throw new Error("Container cannot be mounted");

    let node: DomNode;

    if (meta.meta.type === "text") {
      node = this.#document.createTextNode("");
    } else {
      node = meta.meta.ref ?? this.#document.createElement(meta.meta.tagName);

      for (const [key, value] of Object.entries(meta.meta.attrs))
        node.setAttribute(key, value);
    }

    this.#bindings.set(vnode, node);

    for (const [key, value] of Object.entries(meta.properties))
      Reflect.set(node, key, value);

    if (node instanceof Element) {
      for (const child of vnode.children) node.appendChild(this.#mount(child));
    }

    return node;
  }
}
