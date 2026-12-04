# JSX

## Attributes

JSX attributes use three forms:

| Type            | Syntax   | Description     |
| --------------- | -------- | --------------- |
| HTML Attribute  | `name`   | HTML attribute  |
| DOM Property    | `$name`  | DOM property    |
| Custom Metadata | `$:name` | Custom metadata |

The `$` prefix denotes a DOM property, while `$:` denotes custom metadata.

### HTML Attributes

All attributes defined by the HTML standard are supported.

```tsx
const view = <input type="text" class="field" aria-label="Name" disabled />;
```

Boolean attributes can be specified with `true`.

### DOM Properties

Prefix DOM property names with `$`.

```tsx
const view = <input $value="Hello" $oninput={handleInput} />;
```

Supported properties are those defined in TypeScript's `lib.dom`, excluding `readonly` properties and methods.

Nested properties are not supported. For example, `$style.color` and `style={{ color: "red" }}` are not valid. Convert style objects to CSS strings before specifying them.

### Custom Metadata

Prefix custom metadata names with `$:`.

#### `$:key`

`key` identifies an element.

When multiple elements of the same type are used, each should have a unique value.

```tsx
const view = items.map((item) => <li $:key={item.id}>{item.name}</li>);
```

#### `$:ref`

`ref` specifies an existing DOM element instance.

```tsx
declare const input: HTMLInputElement;

const view = <input $:ref={input} />;
```

The value must be a DOM element instance, not a callback.

The same DOM element instance cannot be assigned as the `ref` of multiple elements simultaneously.

## Children

### Supported Types

Children can be `string` or `JSX.Element`. Use an array for multiple children.

```ts
type Child = string | JSX.Element;
type Children = Child | Child[];
```

Primitive values other than strings are not supported. This restriction may be relaxed in the future.

For conditional rendering, use an empty string when the condition is false.

```tsx
const view = condition ? <div /> : "";
```

### View Composition

Define views as regular JavaScript functions and compose them by calling those functions inside JSX.

```tsx
function Header() {
  return <header>Header</header>;
}

function Body() {
  return (
    <main>
      {Header()}
      <p>Hello, world!</p>
    </main>
  );
}

const view = Body();
```

Component syntax such as `<Header />` is not supported. Use regular function calls instead.

To return multiple elements, use an array. Fragment syntax (`<>...</>`) is not supported.

```tsx
function Article() {
  return [
    <section>
      <h2>Introduction</h2>
      <p>Getting started with the library.</p>
    </section>,
    <section>
      <h2>Usage</h2>
      <p>How to use the library.</p>
    </section>,
  ];
}
```

## Element Types

HTML, SVG, and MathML elements are supported.

Namespaces are resolved based on the parent element and the element type.

## Compiler Settings

Configure TypeScript's JSX settings as follows:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@miyauci/html-jsx"
  }
}
```
