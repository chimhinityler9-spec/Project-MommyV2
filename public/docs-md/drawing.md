# Drawing

Retained Drawing objects and immediate drawing commands.

## Function index

| Function | Summary |
| --- | --- |
| [`cleardrawcache`](#cleardrawcache) | cleardrawcache removes every live Drawing object. |
| [`Drawing.new`](#drawing-new) | Drawing.new creates a Drawing object of the requested type. |
| [`DrawingImmediate.Circle`](#drawingimmediate-circle) | DrawingImmediate.Circle draws a circle outline. |
| [`DrawingImmediate.FilledCircle`](#drawingimmediate-filledcircle) | DrawingImmediate.FilledCircle draws a filled circle. |
| [`DrawingImmediate.FilledQuad`](#drawingimmediate-filledquad) | DrawingImmediate.FilledQuad draws a filled four-point shape. |
| [`DrawingImmediate.FilledRectangle`](#drawingimmediate-filledrectangle) | DrawingImmediate.FilledRectangle draws a filled rectangle. |
| [`DrawingImmediate.FilledTriangle`](#drawingimmediate-filledtriangle) | DrawingImmediate.FilledTriangle draws a filled triangle. |
| [`DrawingImmediate.GetPaint`](#drawingimmediate-getpaint) | DrawingImmediate.GetPaint returns the render signal for z_index. |
| [`DrawingImmediate.Line`](#drawingimmediate-line) | DrawingImmediate.Line draws a line. |
| [`DrawingImmediate.OutlinedText`](#drawingimmediate-outlinedtext) | DrawingImmediate.OutlinedText draws text with an outline. |
| [`DrawingImmediate.Quad`](#drawingimmediate-quad) | DrawingImmediate.Quad draws a four-point outline. |
| [`DrawingImmediate.Rectangle`](#drawingimmediate-rectangle) | DrawingImmediate.Rectangle draws a rectangle outline. |
| [`DrawingImmediate.Text`](#drawingimmediate-text) | DrawingImmediate.Text draws text. |
| [`DrawingImmediate.Triangle`](#drawingimmediate-triangle) | DrawingImmediate.Triangle draws a triangle outline. |
| [`DrawingObject.Remove`](#drawingobject-remove) | DrawingObject.Remove removes the Drawing object. |
| [`getrenderproperty`](#getrenderproperty) | getrenderproperty returns a Drawing object property. |
| [`isrenderobj`](#isrenderobj) | isrenderobj returns whether a value is a Drawing object. |
| [`setrenderproperty`](#setrenderproperty) | setrenderproperty sets a Drawing object property. |

## `cleardrawcache`

### Description

cleardrawcache removes every live Drawing object.

### Syntax

```luau
cleardrawcache() -> ()
```

### Aliases

`clear_draw_cache`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
cleardrawcache()
-- expected: the operation completes without returning a value
```

## `Drawing.new`

### Description

Drawing.new creates a Drawing object of the requested type.

### Syntax

```luau
Drawing.new(drawing_type: "Line" | "Circle" | "Square" | "Triangle" | "Text" | "Image" | "Quad") -> DrawingObject
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `drawing_type` | `"Line" | "Circle" | "Square" | "Triangle" | "Text" | "Image" | "Quad"` | Drawing primitive name passed to Drawing.new. |

### Returns

Returns `DrawingObject`.

### Errors

Raises an argument error when `drawing_type` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local result = Drawing.new("Line")
print(result) -- expected: DrawingObject
```

## `DrawingImmediate.Circle`

### Description

DrawingImmediate.Circle draws a circle outline.

### Syntax

```luau
DrawingImmediate.Circle(point_a: Vector2, radius: number, color: Color3, opacity: number, sides: integer, thickness: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `radius` | `number` | Circle radius in screen pixels. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `sides` | `integer` | Number of line segments used to approximate the circle. |
| `thickness` | `number` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Circle(Vector2.new(20, 20), 1.0, Color3.fromRGB(255, 255, 255), 1.0, 1, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.FilledCircle`

### Description

DrawingImmediate.FilledCircle draws a filled circle.

### Syntax

```luau
DrawingImmediate.FilledCircle(point_a: Vector2, radius: number, color: Color3, sides: integer, opacity: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `radius` | `number` | Circle radius in screen pixels. |
| `color` | `Color3` | Color applied to the item. |
| `sides` | `integer` | Number of line segments used to approximate the circle. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.FilledCircle(Vector2.new(20, 20), 1.0, Color3.fromRGB(255, 255, 255), 1, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.FilledQuad`

### Description

DrawingImmediate.FilledQuad draws a filled four-point shape.

### Syntax

```luau
DrawingImmediate.FilledQuad(point_a: Vector2, point_b: Vector2, point_c: Vector2, point_d: Vector2, color: Color3, opacity: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `point_c` | `Vector2` | Screen-space point used by the primitive. |
| `point_d` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.FilledQuad(Vector2.new(20, 20), Vector2.new(120, 20), Vector2.new(120, 80), Vector2.new(20, 80), Color3.fromRGB(255, 255, 255), 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.FilledRectangle`

### Description

DrawingImmediate.FilledRectangle draws a filled rectangle.

### Syntax

```luau
DrawingImmediate.FilledRectangle(point_a: Vector2, point_b: Vector2, color: Color3, opacity: number, rounding: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `rounding` | `number` | Corner radius in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.FilledRectangle(Vector2.new(20, 20), Vector2.new(120, 20), Color3.fromRGB(255, 255, 255), 1.0, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.FilledTriangle`

### Description

DrawingImmediate.FilledTriangle draws a filled triangle.

### Syntax

```luau
DrawingImmediate.FilledTriangle(point_a: Vector2, point_b: Vector2, point_c: Vector2, color: Color3, opacity: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `point_c` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.FilledTriangle(Vector2.new(20, 20), Vector2.new(120, 20), Vector2.new(120, 80), Color3.fromRGB(255, 255, 255), 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.GetPaint`

### Description

DrawingImmediate.GetPaint returns the render signal for z_index. DrawingImmediate commands are accepted only while one of these callbacks is running.

### Syntax

```luau
DrawingImmediate.GetPaint(z_index: integer) -> MadiumSignal
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `z_index` | `integer` | Paint order. Lower values run before higher values. |

### Returns

Returns `MadiumSignal`.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local result = DrawingImmediate.GetPaint(1)
print(result) -- expected: MadiumSignal
```

## `DrawingImmediate.Line`

### Description

DrawingImmediate.Line draws a line.

### Syntax

```luau
DrawingImmediate.Line(point_a: Vector2, point_b: Vector2, color: Color3, opacity: number, thickness: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `thickness` | `number` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Line(Vector2.new(20, 20), Vector2.new(120, 20), Color3.fromRGB(255, 255, 255), 1.0, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.OutlinedText`

### Description

DrawingImmediate.OutlinedText draws text with an outline.

### Syntax

```luau
DrawingImmediate.OutlinedText(point_a: Vector2, font: integer, font_size: number, color: Color3, opacity: number, outline_color: Color3, outline_opacity: number, text: string, centered: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `font` | `integer` | Drawing font identifier. |
| `font_size` | `number` | Font height in screen pixels. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `outline_color` | `Color3` | Color used for the text outline. |
| `outline_opacity` | `number` | Outline opacity from 0 for transparent to 1 for opaque. |
| `text` | `string` | Text displayed or copied by the operation. |
| `centered` | `boolean` | Whether the text position is treated as its horizontal center. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.OutlinedText(Vector2.new(20, 20), 1, 14, Color3.fromRGB(255, 255, 255), 1.0, Color3.fromRGB(255, 255, 255), 1.0, "sample", true) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.Quad`

### Description

DrawingImmediate.Quad draws a four-point outline.

### Syntax

```luau
DrawingImmediate.Quad(point_a: Vector2, point_b: Vector2, point_c: Vector2, point_d: Vector2, color: Color3, opacity: number, thickness: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `point_c` | `Vector2` | Screen-space point used by the primitive. |
| `point_d` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `thickness` | `number` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Quad(Vector2.new(20, 20), Vector2.new(120, 20), Vector2.new(120, 80), Vector2.new(20, 80), Color3.fromRGB(255, 255, 255), 1.0, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.Rectangle`

### Description

DrawingImmediate.Rectangle draws a rectangle outline.

### Syntax

```luau
DrawingImmediate.Rectangle(point_a: Vector2, point_b: Vector2, color: Color3, opacity: number, rounding: number, thickness: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `rounding` | `number` | Corner radius in screen pixels. |
| `thickness` | `number` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Rectangle(Vector2.new(20, 20), Vector2.new(120, 20), Color3.fromRGB(255, 255, 255), 1.0, 1.0, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.Text`

### Description

DrawingImmediate.Text draws text.

### Syntax

```luau
DrawingImmediate.Text(point_a: Vector2, font: integer, font_size: number, color: Color3, opacity: number, text: string, centered: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `font` | `integer` | Drawing font identifier. |
| `font_size` | `number` | Font height in screen pixels. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `text` | `string` | Text displayed or copied by the operation. |
| `centered` | `boolean` | Whether the text position is treated as its horizontal center. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Text(Vector2.new(20, 20), 1, 14, Color3.fromRGB(255, 255, 255), 1.0, "sample", true) -- expected: the operation completes without returning a value
end)
```

## `DrawingImmediate.Triangle`

### Description

DrawingImmediate.Triangle draws a triangle outline.

### Syntax

```luau
DrawingImmediate.Triangle(point_a: Vector2, point_b: Vector2, point_c: Vector2, color: Color3, opacity: number, thickness: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point_a` | `Vector2` | Screen-space point used by the primitive. |
| `point_b` | `Vector2` | Screen-space point used by the primitive. |
| `point_c` | `Vector2` | Screen-space point used by the primitive. |
| `color` | `Color3` | Color applied to the item. |
| `opacity` | `number` | Opacity from 0 for transparent to 1 for opaque. |
| `thickness` | `number` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside a `DrawingImmediate.GetPaint` callback or when a supplied drawing value is invalid.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local paint = DrawingImmediate.GetPaint(0)
local connection = paint:Connect(function()
    DrawingImmediate.Triangle(Vector2.new(20, 20), Vector2.new(120, 20), Vector2.new(120, 80), Color3.fromRGB(255, 255, 255), 1.0, 1.0) -- expected: the operation completes without returning a value
end)
```

## `DrawingObject.Remove`

### Description

DrawingObject.Remove removes the Drawing object.

### Syntax

```luau
DrawingObject.Remove() -> ()
```

### Aliases

`DrawingObject.Destroy`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local object = Drawing.new("Line")
object:Remove() -- expected: the operation completes without returning a value
```

## `getrenderproperty`

### Description

getrenderproperty returns a Drawing object property.

### Syntax

```luau
getrenderproperty(object: DrawingObject, property: string) -> any
```

### Aliases

`get_render_property`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `DrawingObject` | Object whose state or member is accessed. |
| `property` | `string` | Case-sensitive property or callback name. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `object` or `property` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local result = getrenderproperty(Drawing.new("Line"), "sample")
print(result) -- expected: any
```

## `isrenderobj`

### Description

isrenderobj returns whether a value is a Drawing object.

### Syntax

```luau
isrenderobj(value: any) -> boolean
```

### Aliases

`isrenderobject`, `is_render_obj`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns true when a value is a Drawing object, otherwise false.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
local result = isrenderobj("sample")
print(result) -- expected: boolean
```

## `setrenderproperty`

### Description

setrenderproperty sets a Drawing object property.

### Syntax

```luau
setrenderproperty(object: DrawingObject, property: string, value: any) -> ()
```

### Aliases

`set_render_property`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `DrawingObject` | Object whose state or member is accessed. |
| `property` | `string` | Case-sensitive property or callback name. |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `object` or `property` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

DrawingImmediate calls are valid only inside a callback connected to DrawingImmediate.GetPaint.

### Example

```luau
setrenderproperty(Drawing.new("Line"), "sample", "sample")
-- expected: the operation completes without returning a value
```

## `DrawingObject` properties

Which properties exist depends on the type passed to `Drawing.new`. Reading or writing a property the type doesn't have raises an error.

| Member | Type | Applies to | Access | Description |
| --- | --- | --- | --- | --- |
| `Visible` | `boolean` | All | Read/write | Whether the object is drawn. |
| `ZIndex` | `integer` | All | Read/write | Draw order; higher values draw on top. |
| `Transparency` | `number` | All | Read/write | Opacity from 0 (invisible) to 1 (opaque). |
| `Color` | `Color3` | All | Read/write | Fill or stroke colour. |
| `Position` | `Vector2` | Circle, Square, Text, Image | Read/write | Screen position in pixels. For Circle it is the centre. |
| `Size` | `Vector2` | Square, Image | Read/write | Width and height in pixels. |
| `Size` | `number` | Text | Read/write | Text size in pixels. |
| `From`, `To` | `Vector2` | Line | Read/write | Start and end points. |
| `PointA`, `PointB`, `PointC` | `Vector2` | Triangle, Quad | Read/write | Corner points. |
| `PointD` | `Vector2` | Quad | Read/write | Fourth corner point. |
| `Thickness` | `number` | Line, Circle, Square, Triangle, Quad | Read/write | Stroke width in pixels. |
| `Filled` | `boolean` | Circle, Square, Triangle, Quad | Read/write | Whether the shape is filled instead of outlined. |
| `Radius` | `number` | Circle | Read/write | Radius in pixels. |
| `NumSides` | `integer` | Circle | Read/write | Number of segments used to draw the circle. |
| `Text` | `string` | Text | Read/write | Displayed text. |
| `TextBounds` | `Vector2` | Text | Read-only | Size of the rendered text in pixels. |
| `Font` | `integer` | Text | Read/write | A value from `Drawing.Fonts`. |
| `Center` (alias `Centered`) | `boolean` | Text | Read/write | Whether the text is centred horizontally on `Position`. |
| `Outline` (alias `Outlined`) | `boolean` | Text | Read/write | Whether the text has an outline. |
| `OutlineColor` | `Color3` | Text | Read/write | Outline colour. |
| `OutlineOpacity` (alias `OutlineTransparency`) | `number` | Text | Read/write | Outline opacity from 0 to 1. |
| `Data` | `string` | Image | Read/write | Image file bytes, for example from `readfile` or `game:HttpGet`. |
| `Loaded` | `boolean` | Image | Read-only | Whether `Data` has been decoded and can be drawn. |
| `Rounding` | `number` | Image | Read/write | Corner radius in pixels. |

## `Drawing.Fonts` values

Read-only table of font IDs for the `Font` property of Text objects.

| Member | Value |
| --- | --- |
| `Drawing.Fonts.UI` | `0` |
| `Drawing.Fonts.System` | `1` |
| `Drawing.Fonts.Plex` | `2` |
| `Drawing.Fonts.Monospace` | `3` |
