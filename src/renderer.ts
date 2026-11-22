import { JSX } from "./jsx_runtime.ts";
import { init, VNode, attributesModule } from "snabbdom";
import { propsModule } from "./modules/props.ts";

export interface Root {
  render(element: JSX.Element): void;
}

export function createRoot(parent: Element): Root {
  const root = parent.ownerDocument.createElement("template");

  parent.append(root);

  let prev: VNode | undefined;

  const patch = init([attributesModule, propsModule]);

  return {
    render(element): void {
      const vnode = toVNode(element);

      prev = patch(prev ?? root, vnode);
    },
  };
}

function toVNode(element: JSX.Element): VNode {
  if (typeof element === "string") {
    return {
      text: element,
      sel: undefined,
      key: undefined,
      children: undefined,
      data: undefined,
      elm: undefined,
    };
  }

  if (Array.isArray(element)) {
    const children = element.map(toVNode);

    return {
      children,
      sel: undefined,
      key: undefined,
      data: undefined,
      elm: undefined,
      text: undefined,
    };
  }

  const children = element.children.map(toVNode);

  return {
    sel: element.type,
    children,
    data: { attrs: element.attrs, props: element.properties },
    elm: undefined,
    key: undefined,
    text: undefined,
  };
}
