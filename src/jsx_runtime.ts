import type { IntrinsicElements as HTMLIntrinsicElements } from "./generated/html.d.ts";
import type { IntrinsicElements as SVGIntrinsicElements } from "./generated/svg.d.ts";
import type { IntrinsicElements as MathMLIntrinsicElements } from "./generated/mathml.d.ts";
import type { DomSetterTypes } from "./patch.d.ts";
import type { Child, VNode } from "./node.ts";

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
  export type Element = VNode;

  export type ElementType = keyof IntrinsicElements;

  export interface IntrinsicAttributes {
    "$:key"?: string;
  }

  export type IntrinsicElements = {
    [k in keyof HTMLElementTagNameMap]: DomProperties<
      HTMLElementTagNameMap[k]
    > &
      HTMLIntrinsicElements[k] & {
        "$:ref"?: HTMLElementTagNameMap[k];
      };
  } & {
    [k in keyof SVGElementTagNameMap]: DomProperties<SVGElementTagNameMap[k]> &
      SVGIntrinsicElements[k] & {
        "$:ref"?: SVGElementTagNameMap[k];
      };
  } & {
    [k in keyof MathMLElementTagNameMap]: DomProperties<
      MathMLElementTagNameMap[k]
    > &
      (k extends keyof MathMLIntrinsicElements
        ? MathMLIntrinsicElements[k]
        : {}) & {
        "$:ref"?: MathMLElementTagNameMap[k];
      };
  };
}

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

export function jsx(
  type: string,
  props: { children?: Children; "$:key"?: string; "$:ref"?: Element },
): JSX.Element {
  const attrs: Record<string, string> = {};
  const properties: Record<string, unknown> = {};
  const {
    children: _children = [],
    "$:key": key = null,
    "$:ref": ref = null,
    ...rest
  } = props;
  const children = Array.isArray(_children) ? _children : [_children];

  for (const [key, value] of Object.entries(rest)) {
    if (key.startsWith("$")) {
      properties[key.slice(1)] = value;
    } else {
      attrs[key] = value;
    }
  }

  return { type, attrs, properties, children, ref, key };
}

export function jsxs(
  type: string,
  props: { children?: Child[]; "$:key"?: string | null; "$:ref"?: Element },
): JSX.Element {
  const attrs: Record<string, string> = {};
  const properties: Record<string, unknown> = {};
  const {
    children = [],
    "$:key": key = null,
    "$:ref": ref = null,
    ...rest
  } = props;

  for (const [key, value] of Object.entries(rest)) {
    if (key.startsWith("$")) {
      properties[key.slice(1)] = value;
    } else {
      attrs[key] = value;
    }
  }

  return { type, attrs, properties, children, ref, key };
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
