// Generated from vscode-custom-data.
// Do not edit manually.

export type AttributeValue = string | true;

// Provides literal completions without restricting arbitrary strings.
export type LiteralUnion<T extends string> = T | (string & Record<never, never>);

export interface HTMLAttributes {
    /**
     * The text direction. Possible values are either `ltr` (left to right) or `rtl` (right to left).
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Global_attributes/dir)
     */
    "dir"?: AttributeValue;
    
    /**
     * A `<boolean>` specifying whether to set the math-style to `normal` (if true) or `compact` (otherwise).
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Global_attributes/displaystyle)
     */
    "displaystyle"?: AttributeValue;
    
    /**
     * Used to set a hyperlink to a specified URI.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Global_attributes/href)
     */
    "href"?: AttributeValue;
    
    /**
     * Sets up a unique identifier associated with the element.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id)
     */
    "id"?: AttributeValue;
    
    /**
     * The logical class of token elements, which varies in typography.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/mathvariant)
     */
    "mathvariant"?: AttributeValue;
    
    /**
     * The loading of a resource has been aborted.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onabort)
     */
    "onabort"?: AttributeValue;
    
    /**
     * An element has lost focus (does not bubble).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onblur)
     */
    "onblur"?: AttributeValue;
    
    /**
     * The user agent can play the media, but estimates that not enough data has been loaded to play the media up to its end without having to stop for further buffering of content.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/oncanplay)
     */
    "oncanplay"?: AttributeValue;
    
    /**
     * The user agent can play the media up to its end without having to stop for further buffering of content.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/oncanplaythrough)
     */
    "oncanplaythrough"?: AttributeValue;
    
    /**
     * The change event is fired for <input>, <select>, and <textarea> elements when a change to the element's value is committed by the user.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onchange)
     */
    "onchange"?: AttributeValue;
    
    /**
     * A pointing device button has been pressed and released on an element.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onclick)
     */
    "onclick"?: AttributeValue;
    
    /**
     * The right button of the mouse is clicked (before the context menu is displayed).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/oncontextmenu)
     */
    "oncontextmenu"?: AttributeValue;
    
    /**
     * A pointing device button is clicked twice on an element.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondblclick)
     */
    "ondblclick"?: AttributeValue;
    
    /**
     * An element or text selection is being dragged (every 350ms).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondrag)
     */
    "ondrag"?: AttributeValue;
    
    /**
     * A drag operation is being ended (by releasing a mouse button or hitting the escape key).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondragend)
     */
    "ondragend"?: AttributeValue;
    
    /**
     * A dragged element or text selection enters a valid drop target.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondragenter)
     */
    "ondragenter"?: AttributeValue;
    
    /**
     * A dragged element or text selection leaves a valid drop target.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondragleave)
     */
    "ondragleave"?: AttributeValue;
    
    /**
     * An element or text selection is being dragged over a valid drop target (every 350ms).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondragover)
     */
    "ondragover"?: AttributeValue;
    
    /**
     * The user starts dragging an element or text selection.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondragstart)
     */
    "ondragstart"?: AttributeValue;
    
    /**
     * An element is dropped on a valid drop target.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondrop)
     */
    "ondrop"?: AttributeValue;
    
    /**
     * The duration attribute has been updated.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ondurationchange)
     */
    "ondurationchange"?: AttributeValue;
    
    /**
     * The media has become empty; for example, this event is sent if the media has already been loaded (or partially loaded), and the load() method is called to reload it.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onemptied)
     */
    "onemptied"?: AttributeValue;
    
    /**
     * Playback has stopped because the end of the media was reached.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onended)
     */
    "onended"?: AttributeValue;
    
    /**
     * A resource failed to load.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onerror)
     */
    "onerror"?: AttributeValue;
    
    /**
     * An element has received focus (does not bubble).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onfocus)
     */
    "onfocus"?: AttributeValue;
    
    /**
     * 
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onformchange)
     */
    "onformchange"?: AttributeValue;
    
    /**
     * 
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onforminput)
     */
    "onforminput"?: AttributeValue;
    
