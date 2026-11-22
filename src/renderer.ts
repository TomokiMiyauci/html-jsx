import { JSX } from "./jsx_runtime.ts";
import { init, VNode, attributesModule, toVNode } from "snabbdom";
import { propsModule } from "./modules/props.ts";

export interface Root {
  render(element: JSX.Element): void;
}

export function createRoot(container: Node): Root {
  let prev: VNode = toVNode(container);

  const patch = init([attributesModule, propsModule]);

  return {
    render(element): void {
      const vnode: VNode = { ...prev, children: toVNodes(element) };

      prev = patch(prev, vnode);
    },
  };
}

function fromElement(element: JSX.Element): VNode {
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
    const children = element.map(fromElement);

    return {
      children,
      sel: undefined,
      key: undefined,
      data: undefined,
      elm: undefined,
      text: undefined,
    };
  }

  const children = element.children.map(fromElement);

  const key = normalizeKey(element.key, "key is not supported type");

  return {
    sel: element.type,
    children,
    data: { attrs: element.attrs, props: element.properties, key },
    elm: undefined,
    key,
    text: undefined,
  };
}

function normalizeKey(key: unknown, message: string): PropertyKey | undefined {
  if (key === null) return undefined;

  if (!isValidKey(key)) {
    console.warn(message);
    return;
  }

  return key;
}

function isValidKey(key: unknown): key is PropertyKey | undefined {
  switch (typeof key) {
    case "string":
    case "number":
    case "symbol":
    case "undefined": {
      return true;
    }
  }

  return false;
}

function toVNodes(element: JSX.Element): VNode[] {
  if (Array.isArray(element)) {
    const children = element.map(fromElement);

    return children;
  }

  return [fromElement(element)];
}
