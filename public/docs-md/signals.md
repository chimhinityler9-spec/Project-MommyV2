# Signals

Functions for enumerating, changing, hooking, firing, and replicating signal connections.

## Function index

| Function | Summary |
| --- | --- |
| [`cansignalreplicate`](#cansignalreplicate) | cansignalreplicate checks if a signal can be replicated to the server. |
| [`cfiresignal`](#cfiresignal) | cfiresignal fires every engine and script connection through the event descriptor. |
| [`firesignal`](#firesignal) | firesignal fires a signal with the given arguments. |
| [`getconnectionfunction`](#getconnectionfunction) | getconnectionfunction gets the value connected to a function connection. |
| [`getconnections`](#getconnections) | getconnections gets all connections to a signal. |
| [`getconnectionthread`](#getconnectionthread) | getconnectionthread gets the thread associated with a Luau connection. |
| [`getsignalarguments`](#getsignalarguments) | getsignalarguments gets the argument types for a signal. |
| [`getsignalargumentsinfo`](#getsignalargumentsinfo) | getsignalargumentsinfo gets detailed information about a signal's expected arguments. |
| [`getsignalwhitelist`](#getsignalwhitelist) | getsignalwhitelist gets information about signals that support replication. |
| [`hooksignal`](#hooksignal) | hooksignal intercepts the Lua connections belonging to a signal. |
| [`isconnectionenabled`](#isconnectionenabled) | isconnectionenabled returns whether a connection is enabled. |
| [`isgamescriptconnection`](#isgamescriptconnection) | isgamescriptconnection returns whether a connection was created by a game script. |
| [`isluaconnection`](#isluaconnection) | isluaconnection returns whether a connection belongs to Luau. |
| [`issignalhooked`](#issignalhooked) | issignalhooked returns whether a signal is currently intercepted. |
| [`iswaitingconnection`](#iswaitingconnection) | iswaitingconnection returns whether a connection belongs to a waiting thread. |
| [`replicatesignal`](#replicatesignal) | replicatesignal fires a signal with server replication. |
| [`restoresignal`](#restoresignal) | restoresignal removes a signal interception by hooksignal. |
| [`setconnectionenabled`](#setconnectionenabled) | setconnectionenabled enables or disables a connection. |

## `cansignalreplicate`

### Description

cansignalreplicate checks if a signal can be replicated to the server.

### Syntax

```luau
cansignalreplicate(signal: ScriptSignal) -> boolean
```

### Aliases

`can_signal_replicate`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = cansignalreplicate(game:GetService("RunService").Heartbeat)
print(result) -- expected: boolean
```

## `cfiresignal`

### Description

cfiresignal fires every engine and script connection through the event descriptor.

### Syntax

```luau
cfiresignal(signal: ScriptSignal, ...: any) -> ()
```

### Aliases

`c_fire_signal`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
cfiresignal(game:GetService("RunService").Heartbeat)
-- expected: the operation completes without returning a value
```

## `firesignal`

### Description

firesignal fires a signal with the given arguments.

### Syntax

```luau
firesignal(signal: ScriptSignal, ...: any) -> ()
```

### Aliases

`fire_signal`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
firesignal(game:GetService("RunService").Heartbeat)
-- expected: the operation completes without returning a value
```

## `getconnectionfunction`

### Description

getconnectionfunction gets the value connected to a function connection.

### Syntax

```luau
getconnectionfunction(connection: ScriptConnection, return_raw?: boolean) -> function?
```

### Aliases

`get_connection_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |
| `return_raw` | `boolean?` | When true, returns the stored callback value without callable filtering. |

### Returns

Returns `function` when available; otherwise returns nil.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local callback = function() end
local native = event.Event:Connect(callback)
local connection = getconnections(event.Event)[1]
print(getconnectionfunction(connection) == callback) -- expected: function?
native:Disconnect()
event:Destroy()
```

## `getconnections`

### Description

getconnections gets all connections to a signal.

### Syntax

```luau
getconnections(signal: ScriptSignal) -> {ScriptConnection}
```

### Aliases

`get_signal_cons`, `get_connections`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns an array of `ScriptConnection` values. The array is empty when no values match.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = getconnections(game:GetService("RunService").Heartbeat)
print(result) -- expected: {ScriptConnection}
```

## `getconnectionthread`

### Description

getconnectionthread gets the thread associated with a Luau connection.

### Syntax

```luau
getconnectionthread(connection: ScriptConnection) -> thread
```

### Aliases

`get_connection_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |

### Returns

Returns `thread`.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local native = event.Event:Connect(function() end)
local connection = getconnections(event.Event)[1]
print(getconnectionthread(connection)) -- expected: thread
native:Disconnect()
event:Destroy()
```

## `getsignalarguments`

### Description

getsignalarguments gets the argument types for a signal.

### Syntax

```luau
getsignalarguments(signal: ScriptSignal) -> table
```

### Aliases

`get_signal_arguments`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = getsignalarguments(game:GetService("RunService").Heartbeat)
print(result) -- expected: table
```

## `getsignalargumentsinfo`

### Description

getsignalargumentsinfo gets detailed information about a signal's expected arguments.

### Syntax

```luau
getsignalargumentsinfo(signal: ScriptSignal) -> table
```

### Aliases

`get_signal_arguments_info`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = getsignalargumentsinfo(game:GetService("RunService").Heartbeat)
print(result) -- expected: table
```

## `getsignalwhitelist`

### Description

getsignalwhitelist gets information about signals that support replication.

### Syntax

```luau
getsignalwhitelist(signal: ScriptSignal) -> table
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = getsignalwhitelist(game:GetService("RunService").Heartbeat)
print(result) -- expected: table
```

## `hooksignal`

### Description

hooksignal intercepts the Lua connections belonging to a signal.

### Syntax

```luau
hooksignal(signal: ScriptSignal, callback: function) -> ()
```

### Aliases

`hook_signal`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `signal` or `callback` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
hooksignal(game:GetService("RunService").Heartbeat, function(...)
    print(...) -- expected: the operation completes without returning a value
end)
```

## `isconnectionenabled`

### Description

isconnectionenabled returns whether a connection is enabled.

### Syntax

```luau
isconnectionenabled(connection: ScriptConnection) -> boolean
```

### Aliases

`is_connection_enabled`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |

### Returns

Returns true when a connection is enabled, otherwise false.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local native = event.Event:Connect(function() end)
local connection = getconnections(event.Event)[1]
print(isconnectionenabled(connection)) -- expected: boolean
native:Disconnect()
event:Destroy()
```

## `isgamescriptconnection`

### Description

isgamescriptconnection returns whether a connection was created by a game script.

### Syntax

```luau
isgamescriptconnection(connection: ScriptConnection) -> boolean
```

### Aliases

`is_game_script_connection`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |

### Returns

Returns true when a connection was created by a game script, otherwise false.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local native = event.Event:Connect(function() end)
local connection = getconnections(event.Event)[1]
print(isgamescriptconnection(connection)) -- expected: boolean
native:Disconnect()
event:Destroy()
```

## `isluaconnection`

### Description

isluaconnection returns whether a connection belongs to Luau.

### Syntax

```luau
isluaconnection(connection: ScriptConnection) -> boolean
```

### Aliases

`is_lua_connection`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |

### Returns

Returns true when a connection belongs to Luau, otherwise false.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local native = event.Event:Connect(function() end)
local connection = getconnections(event.Event)[1]
print(isluaconnection(connection)) -- expected: boolean
native:Disconnect()
event:Destroy()
```

## `issignalhooked`

### Description

issignalhooked returns whether a signal is currently intercepted.

### Syntax

```luau
issignalhooked(signal: ScriptSignal) -> boolean
```

### Aliases

`is_signal_hooked`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

Returns true when a signal is currently intercepted, otherwise false.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local result = issignalhooked(game:GetService("RunService").Heartbeat)
print(result) -- expected: boolean
```

## `iswaitingconnection`

### Description

iswaitingconnection returns whether a connection belongs to a waiting thread.

### Syntax

```luau
iswaitingconnection(connection: ScriptConnection) -> boolean
```

### Aliases

`is_waiting_connection`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |

### Returns

Returns true when a connection belongs to a waiting thread, otherwise false.

### Errors

Raises an argument error when `connection` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
task.spawn(function()
    event.Event:Wait()
end)
task.wait()

for _, connection in getconnections(event.Event) do
    print(iswaitingconnection(connection)) -- expected: true for the waiting connection
end

event:Fire()
event:Destroy()
```

## `replicatesignal`

### Description

replicatesignal fires a signal with server replication.

### Syntax

```luau
replicatesignal(signal: ScriptSignal, ...: any) -> ()
```

### Aliases

`replicate_signal`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
replicatesignal(game:GetService("RunService").Heartbeat)
-- expected: the operation completes without returning a value
```

## `restoresignal`

### Description

restoresignal removes a signal interception by hooksignal.

### Syntax

```luau
restoresignal(signal: ScriptSignal) -> ()
```

### Aliases

`restore_signal`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `signal` | `ScriptSignal` | ScriptSignal inspected, fired, or hooked by the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `signal` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
restoresignal(game:GetService("RunService").Heartbeat)
-- expected: the operation completes without returning a value
```

## `setconnectionenabled`

### Description

setconnectionenabled enables or disables a connection.

### Syntax

```luau
setconnectionenabled(connection: ScriptConnection, enabled: boolean) -> ()
```

### Aliases

`set_connection_enabled`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `connection` | `ScriptConnection` | ScriptConnection returned by getconnections. |
| `enabled` | `boolean` | Whether the feature or connection should be enabled. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `connection` or `enabled` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Signal argument types must match the engine event. Invalid values can be rejected before any connection runs.

### Example

```luau
local event = Instance.new("BindableEvent")
local native = event.Event:Connect(function() end)
local connection = getconnections(event.Event)[1]
setconnectionenabled(connection, false)
print(isconnectionenabled(connection)) -- expected: the operation completes without returning a value
native:Disconnect()
event:Destroy()
```
