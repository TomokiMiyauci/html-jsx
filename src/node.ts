export interface Node {
  type: string;
  attrs: Record<string, string>;
  properties: Record<string, unknown>;
  children: Element[];
  key: unknown;
  ref: Function | null;
}

export type Element = Node | string | Element[];
