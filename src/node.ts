export interface VNode {
  type: string;
  attrs: Record<string, AttributeValue>;
  properties: Record<string, unknown>;
  children: Child[];
  key: string | null;
  ref: Element | null;
}

export type AttributeValue = string | true | undefined;

export type Child = VNode | string;
