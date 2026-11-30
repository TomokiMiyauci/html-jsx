import { Children } from "./jsx_runtime.ts";
import { Child } from "./node.ts";
import { DOMHost, DomMeta } from "./dom.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

export class Renderer {
  #reconciler: Reconciler;
  #metas: WeakMap<Branch, DomMeta>;

  constructor(container: ParentNode, document?: Document) {
    const metas = new WeakMap<Branch, DomMeta>();

    if (!document && container.ownerDocument) {
      document = container.ownerDocument;
    }

    if (!document)
      throw new Error(
        "The container has no associated Document. An explicit Document is required.",
      );

    this.#metas = metas;
    this.#reconciler = new Reconciler(new DOMHost(document, container, metas));
  }

  render(children: Children): void {
    const next = Branch.of("#root", toBranches(children, this.#metas));
    this.#metas.set(next, { type: "container" });

    this.#reconciler.update(next);
  }

  clear(): void {
    this.#reconciler.clear();
  }
}

function toBranches(
  children: Children,
  map: WeakMap<Branch, DomMeta>,
): Branch[] {
  if (Array.isArray(children))
    return children.flatMap((c) => toBranches(c, map));

  return [toBranch(children, map)];
}

function toBranch(child: Child, map: WeakMap<Branch, DomMeta>): Branch {
  if (typeof child === "string") {
    const branch = Branch.of("#text");

    map.set(branch, { type: "text", properties: { data: child } });

    return branch;
  }

  const branch = Branch.of(child.type, toBranches(child.children, map));

  map.set(branch, {
    type: "element",
    tagName: child.type,
    attrs: child.attrs,
    ref: child.ref,
    properties: child.properties,
  });

  return branch;
}
