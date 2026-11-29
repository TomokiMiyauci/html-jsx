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
    | { type: "fragment" };

  properties: Record<string, unknown>;
}

type DomNode = Element | Text;
type DomParent = Node & ParentNode;

export class DOMHost implements Host {
  readonly #bindings = new WeakMap<Branch, DomNode>();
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
    const p = this.#metas.get(prev)!;
    const n = this.#metas.get(next)!;

    // Fragment has no DOM node to adopt.
    if (p.meta.type === "fragment") return;

    const node = this.#resolve(prev);
    this.#bindings.set(next, node);

    if (
      node instanceof Element &&
      p.meta.type === "element" &&
      n.meta.type === "element"
    ) {
      for (const [key, value] of Object.entries(n.meta.attrs)) {
        if (!(key in p.meta.attrs) || p.meta.attrs[key] !== value) {
          node.setAttribute(key, value);
        }
      }

      for (const key of Object.keys(p.meta.attrs)) {
        if (!(key in n.meta.attrs)) {
          node.removeAttribute(key);
        }
      }
    }

    for (const [key, value] of Object.entries(n.properties)) {
      if (!(key in p.properties) || p.properties[key] !== value) {
        Reflect.set(node, key, value);
      }
    }

    for (const key of Object.keys(p.properties)) {
      if (!(key in n.properties)) {
        Reflect.set(node, key, null);
      }
    }
  }

  create(vnode: Branch, at: Anchor): void {
    const { parent, before } = this.#resolveAnchor(at);
    const nodes = this.#mount(vnode);

    // Insertion before the same anchor requires reverse order.
    for (const node of nodes) {
      parent.insertBefore(node, before);
    }
  }

  move(vnode: Branch, at: Anchor): void {
    const { parent, before } = this.#resolveAnchor(at);
    const nodes = this.#nodes(vnode);

    // Moving a range before one of its own nodes is a no-op.
    if (before && nodes.some((node) => node === before)) return;

    const moveBefore = (
      parent as DomParent & {
        moveBefore?: (node: Node, before: Node | null) => void;
      }
    ).moveBefore;

    // Existing nodes must be moved in forward order.
    for (const node of nodes) {
      if (moveBefore) {
        moveBefore.call(parent, node, before);
      } else {
        parent.insertBefore(node, before);
      }
    }
  }

  remove(vnode: Branch): void {
    for (const node of this.#nodes(vnode)) {
      node.parentNode?.removeChild(node);
    }
  }

  #resolve(vnode: Branch): DomNode {
    const node = this.#bindings.get(vnode);

    if (!node) {
      throw new Error("Branch is not bound to a DOM node");
    }

    return node;
  }

  /**
   * Resolve a logical anchor into an actual DOM insertion position.
   */
  #resolveAnchor(at: Anchor): {
    parent: DomParent;
    before: Node | null;
  } {
    const parent = this.#resolveParent(at.parent);

    const before = at.before
      ? this.#resolveBefore(at.before)
      : at.parent && this.#metas.get(at.parent)!.meta.type === "fragment"
        ? this.#nextNodeAfter(at.parent)
        : null;

    return { parent, before };
  }

  /**
   * Resolve the nearest actual DOM parent.
   * Fragments are transparent and are traversed upwards.
   */
  #resolveParent(vnode: Branch | null): DomParent {
    let current = vnode;

    while (current) {
      const meta = this.#metas.get(current);

      if (!meta) {
        throw new Error("Branch has no DomMeta");
      }

      if (meta.meta.type === "fragment") {
        current = current.parent;
        continue;
      }

      if (meta.meta.type !== "element") {
        throw new Error("Text branch cannot be a DOM parent");
      }

      return this.#resolve(current) as Element & ParentNode;
    }

    return this.#container as DomParent;
  }

  /**
   * Resolve the first actual DOM node at or after a logical branch.
   */
  #resolveBefore(vnode: Branch): Node | null {
    return this.#nodes(vnode)[0] ?? this.#nextNodeAfter(vnode);
  }

  /**
   * Find the next actual DOM node after a branch.
   *
   * Search following siblings, then ascend through fragments.
   * Stop when an actual element boundary is reached.
   */
  #nextNodeAfter(vnode: Branch): Node | null {
    let current = vnode;

    while (current.parent) {
      const parent = current.parent;
      const index = parent.children.indexOf(current);

      if (index < 0) {
        throw new Error("Branch is not present in its parent's children");
      }

      for (let i = index + 1; i < parent.children.length; i++) {
        const node = this.#nodes(parent.children[i])[0];

        if (node) return node;
      }

      const meta = this.#metas.get(parent);

      if (!meta) {
        throw new Error("Branch has no DomMeta");
      }

      // Do not cross an actual DOM element boundary.
      if (meta.meta.type === "element") {
        return null;
      }

      if (meta.meta.type !== "fragment") {
        throw new Error("Text branch cannot contain children");
      }

      current = parent;
    }

    return null;
  }

  /**
   * Return the top-level DOM nodes represented by a branch.
   * Fragment branches are recursively flattened.
   */
  #nodes(vnode: Branch): DomNode[] {
    const meta = this.#metas.get(vnode);

    if (!meta) {
      throw new Error("Branch has no DomMeta");
    }

    if (meta.meta.type === "fragment") {
      return vnode.children.flatMap((child) => this.#nodes(child));
    }

    return [this.#resolve(vnode)];
  }

  /**
   * Mount a branch and return its resulting DOM nodes.
   * Fragment branches do not receive bindings.
   */
  #mount(vnode: Branch): DomNode[] {
    const meta = this.#metas.get(vnode);

    if (!meta) {
      throw new Error("Branch has no DomMeta");
    }

    if (meta.meta.type === "fragment") {
      return vnode.children.flatMap((child) => this.#mount(child));
    }

    let node: DomNode;

    if (meta.meta.type === "text") {
      node = this.#document.createTextNode("");
    } else {
      node = meta.meta.ref ?? this.#document.createElement(meta.meta.tagName);

      for (const [key, value] of Object.entries(meta.meta.attrs)) {
        node.setAttribute(key, value);
      }
    }

    this.#bindings.set(vnode, node);

    for (const [key, value] of Object.entries(meta.properties)) {
      Reflect.set(node, key, value);
    }

    if (node instanceof Element) {
      for (const child of vnode.children) {
        for (const childNode of this.#mount(child)) {
          node.appendChild(childNode);
        }
      }
    }

    return [node];
  }
}