    /**
     * The value of an element changes or the content of an element with the attribute contenteditable is modified.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/oninput)
     */
    "oninput"?: AttributeValue;
    
    /**
     * A submittable element has been checked and doesn't satisfy its constraints.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/oninvalid)
     */
    "oninvalid"?: AttributeValue;
    
    /**
     * A key is pressed down.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onkeydown)
     */
    "onkeydown"?: AttributeValue;
    
    /**
     * A key is pressed down and that key normally produces a character value (use input instead).
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onkeypress)
     */
    "onkeypress"?: AttributeValue;
    
    /**
     * A key is released.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onkeyup)
     */
    "onkeyup"?: AttributeValue;
    
    /**
     * A resource and its dependent resources have finished loading.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onload)
     */
    "onload"?: AttributeValue;
    
    /**
     * The first frame of the media has finished loading.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onloadeddata)
     */
    "onloadeddata"?: AttributeValue;
    
    /**
     * The metadata has been loaded.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onloadedmetadata)
     */
    "onloadedmetadata"?: AttributeValue;
    
    /**
     * Progress has begun.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onloadstart)
     */
    "onloadstart"?: AttributeValue;
    
    /**
     * A pointing device button (usually a mouse) is pressed on an element.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmousedown)
     */
    "onmousedown"?: AttributeValue;
    
    /**
     * A pointing device is moved onto the element that has the listener attached.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmouseenter)
     */
    "onmouseenter"?: AttributeValue;
    
    /**
     * A pointing device is moved off the element that has the listener attached.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmouseleave)
     */
    "onmouseleave"?: AttributeValue;
    
    /**
     * A pointing device is moved over an element.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmousemove)
     */
    "onmousemove"?: AttributeValue;
    
    /**
     * A pointing device is moved off the element that has the listener attached or off one of its children.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmouseout)
     */
    "onmouseout"?: AttributeValue;
    
    /**
     * A pointing device is moved onto the element that has the listener attached or onto one of its children.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmouseover)
     */
    "onmouseover"?: AttributeValue;
    
    /**
     * A pointing device button is released over an element.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmouseup)
     */
    "onmouseup"?: AttributeValue;
    
    /**
     * 
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onmousewheel)
     */
    "onmousewheel"?: AttributeValue;
    
    /**
     * Playback has been paused.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpause)
     */
    "onpause"?: AttributeValue;
    
    /**
     * Playback has begun.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onplay)
     */
    "onplay"?: AttributeValue;
    
    /**
     * Playback is ready to start after having been paused or delayed due to lack of data.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onplaying)
     */
    "onplaying"?: AttributeValue;
    
    /**
     * The pointer is unlikely to produce any more events.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointercancel)
     */
    "onpointercancel"?: AttributeValue;
    
    /**
     * The pointer enters the active buttons state.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerdown)
     */
    "onpointerdown"?: AttributeValue;
    
    /**
     * Pointing device is moved inside the hit-testing boundary.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerenter)
     */
    "onpointerenter"?: AttributeValue;
    
    /**
     * Pointing device is moved out of the hit-testing boundary.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerleave)
     */
    "onpointerleave"?: AttributeValue;
    
    /**
     * The pointer was locked or released.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerlockchange)
     */
    "onpointerlockchange"?: AttributeValue;
    
    /**
     * It was impossible to lock the pointer for technical reasons or because the permission was denied.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerlockerror)
     */
    "onpointerlockerror"?: AttributeValue;
    
    /**
     * The pointer changed coordinates.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointermove)
     */
    "onpointermove"?: AttributeValue;
    
    /**
     * The pointing device moved out of hit-testing boundary or leaves detectable hover range.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerout)
     */
    "onpointerout"?: AttributeValue;
    
    /**
     * The pointing device is moved into the hit-testing boundary.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerover)
     */
    "onpointerover"?: AttributeValue;
    
    /**
     * The pointer leaves the active buttons state.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onpointerup)
     */
    "onpointerup"?: AttributeValue;
    
    /**
     * In progress.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onprogress)
     */
    "onprogress"?: AttributeValue;
    
    /**
     * The playback rate has changed.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onratechange)
     */
    "onratechange"?: AttributeValue;
    
