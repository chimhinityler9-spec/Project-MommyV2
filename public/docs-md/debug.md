# Debug

Functions for reading and changing Luau stack frames, constants, upvalues, and nested protos.

## Function index

| Function | Summary |
| --- | --- |
| [`debug.getcallstack`](#debug-getcallstack) | debug.getcallstack gets visible call frames from the current thread or another thread. |
| [`debug.getconstant`](#debug-getconstant) | debug.getconstant returns one constant from a Luau closure. |
| [`debug.getconstants`](#debug-getconstants) | debug.getconstants returns the constants from a Luau closure. |
| [`debug.getinfo`](#debug-getinfo) | debug.getinfo returns debug information for a function or stack level. |
| [`debug.getmetatable`](#debug-getmetatable) | debug.getmetatable returns a value's metatable. |
| [`debug.getproto`](#debug-getproto) | debug.getproto returns a nested proto. |
| [`debug.getprotos`](#debug-getprotos) | debug.getprotos returns every nested proto. |
| [`debug.getregistry`](#debug-getregistry) | debug.getregistry returns the Lua registry table. |
| [`debug.getstack`](#debug-getstack) | debug.getstack returns one stack value or all values at a stack level. |
| [`debug.getupvalue`](#debug-getupvalue) | debug.getupvalue returns one upvalue. |
| [`debug.getupvalues`](#debug-getupvalues) | debug.getupvalues returns every upvalue. |
| [`debug.setconstant`](#debug-setconstant) | debug.setconstant replaces one constant. |
| [`debug.setinfo`](#debug-setinfo) | debug.setinfo changes the name, source and starting line that `debug.info`, tracebacks and error messages report for a function. |
| [`debug.setmetatable`](#debug-setmetatable) | debug.setmetatable sets a value's metatable and returns the value. |
| [`debug.setstack`](#debug-setstack) | debug.setstack replaces one stack value. |
| [`debug.setupvalue`](#debug-setupvalue) | debug.setupvalue replaces one upvalue. |
| [`debug.validlevel`](#debug-validlevel) | debug.validlevel returns whether a stack level exists. |
| [`getfenv`](#getfenv) | getfenv returns the environment table of a function or of a stack level. |
| [`setfenv`](#setfenv) | setfenv sets the environment table of a function, a stack level, or the running thread. |

## `debug.getcallstack`

### Description

debug.getcallstack gets visible call frames from the current thread or another thread.

### Syntax

```luau
debug.getcallstack(thread?: thread) -> {{func: function, currentline: integer}}
```

### Aliases

`getcallstack`, `get_callstack`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread?` | Thread to inspect. Defaults to the calling thread. |

### Returns

Returns an array of frames, innermost first. Each frame is a table with `func` (the function running in that frame) and `currentline` (its current line, or -1 when unknown).

### Errors

Raises an argument error when `thread` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local frames = debug.getcallstack()
for index, frame in frames do
    print(index, frame.func, frame.currentline)
end
```

## `debug.getconstant`

### Description

debug.getconstant returns one constant from a Luau closure.

### Syntax

```luau
debug.getconstant(func_or_level: function | integer, index: integer) -> any
```

### Aliases

`getconstant`, `get_constant`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `func_or_level` or `index` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function target()
    return "constant"
end
print(debug.getconstant(target, 1)) -- expected: any
```

## `debug.getconstants`

### Description

debug.getconstants returns the constants from a Luau closure.

### Syntax

```luau
debug.getconstants(func_or_level: function | integer) -> {any}
```

### Aliases

`getconstants`, `get_constants`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |

### Returns

Returns an array of `any` values. The array is empty when no values match.

### Errors

Raises an argument error when `func_or_level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function target()
    return "constant"
end
for index, value in debug.getconstants(target) do
    print(index, value) -- expected: {any}
end
```

## `debug.getinfo`

### Description

debug.getinfo returns debug information for a function or stack level.

### Syntax

```luau
debug.getinfo(func_or_level: function | integer) -> table
```

### Aliases

`getinfo`, `get_info`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `func_or_level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local info = debug.getinfo(function() end)
print(info.source) -- expected: table
```

## `debug.getmetatable`

### Description

debug.getmetatable returns a value's metatable.

### Syntax

```luau
debug.getmetatable(value: any) -> table?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns `table` when available; otherwise returns nil.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local value = setmetatable({}, {})
print(debug.getmetatable(value)) -- expected: table?
```

## `debug.getproto`

### Description

debug.getproto returns a nested proto.

### Syntax

```luau
debug.getproto(func_or_level: function | integer, index: integer, activated?: boolean) -> ProtoProxy
```

### Aliases

`getproto`, `get_proto`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |
| `activated` | `boolean?` | Initial active state of the proto returned by debug.getproto. |

### Returns

Returns `ProtoProxy`.

### Errors

Raises an argument error when `func_or_level` or `index` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function outer()
    local function inner() return 1 end
    return inner
end
print(debug.getproto(outer, 1)) -- expected: ProtoProxy
```

## `debug.getprotos`

### Description

debug.getprotos returns every nested proto.

### Syntax

```luau
debug.getprotos(func_or_level: function | integer) -> {ProtoProxy}
```

### Aliases

`getprotos`, `get_protos`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |

### Returns

Returns an array of `ProtoProxy` values. The array is empty when no values match.

### Errors

Raises an argument error when `func_or_level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function outer()
    local function inner() return 1 end
    return inner
end
for _, proto in debug.getprotos(outer) do
    print(proto) -- expected: {ProtoProxy}
end
```

## `debug.getregistry`

### Description

debug.getregistry returns the Lua registry table.

### Syntax

```luau
debug.getregistry() -> table
```

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local result = debug.getregistry()
print(result) -- expected: table
```

## `debug.getstack`

### Description

debug.getstack returns one stack value or all values at a stack level.

### Syntax

```luau
debug.getstack(level: integer, index?: integer) -> any | {any}
```

### Aliases

`getstack`, `get_stack`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `integer` | Stack level relative to the current call. |
| `index` | `integer?` | One-based element, constant, upvalue, proto, or stack-slot index. |

### Returns

Returns `any | {any}`.

### Errors

Raises an argument error when `level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local result = debug.getstack(1)
print(result) -- expected: any | {any}
```

## `debug.getupvalue`

### Description

debug.getupvalue returns one upvalue.

### Syntax

```luau
debug.getupvalue(func_or_level: function | integer, index: integer) -> any
```

### Aliases

`getupvalue`, `get_upvalue`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `func_or_level` or `index` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local value = 10
local function target() return value end
print(debug.getupvalue(target, 1)) -- expected: any
```

## `debug.getupvalues`

### Description

debug.getupvalues returns every upvalue.

### Syntax

```luau
debug.getupvalues(func_or_level: function | integer) -> {any}
```

### Aliases

`getupvalues`, `get_upvalues`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |

### Returns

Returns an array of `any` values. The array is empty when no values match.

### Errors

Raises an argument error when `func_or_level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local value = 10
local function target() return value end
print(debug.getupvalues(target)) -- expected: {any}
```

## `debug.setconstant`

### Description

debug.setconstant replaces one constant.

### Syntax

```luau
debug.setconstant(func_or_level: function | integer, index: integer, value: any) -> ()
```

### Aliases

`setconstant`, `set_constant`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `func_or_level` or `index` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function target() return "old" end
debug.setconstant(target, 1, "new")
print(target()) -- expected: the operation completes without returning a value
```

## `debug.setinfo`

### Description

debug.setinfo changes the name, source and starting line that `debug.info`, tracebacks and error messages report for a function.

### Syntax

```luau
debug.setinfo(func: function, info: {name: string?, source: string?, linedefined: integer?}) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function to change. |
| `info` | `table` | Fields to set. `name` and `source` are strings, `linedefined` an integer; leave a field out to keep its current value. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `func` is not a function, `info` is not a table, a field has the wrong type, or `info` sets `source` or `linedefined` on a C function (`C closures only support changing the name`).

### Notes

For a Luau function the change is made on its prototype, so every closure created from the same function definition reports the new values. Only available as `debug.setinfo`; there is no global alias.

### Example

```luau
local function helper() end
debug.setinfo(helper, { name = "renamed", source = "=custom", linedefined = 10 })

print(debug.info(helper, "n")) -- expected: "renamed"
print(debug.info(helper, "s")) -- expected: "custom"
```

## `debug.setmetatable`

### Description

debug.setmetatable sets a value's metatable and returns the value.

### Syntax

```luau
debug.setmetatable(value: any, metatable: table?) -> any
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |
| `metatable` | `table?` | Replacement metatable, or nil where removal is supported. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local value = {}
debug.setmetatable(value, { __index = { Enabled = true } })
print(value.Enabled) -- expected: any
```

## `debug.setstack`

### Description

debug.setstack replaces one stack value.

### Syntax

```luau
debug.setstack(level: integer, index: integer, value: any) -> ()
```

### Aliases

`setstack`, `set_stack`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `integer` | Stack level relative to the current call. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `level` or `index` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local function target()
    local value = 1
    debug.setstack(0, 1, 2)
    return value
end
print(target()) -- expected: the operation completes without returning a value
```

## `debug.setupvalue`

### Description

debug.setupvalue replaces one upvalue.

### Syntax

```luau
debug.setupvalue(func_or_level: function | integer, index: integer, value: any) -> ()
```

### Aliases

`setupvalue`, `set_upvalue`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `index` | `integer` | One-based element, constant, upvalue, proto, or stack-slot index. |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `func_or_level` or `index` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local value = 1
local function target() return value end
debug.setupvalue(target, 1, 2)
print(target()) -- expected: the operation completes without returning a value
```

## `debug.validlevel`

### Description

debug.validlevel returns whether a stack level exists.

### Syntax

```luau
debug.validlevel(level: integer, thread?: thread) -> boolean
```

### Aliases

`debug.isvalidlevel`, `validlevel`, `isvalidlevel`, `valid_level`, `is_valid_level`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `integer` | Stack level relative to the current call. |
| `thread` | `thread?` | Luau thread inspected by the operation. |

### Returns

Returns true when a stack level exists, otherwise false.

### Errors

Raises an argument error when `level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Stack levels and numeric indices are one-based unless the entry says otherwise. A stack can change after a yield.

### Example

```luau
local result = debug.validlevel(1)
print(result) -- expected: boolean
```

## `getfenv`

### Description

getfenv returns the environment table of a function or of a stack level. Project Mommy replaces the built-in `getfenv` with this version, which also accepts ProtoProxy values.

### Syntax

```luau
getfenv(target?: function | ProtoProxy | integer) -> table
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `(function | ProtoProxy | integer)?` | A function, a ProtoProxy, or a stack level (0 is the running thread, 1 the calling function). Defaults to 1. |

### Returns

Returns the environment `table`.

### Errors

Raises an argument error when `target` is a negative level (`invalid level`) or another type (`function or number expected`). Raises `no function environment for tail call at level N` for a level that is a tail call.

### Notes

Registered only while Project Mommy's native patches are on, which is the default.

### Example

```luau
print(getfenv() == getfenv(1)) -- expected: true
print(getfenv(print) ~= nil) -- expected: true
```

## `setfenv`

### Description

setfenv sets the environment table of a function, a stack level, or the running thread. Project Mommy replaces the built-in `setfenv` with this version, which also accepts ProtoProxy values.

### Syntax

```luau
setfenv(target: function | ProtoProxy | integer, env: table) -> function | ProtoProxy | ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `function | ProtoProxy | integer` | A Luau function, a ProtoProxy, or a stack level. Level 0 sets the globals of the running thread. |
| `env` | `table` | New environment table. |

### Returns

Returns `target` when it is a function or ProtoProxy, the function at that level for levels 1 and above, and nothing for level 0.

### Errors

Raises an argument error when `env` is not a table or `target` has the wrong type, and `'setfenv' cannot change environment of given object` for C functions.

### Notes

Level 0 also updates the original thread when called from inside an OTH hook. Registered only while Project Mommy's native patches are on, which is the default.

### Example

```luau
local function read_value()
    return value
end

setfenv(read_value, { value = 42 })
print(read_value()) -- expected: 42
```

## `ProtoProxy` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `CodeHash` | `integer` | Read-only | Hash of the represented proto's bytecode. |
