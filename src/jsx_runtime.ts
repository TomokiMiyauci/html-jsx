import type { HTMLAttributes } from "./html.d.ts";
import type { DomSetterTypes } from "./patch.d.ts";

type DomSetterOverrides<T> = Pick<
  DomSetterTypes,
  Extract<keyof T, keyof DomSetterTypes>
>;

type DomProperties<T> = Partial<
  Bound<
    Omit<OmitReadonly<DomAttributes<T>>, keyof DomSetterTypes> &
      DomSetterOverrides<T>
  >
> &
  Parent;

export namespace JSX {
  export type Element = Node | string | Element[];

  export type ElementType = keyof IntrinsicElements;

  export type IntrinsicElements = {
    [k in keyof HTMLElementTagNameMap]: DomProperties<
      HTMLElementTagNameMap[k]
    > &
      HTMLAttributes;
  };
}

export interface Node {
  type: string;
  attrs: Record<string, string>;
  properties: Record<string, unknown>;
  children: Child[];
}

export type Child = string | JSX.Element;
export type Children = Child | Child[];

export interface Parent {
  children?: Children;
}

type Bound<T> = {
  [K in keyof T as `$${string & K}`]: T[K];
};

type DomAttributes<T> = {
  [K in keyof T as T[K] extends Function ? never : K]: T[K];
};

export function jsx(type: Fragment, props: { children?: Child }): JSX.Element;
export function jsx(type: string, props: { children?: Child }): JSX.Element;
export function jsx(
  type: string | Fragment,
  props: { children?: Child },
): JSX.Element {
  if (type === Fragment) {
    return props.children ?? [];
  }

  const attrs: Record<string, string> = {};
  const properties: Record<string, unknown> = {};
  const { children: _children, ...rest } = props;
  const children = _children === undefined ? [] : [_children];

  for (const [key, value] of Object.entries(rest)) {
    if (key.startsWith("$")) {
      properties[key.slice(1)] = value;
    } else {
      attrs[key] = value;
    }
  }

  return { type, attrs, properties, children };
}

export function jsxs(
  type: Fragment,
  props: { children?: Child[] },
): JSX.Element;
export function jsxs(type: string, props: { children?: Child[] }): JSX.Element;
export function jsxs(
  type: string | Fragment,
  props: { children?: Child[] },
): JSX.Element {
  if (type === Fragment) {
    return props.children ?? [];
  }

  const attrs: Record<string, string> = {};
  const properties: Record<string, unknown> = {};
  const { children = [], ...rest } = props;

  for (const [key, value] of Object.entries(rest)) {
    if (key.startsWith("$")) {
      properties[key.slice(1)] = value;
    } else {
      attrs[key] = value;
    }
  }

  return { type, attrs, properties, children };
}

type IfEquals<X, Y, A = X, B = never> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? A : B;

type ReadonlyKeys<T> = {
  [P in keyof T]-?: IfEquals<
    { [Q in P]: T[P] },
    { -readonly [Q in P]: T[P] },
    never,
    P
  >;
}[keyof T];

type PickReadonly<T> = Pick<T, ReadonlyKeys<T>>;

type OmitReadonly<T> = Omit<T, keyof PickReadonly<T>>;

export const Fragment = Symbol();
type Fragment = typeof Fragment;
