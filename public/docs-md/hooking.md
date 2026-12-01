# Hooking

Functions for cloning, hooking, restoring, and identifying Luau and C closures.

## Function index

| Function | Summary |
| --- | --- |
| [`clonefunction`](#clonefunction) | clonefunction returns a copy of a function. |
| [`comparefunctions`](#comparefunctions) | comparefunctions returns whether two values are the same function object. |
| [`getfunctionhash`](#getfunctionhash) | getfunctionhash returns a stable hash for a function. |
| [`hookfunction`](#hookfunction) | hookfunction hooks a function in place and returns a copy of its original behavior. |
| [`hookmetamethod`](#hookmetamethod) | hookmetamethod replaces a userdata metamethod in place and returns a callable copy of the original. |
| [`hookproto`](#hookproto) | hookproto hooks the proto referenced by a ProtoProxy. |
| [`isexecutorclosure`](#isexecutorclosure) | isexecutorclosure returns whether a function belongs to the executor. |
| [`isfunctionhooked`](#isfunctionhooked) | isfunctionhooked returns whether a function has an active hook. |
| [`isnewcclosure`](#isnewcclosure) | isnewcclosure returns whether a function was created by newcclosure. |
| [`isprotohooked`](#isprotohooked) | isprotohooked returns whether a ProtoProxy currently has an active hook. |
| [`isstackhidden`](#isstackhidden) | isstackhidden returns whether a function's stack frames are hidden by `setstackhidden`. |
| [`newcclosure`](#newcclosure) | newcclosure wraps a function in a C closure. |
| [`newlclosure`](#newlclosure) | newlclosure wraps a function in a Luau closure. |
| [`restorefunction`](#restorefunction) | restorefunction restores a hooked function. |
| [`restoreproto`](#restoreproto) | restoreproto restores a proto hooked by hookproto. |
| [`setstackhidden`](#setstackhidden) | setstackhidden sets whether a stack frame is hidden from debug inspection. |
| [`trampoline_call`](#trampoline-call) | trampoline_call invokes func under a protected call with optional synthetic caller frames and thread context. |

## `clonefunction`

### Description

clonefunction returns a copy of a function.

### Syntax

```luau
clonefunction(func: function) -> function
```

### Aliases

`clone_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns `function`.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = clonefunction(function(...)
    print(...)
end)
print(result) -- expected: function
```

## `comparefunctions`

### Description

comparefunctions returns whether two values are the same function object.

### Syntax

```luau
comparefunctions(a: function, b: function) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `a` | `function` | First function. |
| `b` | `function` | Second function. |

### Returns

Returns `true` when `a` and `b` are the same function, compared raw (no `__eq`).

### Errors

Raises an argument error when `a` or `b` is not a function.

### Notes

A hooked function and the copy returned by `hookfunction` are different functions, so comparing them returns `false`.

### Example

```luau
local function f() end
print(comparefunctions(f, f)) -- expected: true
print(comparefunctions(f, function() end)) -- expected: false
```

## `getfunctionhash`

### Description

getfunctionhash returns a stable hash for a function.

### Syntax

```luau
getfunctionhash(func: function) -> string
```

### Aliases

`get_function_hash`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = getfunctionhash(function(...)
    print(...)
end)
print(result) -- expected: string
```

## `hookfunction`

### Description

hookfunction hooks a function in place and returns a copy of its original behavior.

### Syntax

```luau
hookfunction(to_hook: function, hook: function, filter?: FilterBase) -> function
```

### Aliases

`hookfunc`, `replaceclosure`, `hook_function`, `hook_func`, `replace_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `to_hook` | `function` | Function modified in place. |
| `hook` | `function` | Replacement function called for matching invocations. |
| `filter` | `FilterBase?` | FilterBase value that decides which calls reach the replacement. |

### Returns

Returns `function`.

### Errors

Raises an argument error when `to_hook` or `hook` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local function add(left, right)
    return left + right
end

local original
original = hookfunction(add, function(left, right)
    return original(left, right) * 2
end)

print(add(2, 3)) -- expected: 10
restorefunction(add)
```

## `hookmetamethod`

### Description

hookmetamethod replaces a userdata metamethod in place and returns a callable copy of the original. arg_guard makes malformed direct calls bypass hook, while filter decides which valid calls reach hook.

### Syntax

```luau
hookmetamethod(object: userdata, method: string, hook: function, arg_guard: boolean? = true, filter?: FilterBase) -> function
```

### Aliases

`hook_meta_method`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `userdata` | Object whose state or member is accessed. |
| `method` | `string` | Metamethod name, such as __index or __namecall. |
| `hook` | `function` | Replacement function called for matching invocations. |
| `arg_guard` | `boolean? = true` | When true, bypasses the hook for arguments that do not match the metamethod's expected shape. |
| `filter` | `FilterBase?` | FilterBase value that decides which calls reach the replacement. |

### Returns

Returns `function`.

### Errors

Raises an error when object has no metatable, method is absent or is not a function, arg_guard is not boolean, or filter is not a FilterBase.

### Notes

Filtering is applied after argument validation. Set arg_guard to false only when the hook intentionally handles malformed direct calls.

### Example

```luau
local original
original = hookmetamethod(game, "__namecall", function(self, ...)
    if getnamecallmethod() == "GetService" then
        print("GetService intercepted") -- expected: printed once below
    end

    return original(self, ...)
end)

game:GetService("Players")
restorefunction(getrawmetatable(game).__namecall)
```

## `hookproto`

### Description

hookproto hooks the proto referenced by a ProtoProxy.

### Syntax

```luau
hookproto(proto: ProtoProxy, hook: (...any) -> ...any) -> ()
```

### Aliases

`hook_proto`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `proto` | `ProtoProxy` | ProtoProxy returned by debug.getproto or debug.getprotos. |
| `hook` | `(...any) -> ...any` | Replacement function called for matching invocations. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `proto` or `hook` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local function makeGreeter()
    local function greet(name)
        return "Hello, " .. name
    end

    return greet
end

local proto = debug.getproto(makeGreeter, 1)
hookproto(proto, function(name)
    return "Hooked: " .. name
end)

print(makeGreeter()("Docs")) -- expected: "Hooked: Docs"
restoreproto(proto)
```

## `isexecutorclosure`

### Description

isexecutorclosure returns whether a function belongs to the executor.

### Syntax

```luau
isexecutorclosure(func: function) -> boolean
```

### Aliases

`isexecutorfunction`, `isourclosure`, `checkclosure`, `is_executor_closure`, `is_our_closure`, `check_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns true when a function belongs to the executor, otherwise false.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = isexecutorclosure(function(...)
    print(...)
end)
print(result) -- expected: boolean
```

## `isfunctionhooked`

### Description

isfunctionhooked returns whether a function has an active hook.

### Syntax

```luau
isfunctionhooked(func: function) -> boolean
```

### Aliases

`isfunchooked`, `is_function_hooked`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns true when a function has an active hook, otherwise false.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = isfunctionhooked(function(...)
    print(...)
end)
print(result) -- expected: boolean
```

## `isnewcclosure`

### Description

isnewcclosure returns whether a function was created by newcclosure.

### Syntax

```luau
isnewcclosure(func: function) -> boolean
```

### Aliases

`iscustomcclosure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns true when a function was created by newcclosure, otherwise false.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = isnewcclosure(function(...)
    print(...)
end)
print(result) -- expected: boolean
```

## `isprotohooked`

### Description

isprotohooked returns whether a ProtoProxy currently has an active hook.

### Syntax

```luau
isprotohooked(proto: ProtoProxy) -> boolean
```

### Aliases

`is_proto_hooked`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `proto` | `ProtoProxy` | ProtoProxy returned by debug.getproto or debug.getprotos. |

### Returns

Returns true when a ProtoProxy currently has an active hook, otherwise false.

### Errors

Raises an argument error when `proto` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local function container()
    local function nested()
        return 1
    end

    return nested
end

local proto = debug.getproto(container, 1)
print(isprotohooked(proto)) -- expected: false

hookproto(proto, function()
    return 2
end)
print(isprotohooked(proto)) -- expected: true

restoreproto(proto)
```

## `isstackhidden`

### Description

isstackhidden returns whether a function's stack frames are hidden by `setstackhidden`.

### Syntax

```luau
isstackhidden(func: function) -> boolean
```

### Aliases

`ishiddenstack`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function to check. |

### Returns

Returns `true` when the function's frames are hidden.

### Errors

Raises an argument error when `func` is not a function. Unlike `setstackhidden`, a stack level is not accepted.

### Notes

Pair it with `setstackhidden` to check or restore a function's state.

### Example

```luau
local function worker() end

setstackhidden(worker, true)
print(isstackhidden(worker)) -- expected: true
```

## `newcclosure`

### Description

newcclosure wraps a function in a C closure.

### Syntax

```luau
newcclosure(func: function, namecall?: string) -> function
```

### Aliases

`new_c_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |
| `namecall` | `string?` | Namecall atom exposed while the wrapper calls its target. |

### Returns

Returns `function`.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = newcclosure(function(...)
    print(...)
end)
print(result) -- expected: function
```

## `newlclosure`

### Description

newlclosure wraps a function in a Luau closure.

### Syntax

```luau
newlclosure(func: function, namecall?: string) -> function
```

### Aliases

`new_l_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |
| `namecall` | `string?` | Namecall atom exposed while the wrapper calls its target. |

### Returns

Returns `function`.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local result = newlclosure(function(...)
    print(...)
end)
print(result) -- expected: function
```

## `restorefunction`

### Description

restorefunction restores a hooked function.

### Syntax

```luau
restorefunction(func: function) -> ()
```

### Aliases

`restoreclosure`, `restorefunc`, `restore_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
restorefunction(function(...)
    print(...) -- expected: the operation completes without returning a value
end)
```

## `restoreproto`

### Description

restoreproto restores a proto hooked by hookproto.

### Syntax

```luau
restoreproto(proto: ProtoProxy) -> ()
```

### Aliases

`restore_proto`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `proto` | `ProtoProxy` | ProtoProxy returned by debug.getproto or debug.getprotos. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `proto` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local function container()
    local function nested()
        return "original"
    end

    return nested
end

local proto = debug.getproto(container, 1)
hookproto(proto, function()
    return "hooked"
end)
restoreproto(proto)

print(container()()) -- expected: "original"
```

## `setstackhidden`

### Description

setstackhidden sets whether a stack frame is hidden from debug inspection.

### Syntax

```luau
setstackhidden(func_or_level: function | integer, hidden?: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func_or_level` | `function | integer` | Function or stack level selecting a Luau closure. |
| `hidden` | `boolean?` | Whether the selected frame or function should be hidden. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `func_or_level` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local target = function() end
setstackhidden(target, true) -- expected: the operation completes without returning a value
```

## `trampoline_call`

### Description

trampoline_call invokes func under a protected call with optional synthetic caller frames and thread context. It returns true followed by the function results, or false followed by the original error value.

### Syntax

```luau
trampoline_call(func: (...any) -> ...any, callstack: {TrampolineCallFrame}, thread_options: TrampolineThreadOptions, ...: any) -> (boolean, ...any)
```

### Aliases

`trampolinecall`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `(...any) -> ...any` | Function inspected or called by the operation. |
| `callstack` | `{TrampolineCallFrame}` | Dense array of caller frames exposed while the target runs. |
| `thread_options` | `TrampolineThreadOptions` | Script, identity, environment, or parent-thread overrides for trampoline_call. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

Returns true followed by every result from func. If func raises an error, returns false followed by the original error value.

### Errors

Raises an argument error when `func` or `callstack` or `thread_options` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Hooks stay installed until restorefunction, restoreproto, or the matching unhook operation restores the target.

### Example

```luau
local ok, result = trampoline_call(function(value)
    return value * 2
end, {}, {}, 21)
assert(ok)
print(result) -- expected: 42
```
