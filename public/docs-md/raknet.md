# RakNet

RakNet packet hooks for outgoing and incoming packets, packet inspection, sending and receiving, and the negotiated network schema. RakNet support is off by default; turn it on in Project Mommy before using these functions.

## Function index

| Function | Summary |
| --- | --- |
| [`raknet.add_receive_hook`](#raknet-add-receive-hook) | raknet.add_receive_hook adds a callback that can inspect, change or drop incoming packets before the game processes them. |
| [`raknet.add_send_hook`](#raknet-add-send-hook) | raknet.add_send_hook adds a callback that can inspect or change outgoing packets. |
| [`raknet.get_schema`](#raknet-get-schema) | raknet.get_schema reads the network schema the server negotiated with this client: the replicated classes, their properties and events, and the enums. |
| [`raknet.is_enabled`](#raknet-is-enabled) | raknet.is_enabled returns whether enabled. |
| [`raknet.receive`](#raknet-receive) | raknet.receive injects a packet into the incoming queue, as if the server had sent it. |
| [`raknet.remove_receive_hook`](#raknet-remove-receive-hook) | raknet.remove_receive_hook removes an incoming-packet callback. |
| [`raknet.remove_send_hook`](#raknet-remove-send-hook) | raknet.remove_send_hook removes an outgoing-packet callback. |
| [`raknet.send`](#raknet-send) | raknet.send sends a RakNet packet. |
| [`RakNetPacket.Block`](#raknetpacket-block) | RakNetPacket.Block marks the packet as blocked, so it is not sent (send hooks) or not delivered to the game (receive hooks). |
| [`RakNetPacket.SetData`](#raknetpacket-setdata) | RakNetPacket.SetData replaces the packet payload. |

## `raknet.add_receive_hook`

### Description

raknet.add_receive_hook adds a callback that can inspect, change or drop incoming packets before the game processes them.

### Syntax

```luau
raknet.add_receive_hook(callback: (packet: RakNetPacket) -> ()) -> function?
```

### Aliases

`raknet.addreceivehook`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `(packet: RakNetPacket) -> ()` | Called with each incoming packet. Use `packet:Block()` to drop it or `packet:SetData(...)` to change what the game receives. |

### Returns

Returns `callback`, for passing to `raknet.remove_receive_hook`. Returns nothing when RakNet support is turned off.

### Errors

Raises an argument error when `callback` is not a function. Raises `RakNet peer is unavailable` when RakNet support is on but there is no network peer yet.

### Notes

Receive hooks run on the network receive path. Keep callbacks short and avoid yielding from them. Received packets carry no priority, reliability or ordering data, so those properties read 0.

### Example

```luau
local hook = raknet.add_receive_hook(function(packet)
    print("received", packet.PacketId, packet.Size)
end)

task.wait(5)
raknet.remove_receive_hook(hook)
```

## `raknet.add_send_hook`

### Description

raknet.add_send_hook adds a callback that can inspect or change outgoing packets.

### Syntax

```luau
raknet.add_send_hook(callback: (packet: RakNetPacket) -> ()) -> function?
```

### Aliases

`raknet.addsendhook`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `(packet: RakNetPacket) -> ()` | Called with each outgoing packet. Use `packet:Block()` to drop it or `packet:SetData(...)` to change it. |

### Returns

Returns `callback`, for passing to `raknet.remove_send_hook`. Returns nothing when RakNet support is turned off.

### Errors

Raises an argument error when `callback` is not a function. Raises `RakNet peer is unavailable` when RakNet support is on but there is no network peer yet.

### Notes

Packet hooks run on the network send path. Keep callbacks short and avoid yielding from them. RakNet support is off by default; turn it on with the RakNet setting in Project Mommy.

### Example

```luau
local hook = raknet.add_send_hook(function(packet)
    print(packet.PacketId, packet.Size)
end)

task.wait(5)
raknet.remove_send_hook(hook)
```

## `raknet.get_schema`

### Description

raknet.get_schema reads the network schema the server negotiated with this client: the replicated classes, their properties and events, and the enums.

### Syntax

```luau
raknet.get_schema(replicator?: ClientReplicator) -> (table?, string?)
```

### Aliases

`raknet.get_network_schema`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `replicator` | `ClientReplicator?` | Replicator to read. Defaults to the current server connection (`game.NetworkClient.ClientReplicator`). |

### Returns

Returns a schema table on success. On failure returns `nil` followed by a reason, such as `ClientReplicator is unavailable; join a server before reading its schema` or `network schema decoder does not match this client build`.

The schema table has:

| Field | Type | Description |
| --- | --- | --- |
| `version` | `integer` | Schema version. |
| `source` | `string` | `"ID_NEW_SCHEMA"` when taken from the packet the server sent, `"native"` when read from client memory. |
| `complete` | `boolean` | `true` when every class, property, event and enum was resolved to a name. |
| `instances` | `{table}` | Replicated classes. Each has `id`, `resolved`, `name` (when resolved), `properties` and `events`. |
| `enums` | `{table}` | Enums, each with `id`, `resolved`, and `name` and `bit_size` when resolved. |
| `content_prefixes`, `optimized_strings` | `{string}` | String tables the protocol uses. |
| `unresolved_events` | `{table}` | Events that couldn't be matched to a class. |
| `unresolved_enum_count`, `unresolved_class_count`, `unresolved_property_count`, `unresolved_event_count` | `integer` | How many entries of each kind are unresolved. |
| `capture_installed` | `boolean` | Whether Project Mommy is capturing the server's schema packet. |
| `capture_status` | `string` | `"captured"`, `"waiting_for_ID_NEW_SCHEMA"` or `"capture_failed"`. |
| `capture_error` | `string?` | Why capture failed, when it did. |

### Errors

Raises an argument error when `replicator` is given and is not an Instance. Other failures are returned as `nil, reason`.

### Notes

Wire IDs and enum IDs in the schema are the protocol's zero-based values, not reflection member indices.

### Example

```luau
local schema, reason = raknet.get_schema()
if not schema then
    warn(reason)
    return
end

print(schema.source, schema.complete, #schema.instances)
```

## `raknet.is_enabled`

### Description

raknet.is_enabled returns whether enabled.

### Syntax

```luau
raknet.is_enabled() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when enabled, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

Packet hooks run on the network send path. Keep callbacks short and avoid yielding from them.

### Example

```luau
local result = raknet.is_enabled()
print(result) -- expected: boolean
```

## `raknet.receive`

### Description

raknet.receive injects a packet into the incoming queue, as if the server had sent it.

### Syntax

```luau
raknet.receive(data: buffer | string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `buffer | string` | Packet bytes, starting with the packet ID. Unlike `raknet.send`, an array of integers is not accepted. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `data` is not a buffer or string, or is larger than 16 MiB. Raises `RakNet receive injection requires an active RbxTransport connection` when not connected to a server, and `RakNet receive queue is full or the connection changed` when the packet couldn't be queued.

### Notes

Does nothing when RakNet support is turned off or `data` is empty.

### Example

```luau
-- Replay a packet captured earlier by a receive hook.
local captured
local hook = raknet.add_receive_hook(function(packet)
    captured = captured or packet.AsBuffer
end)

task.wait(2)
raknet.remove_receive_hook(hook)
if captured then
    raknet.receive(captured)
end
```

## `raknet.remove_receive_hook`

### Description

raknet.remove_receive_hook removes an incoming-packet callback.

### Syntax

```luau
raknet.remove_receive_hook(callback: function) -> ()
```

### Aliases

`raknet.removereceivehook`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | The function passed to `raknet.add_receive_hook`. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `callback` is not a function.

### Notes

Packet hooks run on the network path. Keep callbacks short and avoid yielding from them.

### Example

```luau
local hook = raknet.add_receive_hook(function(packet) end)
raknet.remove_receive_hook(hook) -- pass the same function that was added
```

## `raknet.remove_send_hook`

### Description

raknet.remove_send_hook removes an outgoing-packet callback.

### Syntax

```luau
raknet.remove_send_hook(callback: function) -> ()
```

### Aliases

`raknet.removesendhook`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `callback` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Packet hooks run on the network send path. Keep callbacks short and avoid yielding from them.

### Example

```luau
local hook = raknet.add_send_hook(function(packet) end)
raknet.remove_send_hook(hook) -- pass the same function that was added
```

## `raknet.send`

### Description

raknet.send sends a RakNet packet.

### Syntax

```luau
raknet.send(data: buffer | string | {integer}, priority?: integer, reliability?: integer, ordering_channel?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `buffer | string | {integer}` | Input bytes. Luau strings may contain zero bytes. |
| `priority` | `integer?` | RakNet packet-priority constant. |
| `reliability` | `integer?` | RakNet reliability constant. |
| `ordering_channel` | `integer?` | RakNet ordering channel. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `data` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Packet hooks run on the network send path. Keep callbacks short and avoid yielding from them.

### Example

```luau
raknet.send("sample")
-- expected: the operation completes without returning a value
```

## `RakNetPacket.Block`

### Description

RakNetPacket.Block marks the packet as blocked, so it is not sent (send hooks) or not delivered to the game (receive hooks).

### Syntax

```luau
RakNetPacket.Block() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Packet hooks run on the network send path. Keep callbacks short and avoid yielding from them.

### Example

```luau
raknet.add_send_hook(function(packet)
    if packet.PacketId == BLOCKED_PACKET_ID then -- an ID you chose to drop
        packet:Block()
    end
end)
```

## `RakNetPacket.SetData`

### Description

RakNetPacket.SetData replaces the packet payload.

### Syntax

```luau
RakNetPacket.SetData(data: buffer | string | {integer}) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `buffer | string | {integer}` | Input bytes. Luau strings may contain zero bytes. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `data` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Packet hooks run on the network path. Keep callbacks short and avoid yielding from them.

### Example

```luau
raknet.add_send_hook(function(packet)
    local bytes = packet.AsString
    packet:SetData(bytes) -- send the (possibly edited) bytes instead
end)
```

## `RakNetPacket` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `AsBuffer` | `buffer` | Read-only | Packet bytes as a Luau buffer. |
| `AsString` | `string` | Read-only | Packet bytes as a string. |
| `AsArray` | `{integer}` | Read-only | Packet bytes as an integer array. |
| `PacketId` | `integer` | Read-only | First packet byte, or zero for an empty packet. |
| `Priority` | `integer` | Read-only | RakNet priority. |
| `Reliability` | `integer` | Read-only | RakNet reliability mode. |
| `OrderingChannel` | `integer` | Read-only | RakNet ordering channel. |
| `TransportChannel` | `integer?` | Read-only | Transport lane (0 to 13) the packet uses, or `nil` when it isn't sent on a transport lane. |
| `Size` | `integer` | Read-only | Payload size in bytes. |
