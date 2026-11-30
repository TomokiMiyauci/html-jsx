import { Children } from "./jsx_runtime.ts";
import { Child } from "./node.ts";
import { DOMHost, DomMeta } from "./dom.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

export interface Root {
  render(element: Children): void;
}

export function createRoot(container: ParentNode): Root {
  const weakmap = new WeakMap<Branch, DomMeta>();
  const reconciler = new Reconciler(new DOMHost(document, container, weakmap));

  const rootVNode = Branch.of("#root", []);
  weakmap.set(rootVNode, { meta: { type: "container" }, properties: {} });

  return {
    render(children) {
      const next = Branch.of("#root", toVNodes(children, weakmap));
      weakmap.set(next, { meta: { type: "container" }, properties: {} });
      reconciler.update(next);
    },
  };
}

function toVNodes(children: Children, map: WeakMap<Branch, DomMeta>): Branch[] {
  if (Array.isArray(children)) return children.flatMap((c) => toVNodes(c, map));
  return [toVNode(children, map)];
}

function toVNode(child: Child, map: WeakMap<Branch, DomMeta>): Branch {
  if (typeof child === "string") {
    const vnode = Branch.of("#text");

    map.set(vnode, { meta: { type: "text" }, properties: { data: child } });

    return vnode;
  }

  const vnode = Branch.of(child.type, toVNodes(child.children, map));

  map.set(vnode, {
    meta: {
      type: "element",
      tagName: child.type,
      attrs: child.attrs,
      ref: child.ref,
    },
    properties: child.properties,
  });

  return vnode;
}
