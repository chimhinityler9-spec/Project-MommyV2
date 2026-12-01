# Reflection

Functions for hidden properties, scriptability, callbacks, events, ownership, and thread identity.

## Function index

| Function | Summary |
| --- | --- |
| [`getcallbackthread`](#getcallbackthread) | getcallbackthread gets the thread assigned to an object callback property. |
| [`getcallbackvalue`](#getcallbackvalue) | getcallbackvalue gets the value assigned to an object callback property. |
| [`geteventmember`](#geteventmember) | geteventmember returns an unrestricted signal for an Instance event. |
| [`gethiddenproperties`](#gethiddenproperties) | gethiddenproperties returns all non-scriptable readable properties on an Instance. |
| [`gethiddenproperty`](#gethiddenproperty) | gethiddenproperty gets the value of a hidden property. |
| [`getproperties`](#getproperties) | getproperties returns all scriptable readable properties on an Instance. |
| [`getthreadidentity`](#getthreadidentity) | getthreadidentity returns the current thread identity. |
| [`isnetworkowner`](#isnetworkowner) | isnetworkowner returns whether the local client owns a BasePart's simulation. |
| [`isscriptable`](#isscriptable) | isscriptable returns whether a property is scriptable. |
| [`setcallbackvalue`](#setcallbackvalue) | setcallbackvalue replaces the function assigned to an Instance callback, such as `RemoteFunction.OnClientInvoke`, and returns the previous one. |
| [`sethiddenproperty`](#sethiddenproperty) | sethiddenproperty sets the value of a hidden property. |
| [`setscriptable`](#setscriptable) | setscriptable changes a property's scriptable flag and returns its previous value. |
| [`setsimulationradius`](#setsimulationradius) | setsimulationradius sets the local player's simulation radius. |
| [`setthreadidentity`](#setthreadidentity) | setthreadidentity changes the current thread identity. |

## `getcallbackthread`

### Description

getcallbackthread gets the thread assigned to an object callback property.

### Syntax

```luau
getcallbackthread(instance: Instance, property: string) -> thread?
```

### Aliases

`get_callback_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |

### Returns

Returns `thread` when available; otherwise returns nil.

### Errors

Raises an argument error when `instance` or `property` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = getcallbackthread(workspace, "sample")
print(result) -- expected: thread?
```

## `getcallbackvalue`

### Description

getcallbackvalue gets the value assigned to an object callback property.

### Syntax

```luau
getcallbackvalue(instance: Instance, property: string, return_raw?: boolean) -> any
```

### Aliases

`get_callback_value`, `getcallbackmember`, `get_callback_member`, `getcallbackfunction`, `get_callback_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |
| `return_raw` | `boolean?` | When true, returns the stored callback value without callable filtering. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `instance` or `property` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = getcallbackvalue(workspace, "sample")
print(result) -- expected: any
```

## `geteventmember`

### Description

geteventmember returns an unrestricted signal for an Instance event.

### Syntax

```luau
geteventmember(instance: Instance, event_name: string) -> ScriptSignal
```

### Aliases

`get_event_member`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `event_name` | `string` | Case-sensitive event member name. |

### Returns

Returns `ScriptSignal`.

### Errors

Raises an argument error when `instance` or `event_name` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = geteventmember(workspace, "sample")
print(result) -- expected: ScriptSignal
```

## `gethiddenproperties`

### Description

gethiddenproperties returns all non-scriptable readable properties on an Instance.

### Syntax

```luau
gethiddenproperties(instance: Instance) -> table
```

### Aliases

`get_hidden_properties`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `instance` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = gethiddenproperties(workspace)
print(result) -- expected: table
```

## `gethiddenproperty`

### Description

gethiddenproperty gets the value of a hidden property.

### Syntax

```luau
gethiddenproperty(instance: Instance, property: string) -> (any, boolean)
```

### Aliases

`get_hidden_property`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |

### Returns

Returns `(any, boolean)`.

### Errors

Raises an argument error when `instance` or `property` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = gethiddenproperty(workspace, "sample")
print(result) -- expected: (any, boolean)
```

## `getproperties`

### Description

getproperties returns all scriptable readable properties on an Instance.

### Syntax

```luau
getproperties(instance: Instance) -> table
```

### Aliases

`get_properties`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `instance` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = getproperties(workspace)
print(result) -- expected: table
```

## `getthreadidentity`

### Description

getthreadidentity returns the current thread identity.

### Syntax

```luau
getthreadidentity() -> integer
```

### Aliases

`getthreadcontext`, `getidentity`, `get_thread_identity`, `get_thread_context`, `get_identity`

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

This function has no function-specific error conditions.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = getthreadidentity()
print(result) -- expected: integer
```

## `isnetworkowner`

### Description

isnetworkowner returns whether the local client owns a BasePart's simulation.

### Syntax

```luau
isnetworkowner(part: BasePart) -> boolean
```

### Aliases

`is_network_owner`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `part` | `BasePart` | BasePart used by the hidden-property helper. |

### Returns

Returns true when the local client owns a BasePart's simulation, otherwise false.

### Errors

Raises an argument error when `part` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = isnetworkowner(workspace:FindFirstChildWhichIsA("BasePart", true))
print(result) -- expected: boolean
```

## `isscriptable`

### Description

isscriptable returns whether a property is scriptable.

### Syntax

```luau
isscriptable(instance: Instance, property: string) -> boolean
```

### Aliases

`is_scriptable`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |

### Returns

Returns true when a property is scriptable, otherwise false.

### Errors

Raises an argument error when `instance` or `property` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = isscriptable(workspace, "sample")
print(result) -- expected: boolean
```

## `setcallbackvalue`

### Description

setcallbackvalue replaces the function assigned to an Instance callback, such as `RemoteFunction.OnClientInvoke`, and returns the previous one.

### Syntax

```luau
setcallbackvalue(instance: Instance, callback: string, value: function?) -> function?
```

### Aliases

`set_callback_value`, `setcallbackmember`, `set_callback_member`, `setcallbackfunction`, `set_callback_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance that owns the callback. |
| `callback` | `string` | Callback name, such as `"OnClientInvoke"`. |
| `value` | `function?` | New callback, or `nil` to clear it. |

### Returns

Returns the function that was assigned before, or `nil` when the callback was empty.

### Errors

Raises an argument error when `instance` is not an Instance, `callback` is not a string, or `value` is neither a function nor nil. Raises an error when the class has no callback by that name, when the callback is synchronous (`cannot be replaced`), or when the current callback belongs to a different Luau state.

### Notes

When a callback is already set, the stored function is swapped in place, so the replacement takes effect without the engine re-validating the assignment. Pair it with `getcallbackvalue` to read the current callback without changing it.

### Example

```luau
local remote = game.ReplicatedStorage:FindFirstChildWhichIsA("RemoteFunction", true)

local previous
previous = setcallbackvalue(remote, "OnClientInvoke", function(...)
    print("invoked with", ...)
    return previous and previous(...)
end)
```

## `sethiddenproperty`

### Description

sethiddenproperty sets the value of a hidden property.

### Syntax

```luau
sethiddenproperty(instance: Instance, property: string, value: any) -> boolean
```

### Aliases

`set_hidden_property`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `instance` or `property` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = sethiddenproperty(workspace, "sample", "sample")
print(result) -- expected: boolean
```

## `setscriptable`

### Description

setscriptable changes a property's scriptable flag and returns its previous value.

### Syntax

```luau
setscriptable(instance: Instance, property: string, scriptable: boolean) -> boolean
```

### Aliases

`set_scriptable`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `property` | `string` | Case-sensitive property or callback name. |
| `scriptable` | `boolean` | New scriptable state for the property. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `instance` or `property` or `scriptable` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
local result = setscriptable(workspace, "sample", true)
print(result) -- expected: boolean
```

## `setsimulationradius`

### Description

setsimulationradius sets the local player's simulation radius.

### Syntax

```luau
setsimulationradius(radius: number, maximum?: number) -> ()
```

### Aliases

`set_simulation_radius`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `radius` | `number` | Circle radius in screen pixels. |
| `maximum` | `number?` | Upper bound or maximum radius. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `radius` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
setsimulationradius(1.0)
-- expected: the operation completes without returning a value
```

## `setthreadidentity`

### Description

setthreadidentity changes the current thread identity.

### Syntax

```luau
setthreadidentity(identity: integer) -> ()
```

### Aliases

`setthreadcontext`, `setidentity`, `set_thread_identity`, `set_thread_context`, `set_identity`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `identity` | `integer` | Thread security identity. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `identity` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Property and event names are case-sensitive and must exist on the supplied Instance.

### Example

```luau
setthreadidentity(1)
-- expected: the operation completes without returning a value
```
