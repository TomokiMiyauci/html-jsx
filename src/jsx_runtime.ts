import type { IntrinsicElements as HTMLIntrinsicElements } from "./generated/html.d.ts";
import type { IntrinsicElements as SVGIntrinsicElements } from "./generated/svg.d.ts";
import type { IntrinsicElements as MathMLIntrinsicElements } from "./generated/mathml.d.ts";
import type { DomSetterTypes } from "./patch.d.ts";
import type { Children, VNode } from "./node.ts";
import type { OmitReadonly } from "./util.d.ts";

type AttributeValue = string | true | undefined;

type DomSetterOverrides<T> = Pick<
  DomSetterTypes,
  Extract<keyof T, keyof DomSetterTypes>
>;

type DomProperties<T> = Partial<
  Bound<
    Omit<OmitReadonly<OmitMethod<T>>, keyof DomSetterTypes> &
      DomSetterOverrides<T>
  >
> &
  Parent;

type IntrinsicMap<Elements extends Record<keyof Elements, Element>, Props> = {
  [K in keyof Elements]: DomProperties<Elements[K]> &
    (K extends keyof Props ? Props[K] : {}) & {
      /** The DOM element instance. */
      "$:ref"?: Elements[K];

      /** The key used to identify the element. */
      "$:key"?: string;
    };
};

export namespace JSX {
  export type Element = VNode;

  export type ElementType = keyof IntrinsicElements;

  export type IntrinsicElements = IntrinsicMap<
    HTMLElementTagNameMap,
    HTMLIntrinsicElements
  > &
    IntrinsicMap<SVGElementTagNameMap, SVGIntrinsicElements> &
    IntrinsicMap<MathMLElementTagNameMap, MathMLIntrinsicElements>;
}

interface Parent {
  children?: Children;
}

type Bound<T> = {
  [K in keyof T as `$${string & K}`]: T[K];
};

type OmitMethod<T> = {
  [K in keyof T as T[K] extends Function ? never : K]: T[K];
};

export function jsx(
  type: string,
  props: { children?: Children; "$:key"?: string; "$:ref"?: Element },
): JSX.Element {
  const attributes: Record<string, string> = {};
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
      const v = value as AttributeValue;

      if (v !== undefined) {
        const normalied = normalizeAttribute(v);

        attributes[key] = normalied;
      }
    }
  }

  return { type, attributes, properties, children, ref, key };
}

export const jsxs = jsx;

function normalizeAttribute(value: string | true): string {
  if (value === true) return "";

  return value;
}
