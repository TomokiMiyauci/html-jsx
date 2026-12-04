import type { Anchor, Branch, Host } from "@miyauci/tree-reconciler";

/**
 * Metadata describing a DOM element branch.
 */
export interface ElementMeta {
  /** Identifies the metadata type. */
  type: "element";
  /** The element's local name. */
  tagName: string;
  /** The element's HTML attributes. */
  attrs: Record<string, string>;
  /** An existing element instance to use instead of creating a new one. */
  ref: Element | null;
  /** The DOM properties to assign to the element. */
  properties: Record<string, unknown>;
  /** The element's namespace URI. */
  namespace: string;
}

/**
 * Metadata describing a text branch.
 */
export interface TextMeta {
  /** Identifies the metadata type. */
  type: "text";
  /** The DOM properties to assign to the text node. */
  properties: Record<string, unknown>;
}

/**
 * Metadata describing the root container branch.
 */
export interface ContainerMeta {
  /** Identifies the metadata type. */
  type: "container";
}

/**
 * Metadata associated with a DOM branch.
 */
export type DomMeta = ContainerMeta | ElementMeta | TextMeta;

/**
 * Implements DOM operations for the tree reconciler.
 *
 * Maps branches to DOM nodes and applies structural and property updates
 * to the associated DOM tree.
 */
export class DOMHost implements Host {
  readonly #bindings = new WeakMap<Branch, Node>();
  readonly #document: Document;
  readonly #container: ParentNode;
  readonly #metas: WeakMap<Branch, DomMeta>;

  /**
   * Creates a DOM host for the specified container.
   *
   * @param document The document used to create DOM nodes.
   * @param container The root container for DOM operations.
   * @param metas Metadata associated with each branch.
   */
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
    return at.before && this.#resolve(at.before);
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
