# Actors

Functions for finding Actor states, running source in an Actor, and using Actor communication channels.

## Function index

| Function | Summary |
| --- | --- |
| [`ChannelReceiver.Connect`](#channelreceiver-connect) | ChannelReceiver.Connect connects a function to the channel receiver. |
| [`ChannelReceiver.Fire`](#channelreceiver-fire) | ChannelReceiver.Fire sends values through the communication channel. |
| [`checkparallel`](#checkparallel) | checkparallel returns whether the current DataModel is in a parallel phase. |
| [`create_comm_channel`](#create-comm-channel) | create_comm_channel creates a process-local channel shared by the main state and Actor states. |
| [`get_comm_channel`](#get-comm-channel) | get_comm_channel resolves a channel ID created by create_comm_channel and returns a receiver bound to the calling state. |
| [`get_current_actor`](#get-current-actor) | get_current_actor returns the Actor assigned to the current thread. |
| [`getactorfromthread`](#getactorfromthread) | getactorfromthread returns the Actor a thread belongs to, or nil when the thread isn't running for an Actor. |
| [`getactors`](#getactors) | getactors returns every active Actor. |
| [`getactorstates`](#getactorstates) | getactorstates returns every Actor Lua state. |
| [`getactorthreads`](#getactorthreads) | getactorthreads returns the live threads that belong to Actors. |
| [`getdeletedactors`](#getdeletedactors) | getdeletedactors returns state proxies for Actors that no longer have a live Instance. |
| [`getgamestate`](#getgamestate) | getgamestate returns the main game Lua state. |
| [`getluastate`](#getluastate) | getluastate returns the current state or the state associated with an Actor or script. |
| [`LuaStateProxy.Execute`](#luastateproxy-execute) | LuaStateProxy.Execute runs source in the represented Lua state. |
| [`LuaStateProxy.GetActors`](#luastateproxy-getactors) | LuaStateProxy.GetActors returns the Actors assigned to the state. |
| [`LuaStateProxy.new`](#luastateproxy-new) | LuaStateProxy.new creates a LuaStateProxy value. |
| [`run_on_actor`](#run-on-actor) | run_on_actor compiles source in the selected Actor state and forwards every value after source through varargs. |
| [`runonthread`](#runonthread) | runonthread compiles Luau source and runs it on a given thread, with that thread's identity and environment. |

## `ChannelReceiver.Connect`

### Description

ChannelReceiver.Connect connects a function to the channel receiver.

### Syntax

```luau
ChannelReceiver.Connect(callback: function) -> ScriptConnection
```

### Aliases

`ChannelReceiver.connect`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

Returns `ScriptConnection`.

### Errors

Raises an argument error when `callback` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local receiver = get_comm_channel(1)
local connection = receiver:Connect(print) -- expected: ScriptConnection
```

## `ChannelReceiver.Fire`

### Description

ChannelReceiver.Fire sends values through the communication channel.

### Syntax

```luau
ChannelReceiver.Fire(...: any) -> ()
```

### Aliases

`ChannelReceiver.fire`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local receiver = get_comm_channel(1)
receiver:Fire("message") -- expected: the operation completes without returning a value
```

## `checkparallel`

### Description

checkparallel returns whether the current DataModel is in a parallel phase.

### Syntax

```luau
checkparallel() -> boolean
```

### Aliases

`check_parallel`, `isparallel`, `is_parallel`

### Parameters

This function has no parameters.

### Returns

Returns true when the current DataModel is in a parallel phase, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = checkparallel()
print(result) -- expected: boolean
```

## `create_comm_channel`

### Description

create_comm_channel creates a process-local channel shared by the main state and Actor states. It returns the numeric channel ID and a ChannelReceiver for the current state.

### Syntax

```luau
create_comm_channel() -> (integer, ChannelReceiver)
```

### Aliases

`createcommchannel`

### Parameters

This function has no parameters.

### Returns

Returns the integer channel ID followed by the ChannelReceiver for the calling state. Returns `0, nil` when the calling thread has no script context to create the channel in.

### Errors

This function has no function-specific error conditions.

### Notes

Pass the numeric ID into Actor source. ChannelReceiver objects belong to the Lua state in which they were obtained.

### Example

```luau
-- On the main thread
local id, channel = create_comm_channel()
channel.Event:Connect(function(message)
    print(message) -- expected: "Hello from actor!"
end)

-- Inside an Actor, scheduled by run_on_actor
local actor = assert(getactors()[1], "No active Actor state")
run_on_actor(actor, [[
    local channelId = ...
    local actorChannel = assert(get_comm_channel(channelId), "Unknown channel")
    actorChannel:Fire("Hello from actor!")
]], id)
```

## `get_comm_channel`

### Description

get_comm_channel resolves a channel ID created by create_comm_channel and returns a receiver bound to the calling state. It returns nil when the ID is unknown.

### Syntax

```luau
get_comm_channel(id: integer) -> ChannelReceiver?
```

### Aliases

`getcommchannel`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `integer` | Identifier used to locate or distinguish the object. |

### Returns

Returns `ChannelReceiver` when available; otherwise returns nil.

### Errors

Raises an error when id is not an integer. An unknown integer ID returns nil.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local id = select(1, create_comm_channel())
local channel = assert(get_comm_channel(id), "Unknown channel")

channel.Event:Connect(function(message)
    print(message) -- expected: "ready"
end)
channel:Fire("ready")
```

## `get_current_actor`

### Description

get_current_actor returns the Actor assigned to the current thread.

### Syntax

```luau
get_current_actor() -> Actor?
```

### Aliases

`getcurrentactor`

### Parameters

This function has no parameters.

### Returns

Returns `Actor` when available; otherwise returns nil.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = get_current_actor()
print(result) -- expected: Actor?
```

## `getactorfromthread`

### Description

getactorfromthread returns the Actor a thread belongs to, or nil when the thread isn't running for an Actor.

### Syntax

```luau
getactorfromthread(thread: thread) -> Actor?
```

### Aliases

`get_actor_from_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Thread to look up, for example one returned by `getactorthreads`. |

### Returns

Returns the `Actor` the thread runs for. Returns `nil` for threads that don't belong to an Actor, and for Project Mommy bridge threads whose Actor state has stopped.

### Errors

Raises an argument error when `thread` is not a thread.

### Notes

Actor threads come and go as Actors start and stop.

### Example

```luau
for _, thread in getactorthreads() do
    local actor = getactorfromthread(thread)
    print(actor and actor:GetFullName()) -- expected: the Actor's path
end

print(getactorfromthread(coroutine.running())) -- expected: nil on the main thread
```

## `getactors`

### Description

getactors returns every active Actor.

### Syntax

```luau
getactors() -> {Actor}
```

### Aliases

`get_actors`

### Parameters

This function has no parameters.

### Returns

Returns an array of `Actor` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = getactors()
print(result) -- expected: {Actor}
```

## `getactorstates`

### Description

getactorstates returns every Actor Lua state.

### Syntax

```luau
getactorstates() -> {LuaStateProxy}
```

### Aliases

`get_actor_states`

### Parameters

This function has no parameters.

### Returns

Returns an array of `LuaStateProxy` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = getactorstates()
print(result) -- expected: {LuaStateProxy}
```

## `getactorthreads`

### Description

getactorthreads returns the live threads that belong to Actors.

### Syntax

```luau
getactorthreads() -> {thread}
```

### Aliases

`get_actor_threads`

### Parameters

This function has no parameters.

### Returns

Returns an array of `thread` values: coroutines bound to an Actor, plus Project Mommy's bridge threads into Actor VMs. The array is empty when no Actors are running. Pass a thread to `getactorfromthread` to find its Actor, or to `runonthread` to run code on it.

### Errors

This function has no function-specific error conditions.

### Notes

Actor threads come and go as Actors start and stop, so the list is a snapshot.

### Example

```luau
for _, thread in getactorthreads() do
    print(thread, getactorfromthread(thread)) -- expected: a thread and its Actor
end
```

## `getdeletedactors`

### Description

getdeletedactors returns state proxies for Actors that no longer have a live Instance.

### Syntax

```luau
getdeletedactors() -> {LuaStateProxy}
```

### Aliases

`get_deleted_actors`

### Parameters

This function has no parameters.

### Returns

Returns an array of `LuaStateProxy` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = getdeletedactors()
print(result) -- expected: {LuaStateProxy}
```

## `getgamestate`

### Description

getgamestate returns the main game Lua state.

### Syntax

```luau
getgamestate() -> LuaStateProxy
```

### Aliases

`get_game_state`

### Parameters

This function has no parameters.

### Returns

Returns `LuaStateProxy`.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = getgamestate()
print(result) -- expected: LuaStateProxy
```

## `getluastate`

### Description

getluastate returns the current state or the state associated with an Actor or script.

### Syntax

```luau
getluastate(owner?: Actor | LuaSourceContainer) -> LuaStateProxy?
```

### Aliases

`get_lua_state`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `owner` | `Actor | LuaSourceContainer?` | Actor or LuaSourceContainer whose Lua state should be resolved. |

### Returns

Returns `LuaStateProxy` when available; otherwise returns nil.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = getluastate()
print(result) -- expected: LuaStateProxy?
```

## `LuaStateProxy.Execute`

### Description

LuaStateProxy.Execute runs source in the represented Lua state.

### Syntax

```luau
LuaStateProxy.Execute(source: string, ...: any) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `string` | Luau source text compiled or scheduled by the operation. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `source` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local state = getluastate()
print(state:Execute("print('actor state')")) -- expected: boolean
```

## `LuaStateProxy.GetActors`

### Description

LuaStateProxy.GetActors returns the Actors assigned to the state.

### Syntax

```luau
LuaStateProxy.GetActors() -> {Actor}
```

### Parameters

This function has no parameters.

### Returns

Returns an array of `Actor` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local state = getluastate()
for _, actor in state:GetActors() do
    print(actor) -- expected: {Actor}
end
```

## `LuaStateProxy.new`

### Description

LuaStateProxy.new creates a LuaStateProxy value.

### Syntax

```luau
LuaStateProxy.new() -> LuaStateProxy
```

### Parameters

This function has no parameters.

### Returns

Returns `LuaStateProxy`.

### Errors

This function has no function-specific error conditions.

### Notes

Actor state availability changes as Actors start and stop. Keep the returned proxy only while its state remains valid.

### Example

```luau
local result = LuaStateProxy.new()
print(result) -- expected: LuaStateProxy
```

## `run_on_actor`

### Description

run_on_actor compiles source in the selected Actor state and forwards every value after source through varargs. It returns true after the source is accepted for execution.

### Syntax

```luau
run_on_actor(actor: Actor | LuaStateProxy, source: string, ...: any) -> boolean
```

### Aliases

`runonactor`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `actor` | `Actor | LuaStateProxy` | Actor Instance or LuaStateProxy that selects the target Actor state. |
| `source` | `string` | Luau source text compiled or scheduled by the operation. |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when actor has no usable Actor state, source is not a string, or compilation cannot be scheduled.

### Notes

Values after source are available through ... inside the Actor chunk.

### Example

```luau
local actor = assert(getactors()[1], "No active Actor state")
local accepted = run_on_actor(actor, [[
    local message = ...
    print(message) -- expected: "running in actor"
]], "running in actor")

print(accepted) -- expected: true
```

## `runonthread`

### Description

runonthread compiles Luau source and runs it on a given thread, with that thread's identity and environment.

### Syntax

```luau
runonthread(thread: thread, source: string, ...: any) -> ()
```

### Aliases

`run_on_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Thread to run on, for example one returned by `getactorthreads`. |
| `source` | `string` | Luau source to compile and run. |
| `...` | `any` | Values passed to the chunk as `...`. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `thread` is not a thread or `source` is not a string. Raises `Actor thread is no longer active` when the thread is a bridge into an Actor that has stopped. Compile errors and errors raised by the chunk are propagated.

### Notes

When `thread` is a Project Mommy bridge thread into an Actor VM, the source runs inside that Actor's VM, like `run_on_actor`. Otherwise it runs through `trampoline_call` with `thread` as the thread context.

### Example

```luau
local thread = getactorthreads()[1]
if thread then
    runonthread(thread, [[
        local message = ...
        print(message) -- expected: "hello from the actor thread"
    ]], "hello from the actor thread")
end
```

## `LuaStateProxy` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Id` | `integer` | Read-only | Identifier of the Lua state. |
| `IsActorState` | `boolean` | Read-only | Whether the state is an active Actor state. |
| `Event` | `MadiumSignal` | Read-only | A signal shared by the main state and the Actor states of the current game: values passed to `Fire` in one state reach connections in the others. It is replaced when the game changes. Reading it on a state that has stopped raises `LuaStateProxy is no longer active`. |

## `ChannelReceiver` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Event` | `RBXScriptSignal` | Read-only | The channel's underlying event. `receiver.Event:Connect(f)` is the same as `receiver:Connect(f)`. |
