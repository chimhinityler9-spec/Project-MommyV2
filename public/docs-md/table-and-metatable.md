# Table and metatable

Functions for raw metatables, read-only state, table protection, and namecall state.

## Function index

| Function | Summary |
| --- | --- |
| [`getmetafield`](#getmetafield) | getmetafield reads one field from a value's metatable without invoking metamethods. |
| [`getnamecallmethod`](#getnamecallmethod) | getnamecallmethod gets the method name being called in a __namecall hook. |
| [`getrawmetatable`](#getrawmetatable) | getrawmetatable gets the raw metatable of an object, ignoring the __metatable metamethod. |
| [`hasmetafield`](#hasmetafield) | hasmetafield returns whether a value's metatable has a field set. |
| [`hasmetatable`](#hasmetatable) | hasmetatable returns whether a value has a metatable, even one hidden by `__metatable`. |
| [`isprotected`](#isprotected) | isprotected returns whether a table or its metatable is protected from modification. |
| [`isreadonly`](#isreadonly) | isreadonly returns a table's read-only flag. |
| [`isuntouched`](#isuntouched) | isuntouched returns the untouched flag of a table or a function/thread environment. |
| [`iswriteable`](#iswriteable) | iswriteable returns if a table is writable. |
| [`makereadonly`](#makereadonly) | makereadonly makes a table read-only. |
| [`makewritable`](#makewritable) | makewritable makes a table writable. |
| [`setnamecallmethod`](#setnamecallmethod) | setnamecallmethod sets the method name for the current __namecall invocation. |
| [`setrawmetatable`](#setrawmetatable) | setrawmetatable sets an object's metatable, ignoring the __metatable metamethod. |
| [`setreadonly`](#setreadonly) | setreadonly sets a table's read-only flag. |
| [`setuntouched`](#setuntouched) | setuntouched sets the untouched flag on a table or a function/thread environment. |

## `getmetafield`

### Description

getmetafield reads one field from a value's metatable without invoking metamethods.

### Syntax

```luau
getmetafield(value: any, field: string) -> any
```

### Aliases

`get_metafield`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value whose metatable is read. |
| `field` | `string` | Metatable field, such as `"__index"`. |

### Returns

Returns the raw value of the field, or `nil` when the value has no metatable or the field is not set.

### Errors

Raises an argument error when `value` is missing or `field` is not a string.

### Notes

The read is raw: it ignores `__metatable` locks and does not call `__index` on the metatable itself.

### Example

```luau
local index = getmetafield(game, "__index")
print(type(index)) -- expected: "function"
```

## `getnamecallmethod`

### Description

getnamecallmethod gets the method name being called in a __namecall hook.

### Syntax

```luau
getnamecallmethod() -> string
```

### Aliases

`get_namecall_method`

### Parameters

This function has no parameters.

### Returns

Returns `string`.

### Errors

This function has no function-specific error conditions.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = getnamecallmethod()
print(result) -- expected: string
```

## `getrawmetatable`

### Description

getrawmetatable gets the raw metatable of an object, ignoring the __metatable metamethod.

### Syntax

```luau
getrawmetatable(value: any) -> table?
```

### Aliases

`get_raw_metatable`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns `table` when available; otherwise returns nil.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = getrawmetatable("sample")
print(result) -- expected: table?
```

## `hasmetafield`

### Description

hasmetafield returns whether a value's metatable has a field set.

### Syntax

```luau
hasmetafield(value: any, field: string) -> boolean
```

### Aliases

`has_metafield`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value whose metatable is checked. |
| `field` | `string` | Metatable field, such as `"__namecall"`. |

### Returns

Returns `true` when the value has a metatable and the field is not `nil` in it (read raw).

### Errors

Raises an argument error when `value` is missing or `field` is not a string.

### Notes

Equivalent to `getmetafield(value, field) ~= nil`.

### Example

```luau
print(hasmetafield(game, "__namecall")) -- expected: true
print(hasmetafield({}, "__index")) -- expected: false
```

## `hasmetatable`

### Description

hasmetatable returns whether a value has a metatable, even one hidden by `__metatable`.

### Syntax

```luau
hasmetatable(value: any) -> boolean
```

### Aliases

`has_metatable`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value to check. |

### Returns

Returns `true` when the value has a metatable.

### Errors

Raises an argument error when `value` is missing.

### Notes

`getmetatable` can return a decoy when `__metatable` is set; hasmetatable checks the real metatable.

### Example

```luau
print(hasmetatable(game)) -- expected: true
print(hasmetatable(setmetatable({}, {}))) -- expected: true
print(hasmetatable({})) -- expected: false
```

## `isprotected`

### Description

isprotected returns whether a table or its metatable is protected from modification.

### Syntax

```luau
isprotected(value: table) -> boolean
```

### Aliases

`is_protected`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns true when a table or its metatable is protected from modification, otherwise false.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = isprotected({})
print(result) -- expected: boolean
```

## `isreadonly`

### Description

isreadonly returns a table's read-only flag.

### Syntax

```luau
isreadonly(value: table) -> boolean
```

### Aliases

`is_read_only`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = isreadonly({})
print(result) -- expected: boolean
```

## `isuntouched`

### Description

isuntouched returns the untouched flag of a table or a function/thread environment.

### Syntax

```luau
isuntouched(thread: thread) -> boolean
```

### Aliases

`is_un_touched`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Luau thread inspected by the operation. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `thread` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = isuntouched(coroutine.running())
print(result) -- expected: boolean
```

## `iswriteable`

### Description

iswriteable returns if a table is writable.

### Syntax

```luau
iswriteable(value: table) -> boolean
```

### Aliases

`iswritable`, `is_write_able`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local result = iswriteable({})
print(result) -- expected: boolean
```

## `makereadonly`

### Description

makereadonly makes a table read-only.

### Syntax

```luau
makereadonly(value: table) -> ()
```

### Aliases

`make_read_only`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
makereadonly({})
-- expected: the operation completes without returning a value
```

## `makewritable`

### Description

makewritable makes a table writable.

### Syntax

```luau
makewritable(value: table) -> ()
```

### Aliases

`makewriteable`, `make_write_able`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
makewritable({})
-- expected: the operation completes without returning a value
```

## `setnamecallmethod`

### Description

setnamecallmethod sets the method name for the current __namecall invocation.

### Syntax

```luau
setnamecallmethod(method: string) -> ()
```

### Aliases

`set_namecall_method`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `method` | `string` | Metamethod name, such as __index or __namecall. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `method` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
setnamecallmethod("sample")
-- expected: the operation completes without returning a value
```

## `setrawmetatable`

### Description

setrawmetatable sets an object's metatable, ignoring the __metatable metamethod.

### Syntax

```luau
setrawmetatable(value: any, metatable: table) -> any
```

### Aliases

`set_raw_metatable`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |
| `metatable` | `table` | Replacement metatable, or nil where removal is supported. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `value` or `metatable` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
local value = {}
setrawmetatable(value, { __index = { Enabled = true } })
print(value.Enabled) -- expected: any
```

## `setreadonly`

### Description

setreadonly sets a table's read-only flag.

### Syntax

```luau
setreadonly(value: table, readonly: boolean) -> ()
```

### Aliases

`set_read_only`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `table` | Value read, written, displayed, or passed to the operation. |
| `readonly` | `boolean` | Whether writes to the table are blocked. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` or `readonly` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
setreadonly({}, true)
-- expected: the operation completes without returning a value
```

## `setuntouched`

### Description

setuntouched sets the untouched flag on a table or a function/thread environment.

### Syntax

```luau
setuntouched(thread: thread, untouched: boolean) -> ()
```

### Aliases

`set_un_touched`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Luau thread inspected by the operation. |
| `untouched` | `boolean` | Whether the value should be returned without applying conversion. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `thread` or `untouched` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Changing table or metatable state affects later accesses immediately. Restore the prior state when the change is temporary.

### Example

```luau
setuntouched(coroutine.running(), true)
-- expected: the operation completes without returning a value
```
