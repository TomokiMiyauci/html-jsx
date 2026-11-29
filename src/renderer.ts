import { JSX, Children } from "./jsx_runtime.ts";
import { DOMHost, DomMeta } from "./dom.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

export interface Root {
  render(element: JSX.Element): void;
}

export function createRoot(container: ParentNode): Root {
  const weakmap = new WeakMap<Branch, DomMeta>();

  const reconciler = new Reconciler(new DOMHost(document, container, weakmap));

  return {
    render(element): void {
      const vnode = toVNode(element, weakmap);

      reconciler.update(vnode);
    },
  };
}

function toVNode(element: Children, map: WeakMap<Branch, DomMeta>): Branch {
  if (typeof element === "string") {
    const vnode = Branch.of("#text");

    map.set(vnode, {
      meta: {
        type: "text",
      },
      properties: {
        data: element,
      },
    });

    return vnode;
  }

  if (Array.isArray(element)) {
    const children = element.map((child) => toVNode(child, map));

    const vnode = Branch.of("#", children);

    map.set(vnode, {
      meta: {
        type: "fragment",
      },
      properties: {},
    });

    return vnode;
  }

  const children = element.children.map((child) => toVNode(child, map));

  const vnode = Branch.of(element.type, children);

  map.set(vnode, {
    meta: {
      type: "element",
      tagName: element.type,
      attrs: element.attrs,
      ref: element.ref,
    },
    properties: element.properties,
  });

  return vnode;
}