    /**
     * The readyState attribute of a document has changed.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onreadystatechange)
     */
    "onreadystatechange"?: AttributeValue;
    
    /**
     * A form is reset.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onreset)
     */
    "onreset"?: AttributeValue;
    
    /**
     * The document view has been resized.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onresize)
     */
    "onresize"?: AttributeValue;
    
    /**
     * The document view or an element has been scrolled.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onscroll)
     */
    "onscroll"?: AttributeValue;
    
    /**
     * A seek operation completed.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onseeked)
     */
    "onseeked"?: AttributeValue;
    
    /**
     * A seek operation began.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onseeking)
     */
    "onseeking"?: AttributeValue;
    
    /**
     * Some text is being selected.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onselect)
     */
    "onselect"?: AttributeValue;
    
    /**
     * A contextmenu event was fired on/bubbled to an element that has a contextmenu attribute
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onshow)
     */
    "onshow"?: AttributeValue;
    
    /**
     * The user agent is trying to fetch media data, but data is unexpectedly not forthcoming.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onstalled)
     */
    "onstalled"?: AttributeValue;
    
    /**
     * A form is submitted.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onsubmit)
     */
    "onsubmit"?: AttributeValue;
    
    /**
     * Media data loading has been suspended.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onsuspend)
     */
    "onsuspend"?: AttributeValue;
    
    /**
     * The time indicated by the currentTime attribute has been updated.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/ontimeupdate)
     */
    "ontimeupdate"?: AttributeValue;
    
    /**
     * The volume has changed.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onvolumechange)
     */
    "onvolumechange"?: AttributeValue;
    
    /**
     * Playback has stopped because of a temporary lack of data.
     * 
     * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/onwaiting)
     */
    "onwaiting"?: AttributeValue;
    
    /**
     * Specifies a math-depth for the element. See the scriptlevel page for accepted values and mapping.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Global_attributes/scriptlevel)
     */
    "scriptlevel"?: AttributeValue;
}

export interface IntrinsicElements {
    /**
     * The `<annotation>` MathML element contains an annotation to the MathML expression in a textual format, for example LaTeX.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/annotation)
     */
    "annotation": HTMLAttributes & {
        /**
         * The encoding of the semantic information in the annotation.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/encoding)
         */
        "encoding"?: AttributeValue;
    };
    
    /**
     * The `<annotation-xml>` MathML element contains an annotation to the MathML expression in a textual format, for example LaTeX.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/annotation-xml)
     */
    "annotation-xml": HTMLAttributes;
    
    /**
     * The `<math>` MathML element is the top-level MathML element, used to write a single mathematical formula. It can be placed in HTML content where flow content is permitted.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/math)
     */
    "math": HTMLAttributes & {
        /**
         * Specifies the rendering mode. The values `block` and `inline` are allowed.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/display)
         */
        "display"?: AttributeValue;
        
        /**
         * Specifies the URI for the MathML namespace.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/xmlns)
         */
        "xmlns"?: AttributeValue;
    };
    
    /**
     * The `<merror>` MathML element is used to display contents as error messages. The intent of this element is to provide a standard way for programs that generate MathML from other input to report syntax errors.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/merror)
     */
    "merror": HTMLAttributes;
    
    /**
     * The `<mfrac>` MathML element is used to display fractions. It can also be used to mark up fraction-like objects such as binomial coefficients and Legendre symbols.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mfrac)
     */
    "mfrac": HTMLAttributes & {
        /**
         * A `<length-percentage>` indicating the thickness of the horizontal fraction line.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/linethickness)
         */
        "linethickness"?: AttributeValue;
    };
    
    /**
     * The `<mi>` MathML element indicates that the content should be rendered as an identifier such as function names, variables or symbolic constants. You can also have arbitrary text in it to mark up terms.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mi)
     */
    "mi": HTMLAttributes;
    
    /**
     * The `<mmultiscripts>` MathML element is used to attach an arbitrary number of subscripts and superscripts to an expression at once, generalizing the `<msubsup>` element. Scripts can be either prescripts (placed before the expression) or postscripts (placed after it).
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mmultiscripts)
     */
    "mmultiscripts": HTMLAttributes;
    
