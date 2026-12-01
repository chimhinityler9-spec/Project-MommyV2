# Console

Functions for opening, controlling, and writing to the executor console.

## Function index

| Function | Summary |
| --- | --- |
| [`rconsoleclear`](#rconsoleclear) | rconsoleclear clears all text from the console window. |
| [`rconsoledestroy`](#rconsoledestroy) | rconsoledestroy closes the executor console window and cancels any pending `rconsoleinput`. |
| [`rconsoleerr`](#rconsoleerr) | rconsoleerr writes an error message to the console. |
| [`rconsolehidden`](#rconsolehidden) | rconsolehidden returns whether the console window is hidden or unavailable. |
| [`rconsolehide`](#rconsolehide) | rconsolehide hides the console window without destroying its contents. |
| [`rconsoleinfo`](#rconsoleinfo) | rconsoleinfo writes an information message to the console. |
| [`rconsoleinput`](#rconsoleinput) | rconsoleinput yields until a line of console input is available and returns it. |
| [`rconsolename`](#rconsolename) | rconsolename sets the console window title. |
| [`rconsoleprint`](#rconsoleprint) | rconsoleprint writes a message to the console. |
| [`rconsoleshow`](#rconsoleshow) | rconsoleshow creates the console when necessary and shows its window. |
| [`rconsoletoggle`](#rconsoletoggle) | rconsoletoggle toggles the console window between its shown and hidden states. |
| [`rconsoletop`](#rconsoletop) | rconsoletop sets whether the console stays above other windows. |
| [`rconsolewarn`](#rconsolewarn) | rconsolewarn writes a warning message to the console. |

## `rconsoleclear`

### Description

rconsoleclear clears all text from the console window.

### Syntax

```luau
rconsoleclear() -> ()
```

### Aliases

`consoleclear`, `rconsole_clear`, `console_clear`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoleclear()
-- expected: the operation completes without returning a value
```

## `rconsoledestroy`

### Description

rconsoledestroy closes the executor console window and cancels any pending `rconsoleinput`.

### Syntax

```luau
rconsoledestroy() -> ()
```

### Aliases

`consoledestroy`, `rconsole_destroy`, `console_destroy`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Unlike `rconsolehide`, which only hides the window and keeps its contents, rconsoledestroy frees the console and its contents. Use `rconsoleshow` to open a new one.

### Example

```luau
rconsoleprint("about to close")
rconsoledestroy()
-- expected: the console window closes
```

## `rconsoleerr`

### Description

rconsoleerr writes an error message to the console.

### Syntax

```luau
rconsoleerr(value: any) -> ()
```

### Aliases

`rconsole_err`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoleerr("sample")
-- expected: the operation completes without returning a value
```

## `rconsolehidden`

### Description

rconsolehidden returns whether the console window is hidden or unavailable.

### Syntax

```luau
rconsolehidden() -> boolean
```

### Aliases

`rconsole_hidden`

### Parameters

This function has no parameters.

### Returns

Returns true when the console window is hidden or unavailable, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
local result = rconsolehidden()
print(result) -- expected: boolean
```

## `rconsolehide`

### Description

rconsolehide hides the console window without destroying its contents.

### Syntax

```luau
rconsolehide() -> ()
```

### Aliases

`rconsole_hide`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsolehide()
-- expected: the operation completes without returning a value
```

## `rconsoleinfo`

### Description

rconsoleinfo writes an information message to the console.

### Syntax

```luau
rconsoleinfo(value: any) -> ()
```

### Aliases

`rconsole_info`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoleinfo("sample")
-- expected: the operation completes without returning a value
```

## `rconsoleinput`

### Description

rconsoleinput yields until a line of console input is available and returns it.

### Syntax

```luau
rconsoleinput() -> string
```

### Aliases

`consoleinput`, `console_input`, `rconsole_input`

### Parameters

This function has no parameters.

### Returns

Returns `string`.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
local result = rconsoleinput()
print(result) -- expected: string
```

## `rconsolename`

### Description

rconsolename sets the console window title.

### Syntax

```luau
rconsolename(title: string) -> ()
```

### Aliases

`rconsolesettitle`, `consolesettitle`, `rconsole_name`, `rconsole_set_title`, `console_set_title`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `title` | `string` | Console or window title. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `title` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsolename("Documentation")
-- expected: the operation completes without returning a value
```

## `rconsoleprint`

### Description

rconsoleprint writes a message to the console.

### Syntax

```luau
rconsoleprint(value: any) -> ()
```

### Aliases

`consoleprint`, `console_print`, `rconsole_print`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoleprint("sample")
-- expected: the operation completes without returning a value
```

## `rconsoleshow`

### Description

rconsoleshow creates the console when necessary and shows its window.

### Syntax

```luau
rconsoleshow() -> ()
```

### Aliases

`rconsolecreate`, `consolecreate`, `rconsole_create`, `console_create`, `rconsole_show`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoleshow()
-- expected: the operation completes without returning a value
```

## `rconsoletoggle`

### Description

rconsoletoggle toggles the console window between its shown and hidden states.

### Syntax

```luau
rconsoletoggle() -> ()
```

### Aliases

`rconsole_toggle`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoletoggle()
-- expected: the operation completes without returning a value
```

## `rconsoletop`

### Description

rconsoletop sets whether the console stays above other windows.

### Syntax

```luau
rconsoletop(enabled: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `boolean` | Whether the feature or connection should be enabled. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `enabled` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsoletop(true)
-- expected: the operation completes without returning a value
```

## `rconsolewarn`

### Description

rconsolewarn writes a warning message to the console.

### Syntax

```luau
rconsolewarn(value: any) -> ()
```

### Aliases

`rconsole_warn`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Console functions operate on the executor console, not the game's Developer Console.

### Example

```luau
rconsolewarn("sample")
-- expected: the operation completes without returning a value
```
