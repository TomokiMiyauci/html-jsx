export interface VNode {
  type: string;
  attrs: Record<string, string>;
  properties: Record<string, unknown>;
  children: Child[];
  key: string | null;
  ref: Element | null;
}

export type Child = VNode | string;
