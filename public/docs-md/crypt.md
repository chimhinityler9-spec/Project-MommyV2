# Crypt

Encoding, compression, hashing, random-data, and authenticated-encryption functions.

## Function index

| Function | Summary |
| --- | --- |
| [`base64decode`](#base64decode) | base64decode converts valid Base64 text back to its original bytes and returns them in a binary-safe Luau string. |
| [`base64encode`](#base64encode) | base64encode converts every byte in data to Base64 text. |
| [`crypt.decrypt`](#crypt-decrypt) | crypt.decrypt decodes and decrypts Base64 ciphertext with a Base64-encoded 32-byte AES key. |
| [`crypt.encrypt`](#crypt-encrypt) | crypt.encrypt encrypts data with a Base64-encoded 32-byte AES key. |
| [`crypt.generatebytes`](#crypt-generatebytes) | crypt.generatebytes creates length cryptographically secure random bytes and returns their Base64 representation. |
| [`crypt.generatekey`](#crypt-generatekey) | crypt.generatekey creates a cryptographically secure 32-byte AES key and returns its Base64 representation. |
| [`crypt.hash`](#crypt-hash) | crypt.hash hashes data with the named algorithm. |
| [`crypt.hmac`](#crypt-hmac) | crypt.hmac calculates a keyed hash. |
| [`crypt.random`](#crypt-random) | crypt.random returns length cryptographically secure raw bytes in a binary Luau string. |
| [`lz4compress`](#lz4compress) | lz4compress compresses data with LZ4 and returns the compressed bytes. |
| [`lz4decompress`](#lz4decompress) | lz4decompress expands LZ4 data to the supplied uncompressed size and returns the original bytes. |

## `base64decode`

### Description

base64decode converts valid Base64 text back to its original bytes and returns them in a binary-safe Luau string.

### Syntax

```luau
base64decode(data: string) -> string
```

### Aliases

`base64_decode`, `base64.decode`, `crypt.base64decode`, `crypt.base64_decode`, `crypt.base64.decode`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |

### Returns

Returns `string`.

### Errors

Raises an error when data is not valid Base64 text.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local decoded = base64decode("SGVsbG8=")

print(decoded) -- expected: "Hello"
```

## `base64encode`

### Description

base64encode converts every byte in data to Base64 text. The input may contain zero bytes because Luau strings are binary-safe.

### Syntax

```luau
base64encode(data: string) -> string
```

### Aliases

`base64_encode`, `base64.encode`, `crypt.base64encode`, `crypt.base64_encode`, `crypt.base64.encode`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `data` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local encoded = base64encode("Hello")

print(encoded) -- expected: "SGVsbG8="
```

## `crypt.decrypt`

### Description

crypt.decrypt decodes and decrypts Base64 ciphertext with a Base64-encoded 32-byte AES key. Modes that use an IV require the same Base64 IV returned by crypt.encrypt.

### Syntax

```luau
crypt.decrypt(data: string, key: string, iv: string, mode?: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `key` | `string` | Encryption or authentication key. |
| `iv` | `string` | Base64-encoded initialization vector required by modes that use one. |
| `mode` | `string?` | AES mode name. Defaults to CBC when omitted. |

### Returns

Returns `string`.

### Errors

Raises an error for invalid Base64, an invalid key or IV, an unsupported AES mode, or failed decryption.

### Notes

Decryption does not prove who produced the ciphertext. Use an authenticated construction when tamper detection is required.

### Example

```luau
local key = crypt.generatekey()
local ciphertext, iv = crypt.encrypt("secret message", key)
local plaintext = crypt.decrypt(ciphertext, key, iv)

print(plaintext) -- expected: "secret message"
```

## `crypt.encrypt`

### Description

crypt.encrypt encrypts data with a Base64-encoded 32-byte AES key. It returns Base64 ciphertext and the Base64 IV used for the operation; when iv is omitted, a new IV is created for modes that require one.

### Syntax

```luau
crypt.encrypt(data: string, key: string, iv: string, mode?: string) -> (string, string)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `key` | `string` | Encryption or authentication key. |
| `iv` | `string` | Base64-encoded initialization vector required by modes that use one. |
| `mode` | `string?` | AES mode name. Defaults to CBC when omitted. |

### Returns

Returns the Base64 ciphertext followed by the Base64 IV. Modes without an IV return an empty second string.

### Errors

Raises an error for an invalid key, IV, or AES mode, and when encryption fails.

### Notes

CBC is used when mode is omitted. Save the returned IV with the ciphertext; the IV does not need to be secret.

### Example

```luau
local key = crypt.generatekey()
local ciphertext, iv = crypt.encrypt("secret message", key)

print(type(ciphertext)) -- expected: "string"
print(type(iv)) -- expected: "string"
```

## `crypt.generatebytes`

### Description

crypt.generatebytes creates length cryptographically secure random bytes and returns their Base64 representation. length must be between 0 and 512.

### Syntax

```luau
crypt.generatebytes(length: integer) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `length` | `integer` | Number of bytes requested. |

### Returns

Returns `string`.

### Errors

Raises an error when length is outside 0 through 512 or secure random bytes cannot be obtained.

### Notes

The returned text is suitable for transport or storage. Decode it before using the bytes directly. Keys should be stored securely and not shared.

### Example

```luau
local encoded = crypt.generatebytes(32)
local bytes = base64decode(encoded)

print(#bytes) -- expected: 32
```

## `crypt.generatekey`

### Description

crypt.generatekey creates a cryptographically secure 32-byte AES key and returns its Base64 representation.

### Syntax

```luau
crypt.generatekey() -> string
```

### Parameters

This function has no parameters.

### Returns

Returns `string`.

### Errors

Raises an error when secure random bytes cannot be obtained.

### Notes

The key is suitable for AES encryption. Store it securely and do not share or log it.

### Example

```luau
local key = crypt.generatekey()
local rawKey = base64decode(key)

print(#rawKey) -- expected: 32
```

## `crypt.hash`

### Description

crypt.hash hashes data with the named algorithm.

### Syntax

```luau
crypt.hash(data: string, algorithm: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `algorithm` | `string` | Algorithm name. Supported names depend on the operation. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `data` or `algorithm` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local digest = crypt.hash("Hello", "sha256")

print(type(digest)) -- expected: "string"
print(#digest > 0) -- expected: true
```

## `crypt.hmac`

### Description

crypt.hmac calculates a keyed hash.

### Syntax

```luau
crypt.hmac(data: string, key: string, algorithm: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `key` | `string` | Encryption or authentication key. |
| `algorithm` | `string` | Algorithm name. Supported names depend on the operation. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `data` or `key` or `algorithm` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local mac = crypt.hmac("secret-key", "message", "sha256")

print(type(mac)) -- expected: "string"
print(#mac > 0) -- expected: true
```

## `crypt.random`

### Description

crypt.random returns length cryptographically secure raw bytes in a binary Luau string. length must be between 0 and 512.

### Syntax

```luau
crypt.random(length: integer) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `length` | `integer` | Number of bytes requested. |

### Returns

Returns `string`.

### Errors

Raises an error when length is outside 0 through 512 or secure random bytes cannot be obtained.

### Notes

The result is raw binary data and may not be valid UTF-8. Use crypt.generatebytes when Base64 text is required.

### Example

```luau
local bytes = crypt.random(16)

print(#bytes) -- expected: 16
```

## `lz4compress`

### Description

lz4compress compresses data with LZ4 and returns the compressed bytes. The result is binary data, not Base64 text.

### Syntax

```luau
lz4compress(data: string) -> string
```

### Aliases

`lz4_compress`, `lz4.compress`, `crypt.lz4compress`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `data` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local source = string.rep("Project Mommy", 64)
local compressed = lz4compress(source)

print(#compressed < #source) -- expected: true for this repeated input
```

## `lz4decompress`

### Description

lz4decompress expands LZ4 data to the supplied uncompressed size and returns the original bytes.

### Syntax

```luau
lz4decompress(data: string, size: integer) -> string
```

### Aliases

`lz4_decompress`, `lz4.decompress`, `crypt.lz4decompress`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `size` | `integer` | Requested size, byte count, or dimensions. |

### Returns

Returns `string`.

### Errors

Raises an error when size is negative or data cannot be decompressed to that size.

### Notes

Treat keys, IVs, plaintext, and authentication material as sensitive data. Do not log or share them.

### Example

```luau
local source = string.rep("Project Mommy", 64)
local compressed = lz4compress(source)
local restored = lz4decompress(compressed, #source)

print(restored == source) -- expected: true
```
