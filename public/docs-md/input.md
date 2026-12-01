# Input

Keyboard and mouse input functions for the game window.

## Function index

| Function | Summary |
| --- | --- |
| [`iswindowactive`](#iswindowactive) | iswindowactive returns whether the game window is currently focused. |
| [`keyclick`](#keyclick) | keyclick presses and releases a Windows virtual key. |
| [`keypress`](#keypress) | keypress presses a Windows virtual key. |
| [`keyrelease`](#keyrelease) | keyrelease releases a Windows virtual key. |
| [`mouse1click`](#mouse1click) | mouse1click presses and releases the left mouse button. |
| [`mouse1press`](#mouse1press) | mouse1press presses the left mouse button. |
| [`mouse1release`](#mouse1release) | mouse1release releases the left mouse button. |
| [`mouse2click`](#mouse2click) | mouse2click presses and releases the right mouse button. |
| [`mouse2press`](#mouse2press) | mouse2press presses the right mouse button. |
| [`mouse2release`](#mouse2release) | mouse2release releases the right mouse button. |
| [`mousemoveabs`](#mousemoveabs) | mousemoveabs moves the cursor to a position in the game client area. |
| [`mousemoverel`](#mousemoverel) | mousemoverel moves the cursor by a pixel offset. |
| [`mousescroll`](#mousescroll) | mousescroll sends a mouse-wheel movement. |

## `iswindowactive`

### Description

iswindowactive returns whether the game window is currently focused.

### Syntax

```luau
iswindowactive() -> boolean
```

### Aliases

`isrbxactive`, `isgameactive`, `is_window_active`, `is_rbx_active`, `is_game_active`

### Parameters

This function has no parameters.

### Returns

Returns true when the game window is currently focused, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
local result = iswindowactive()
print(result) -- expected: boolean
```

## `keyclick`

### Description

keyclick presses and releases a Windows virtual key.

### Syntax

```luau
keyclick(keycode: integer) -> ()
```

### Aliases

`key_click`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `keycode` | `integer` | Windows virtual-key code. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `keycode` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
keyclick(0x57)
-- expected: the operation completes without returning a value
```

## `keypress`

### Description

keypress presses a Windows virtual key.

### Syntax

```luau
keypress(keycode: integer) -> ()
```

### Aliases

`keytap`, `key_tap`, `key_press`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `keycode` | `integer` | Windows virtual-key code. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `keycode` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
keypress(0x57)
-- expected: the operation completes without returning a value
```

## `keyrelease`

### Description

keyrelease releases a Windows virtual key.

### Syntax

```luau
keyrelease(keycode: integer) -> ()
```

### Aliases

`key_release`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `keycode` | `integer` | Windows virtual-key code. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `keycode` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
keyrelease(0x57)
-- expected: the operation completes without returning a value
```

## `mouse1click`

### Description

mouse1click presses and releases the left mouse button.

### Syntax

```luau
mouse1click() -> ()
```

### Aliases

`mouse_1_click`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse1click()
-- expected: the operation completes without returning a value
```

## `mouse1press`

### Description

mouse1press presses the left mouse button.

### Syntax

```luau
mouse1press() -> ()
```

### Aliases

`mouse_1_press`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse1press()
-- expected: the operation completes without returning a value
```

## `mouse1release`

### Description

mouse1release releases the left mouse button.

### Syntax

```luau
mouse1release() -> ()
```

### Aliases

`mouse_1_release`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse1release()
-- expected: the operation completes without returning a value
```

## `mouse2click`

### Description

mouse2click presses and releases the right mouse button.

### Syntax

```luau
mouse2click() -> ()
```

### Aliases

`mouse_2_click`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse2click()
-- expected: the operation completes without returning a value
```

## `mouse2press`

### Description

mouse2press presses the right mouse button.

### Syntax

```luau
mouse2press() -> ()
```

### Aliases

`mouse_2_press`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse2press()
-- expected: the operation completes without returning a value
```

## `mouse2release`

### Description

mouse2release releases the right mouse button.

### Syntax

```luau
mouse2release() -> ()
```

### Aliases

`mouse_2_release`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mouse2release()
-- expected: the operation completes without returning a value
```

## `mousemoveabs`

### Description

mousemoveabs moves the cursor to a position in the game client area.

### Syntax

```luau
mousemoveabs(x: integer, y: integer) -> ()
```

### Aliases

`mouse_move_abs`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `integer` | Horizontal screen coordinate or offset. |
| `y` | `integer` | Vertical screen coordinate or offset. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `x` or `y` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mousemoveabs(1, 1)
-- expected: the operation completes without returning a value
```

## `mousemoverel`

### Description

mousemoverel moves the cursor by a pixel offset.

### Syntax

```luau
mousemoverel(x: integer, y: integer) -> ()
```

### Aliases

`mouse_move_rel`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `integer` | Horizontal screen coordinate or offset. |
| `y` | `integer` | Vertical screen coordinate or offset. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `x` or `y` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mousemoverel(1, 1)
-- expected: the operation completes without returning a value
```

## `mousescroll`

### Description

mousescroll sends a mouse-wheel movement.

### Syntax

```luau
mousescroll(delta: integer) -> ()
```

### Aliases

`mouse_scroll`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `delta` | `integer` | Signed scroll or movement amount. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `delta` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Input is sent to the game window. Check iswindowactive before sending input that should not reach another application.

### Example

```luau
mousescroll(1)
-- expected: the operation completes without returning a value
```
