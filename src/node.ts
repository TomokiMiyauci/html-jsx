/**
 * A virtual node representing an element in the DOM.
 */
export interface VNode {
  /**
   * The type of the virtual node, which corresponds to the tag name of the element (e.g., 'div', 'span', etc.).
   */
  type: string;

  /**
   * The attributes of the virtual node, represented as a record of key-value pairs.
   * The keys are attribute names, and the values can be strings, true (for boolean attributes), or undefined (for absent attributes).
   */
  attributes: Record<string, AttributeValue>;
  /**
   * The properties of the virtual node, represented as a record of key-value pairs.
   * The keys are property names, and the values can be any JavaScript value.
   */
  properties: Record<string, unknown>;
  /**
   * The child nodes of the virtual node.
   */
  children: Child[];
  /**
   * A unique key for the virtual node, used for efficient diffing.
   */
  key: string | null;
  /**
   * A reference to the actual DOM element, if it exists.
   */
  ref: Element | null;
}

export type AttributeValue = string | true | undefined;

export type Child = VNode | string;

export type Children = Child | Child[];
