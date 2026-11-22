export interface VNode {
  type: string;
  attrs: Record<string, string>;
  properties: Record<string, unknown>;
  children: Child[];
  key: unknown;
  ref: Function | null;
}

export type Child = VNode | string;
