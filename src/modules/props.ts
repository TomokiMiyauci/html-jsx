import type { Module, VNode, VNodeData } from "snabbdom";

export type Props = Record<string, unknown>;

type PropertyRecord = Map<string, unknown>;

const records = new WeakMap<Element, PropertyRecord>();

function setProperty(element: Element, key: string, value: unknown): void {
  let record = records.get(element);

  if (!record) {
    record = new Map();
    records.set(element, record);
  }

  if (!record.has(key)) {
    record.set(key, Reflect.get(element, key));
  }

  Reflect.set(element, key, value);
}

function restoreProperty(element: Element, key: string): void {
  const record = records.get(element);
  if (!record?.has(key)) return;

  Reflect.set(element, key, record.get(key));
  record.delete(key);

  if (record.size === 0) {
    records.delete(element);
  }
}

function updateProps(oldVnode: VNode, vnode: VNode): void {
  const element = vnode.elm;

  if (!element || element.nodeType !== 1) return;

  const elm = element as Element;
  const oldProps = (oldVnode.data as VNodeData | undefined)?.props ?? {};
  const props = (vnode.data as VNodeData | undefined)?.props ?? {};

  if (oldProps === props) return;

  // Restore removed properties.
  for (const key of Object.keys(oldProps)) {
    if (!(key in props)) {
      restoreProperty(elm, key);
    }
  }

  // Apply added or changed properties.
  for (const key of Object.keys(props)) {
    if (oldProps[key] !== props[key]) {
      setProperty(elm, key, props[key]);
    }
  }
}

export const propsModule = {
  create: updateProps,
  update: updateProps,
} satisfies Module;