    /**
     * The `<mn>` MathML element represents a numeric literal which is normally a sequence of digits with a possible separator (a dot or a comma). However, it is also allowed to have arbitrary text in it which is actually a numeric quantity, for example "eleven".
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mn)
     */
    "mn": HTMLAttributes;
    
    /**
     * The `<mo>` MathML element represents an operator in a broad sense. Besides operators in strict mathematical meaning, this element also includes "operators" like parentheses, separators like comma and semicolon, or "absolute value" bars.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mo)
     */
    "mo": HTMLAttributes & {
        /**
         * A `<boolean>` indicating whether the operator is a fence (such as parentheses). There is no visual effect for this attribute.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/fence)
         */
        "fence"?: AttributeValue;
        
        /**
         * An enumerated attribute specifying how the operator is to be presented. For example, depending on the value, a different amount of space might be rendered on either side of the operator.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/form)
         */
        "form"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether the operator should be drawn bigger when math-style is set to normal.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/largeop)
         */
        "largeop"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the amount of space before the operator.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/lspace)
         */
        "lspace"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the maximum size of the operator when it is stretchy.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/maxsize)
         */
        "maxsize"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the minimum size of the operator when it is stretchy.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/minsize)
         */
        "minsize"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether attached under- and overscripts move to sub- and superscript positions when math-style is set to compact.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/movablelimits)
         */
        "movablelimits"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the amount of space after the operator.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/rspace)
         */
        "rspace"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether the operator is a separator (such as commas). There is no visual effect for this attribute.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/separator)
         */
        "separator"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether the operator stretches to the size of the adjacent element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/stretchy)
         */
        "stretchy"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether a stretchy operator should be vertically symmetric around the imaginary math axis (centered fraction line).
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/symmetric)
         */
        "symmetric"?: AttributeValue;
    };
    
    /**
     * The `<mover>` MathML element represents an operator in a broad sense. Besides operators in strict mathematical meaning, this element also includes "operators" like parentheses, separators like comma and semicolon, or "absolute value" bars.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mover)
     */
    "mover": HTMLAttributes & {
        /**
         * A `<boolean>` indicating whether the over script should be treated as an accent (i.e. drawn bigger and closer to the base expression).
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/accent)
         */
        "accent"?: AttributeValue;
    };
    
    /**
     * The `<mpadded>` MathML element is used to add extra padding and to set the general adjustment of position and size of enclosed contents.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mpadded)
     */
    "mpadded": HTMLAttributes & {
        /**
         * A `<length-percentage>` indicating the desired depth (below the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/depth)
         */
        "depth"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the desired height (above the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/height)
         */
        "height"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the horizontal location of the positioning point of the child content with respect to the positioning point of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/lspace)
         */
        "lspace"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the vertical location of the positioning point of the child content with respect to the positioning point of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/voffset)
         */
        "voffset"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the desired depth (below the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/width)
         */
        "width"?: AttributeValue;
    };
    
    /**
     * The `<mphantom>` MathML element is rendered invisibly, but dimensions (such as height, width, and baseline position) are still kept.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mphantom)
     */
    "mphantom": HTMLAttributes;
    
    /**
     * The `<mprescripts>` MathML element is used within an <mmultiscripts> element to indicate the start of the pre-scripts elements (subscripts and superscripts that are placed before the base expression).
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mprescripts)
     */
    "mprescripts": HTMLAttributes;
    
    /**
     * The `<mroot>` MathML element is used to display roots with an explicit index.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mroot)
     */
    "mroot": HTMLAttributes;
    
    /**
     * The `<mrow>` MathML element is used to group sub-expressions, which usually contain one or more operators with their respective operands. This element renders as a horizontal row containing its arguments.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mrow)
     */
    "mrow": HTMLAttributes;
    
    /**
     * The `<ms>` MathML element represents a string literal meant to be interpreted by programming languages and computer algebra systems.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/ms)
     */
    "ms": HTMLAttributes;
    
    /**
     * The `<mspace>` MathML element is used to display a blank space, whose size is set by its attributes.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mspace)
     */
    "mspace": HTMLAttributes & {
        /**
         * A `<length-percentage>` indicating the desired depth (below the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/depth)
         */
        "depth"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the desired height (above the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/height)
         */
        "height"?: AttributeValue;
        
        /**
         * A `<length-percentage>` indicating the desired depth (below the baseline) of the element.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/width)
         */
        "width"?: AttributeValue;
    };
    
    /**
     * The `<msqrt>` MathML element is used to display square roots (no index is displayed). The square root accepts only one argument, which leads to the following syntax: `<msqrt> base </msqrt>`.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/msqrt)
     */
    "msqrt": HTMLAttributes;
    
    /**
     * The `<mstyle>` MathML element is used to change the style of its children.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mstyle)
     */
    "mstyle": HTMLAttributes;
    
    /**
     * The `<msub>` MathML element is used to attach a subscript to an expression.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/msub)
     */
    "msub": HTMLAttributes;
    
    /**
     * The `<msubsup>` MathML element is used to attach both a subscript and a superscript, together, to an expression. 
     * 
     * It uses the following syntax: `<msubsup> base subscript superscript </msubsup>`.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/msubsup)
     */
    "msubsup": HTMLAttributes;
    
    /**
     * The `<msup>` MathML element is used is used to attach a superscript to an expression.
     * 
     * It uses the following syntax: `<msup> base superscript </msup>`.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/msup)
     */
    "msup": HTMLAttributes;
    
    /**
     * The `<mtable>` MathML element allows you to create tables or matrices. Its children are `<mtr>` elements (representing rows), each of them having `<mtd>` elements as its children (representing cells). These elements are similar to `<table>`, `<tr>` and `<td>` elements of HTML.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mtable)
     */
    "mtable": HTMLAttributes;
    
    /**
     * The `<mtd>` MathML element represents a cell in a table or a matrix. It may only appear in a `<mtr>` element. This element is similar to the `<td>` element of HTML.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mtd)
     */
    "mtd": HTMLAttributes & {
        /**
         * A non-negative integer value that indicates on how many columns does the cell extend.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/columnspan)
         */
        "columnspan"?: AttributeValue;
        
        /**
         * A non-negative integer value that indicates on how many rows does the cell extend.
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/rowspan)
         */
        "rowspan"?: AttributeValue;
    };
    
    /**
     * The `<mtext>` MathML element is used to render arbitrary text with no notational meaning, such as comments or annotations. 
     * To display text with notational meaning, use `<mi>`, `<mn>`, `<mo>` or `<ms>` instead.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mtext)
     */
    "mtext": HTMLAttributes;
    
    /**
     * The `<mtr>` MathML element represents a row in a table or a matrix. It may only appear in a `<mtable>` element and its children are `<mtd>` elements representing cells. This element is similar to the `<tr>` element of HTML.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/mtr)
     */
    "mtr": HTMLAttributes;
    
    /**
     * The `<munder>` MathML element is used to attach an accent or a limit under an expression. It uses the following syntax: `<munder> base underscript </munder>`
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/munder)
     */
    "munder": HTMLAttributes & {
        /**
         * A `<boolean>` indicating whether the under script should be treated as an accent (i.e. drawn bigger and closer to the base expression).
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/accentunder)
         */
        "accentunder"?: AttributeValue;
    };
    
    /**
     * The `<munderover>` MathML element is used to attach accents or limits both under and over an expression.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/munderover)
     */
    "munderover": HTMLAttributes & {
        /**
         * A `<boolean>` indicating whether the over script should be treated as an accent (i.e. drawn bigger and closer to the base expression).
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/accent)
         */
        "accent"?: AttributeValue;
        
        /**
         * A `<boolean>` indicating whether the under script should be treated as an accent (i.e. drawn bigger and closer to the base expression).
         * 
         * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/MathML/Attribute/accentunder)
         */
        "accentunder"?: AttributeValue;
    };
    
    /**
     * The `<semantics>` MathML element associates annotations with a MathML expression, for example its text source as a lightweight markup language or mathematical meaning expressed in a special XML dialect.
     * 
     * [MDN Reference](https://developer.mozilla.org/docs/Web/MathML/Reference/Element/semantics)
     */
    "semantics": HTMLAttributes;
}
