# Time

Duration values, stopwatches, and repeating timers.

## Function index

| Function | Summary |
| --- | --- |
| [`Duration.FromDays`](#duration-fromdays) | Duration.FromDays creates a duration from days. |
| [`Duration.FromHours`](#duration-fromhours) | Duration.FromHours creates a duration from hours. |
| [`Duration.FromMicroseconds`](#duration-frommicroseconds) | Duration.FromMicroseconds creates a duration from microseconds. |
| [`Duration.FromMilliseconds`](#duration-frommilliseconds) | Duration.FromMilliseconds creates a duration from milliseconds. |
| [`Duration.FromMinutes`](#duration-fromminutes) | Duration.FromMinutes creates a duration from minutes. |
| [`Duration.FromMonths`](#duration-frommonths) | Duration.FromMonths creates a duration from months. |
| [`Duration.FromNanoseconds`](#duration-fromnanoseconds) | Duration.FromNanoseconds creates a duration from nanoseconds. |
| [`Duration.FromSeconds`](#duration-fromseconds) | Duration.FromSeconds creates a duration from seconds. |
| [`Duration.FromYears`](#duration-fromyears) | Duration.FromYears creates a duration from years. |
| [`Duration.TimeSinceEpoch`](#duration-timesinceepoch) | Duration.TimeSinceEpoch returns the time elapsed since the Unix epoch. |
| [`Stopwatch.new`](#stopwatch-new) | Stopwatch.new creates a stopwatch. |
| [`Stopwatch.Reset`](#stopwatch-reset) | Stopwatch.Reset resets the elapsed time. |
| [`Stopwatch.Start`](#stopwatch-start) | Stopwatch.Start starts or resumes the stopwatch. |
| [`Stopwatch.Stop`](#stopwatch-stop) | Stopwatch.Stop stops the stopwatch. |
| [`Timer.new`](#timer-new) | Timer.new creates a timer. |

## `Duration.FromDays`

### Description

Duration.FromDays creates a duration from days.

### Syntax

```luau
Duration.FromDays(days: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `days` | `number` | Duration expressed in days. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `days` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromDays(1.0)
print(result) -- expected: Duration
```

## `Duration.FromHours`

### Description

Duration.FromHours creates a duration from hours.

### Syntax

```luau
Duration.FromHours(hours: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `hours` | `number` | Duration expressed in hours. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `hours` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromHours(1.0)
print(result) -- expected: Duration
```

## `Duration.FromMicroseconds`

### Description

Duration.FromMicroseconds creates a duration from microseconds.

### Syntax

```luau
Duration.FromMicroseconds(microseconds: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `microseconds` | `number` | Duration expressed in microseconds. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `microseconds` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromMicroseconds(1.0)
print(result) -- expected: Duration
```

## `Duration.FromMilliseconds`

### Description

Duration.FromMilliseconds creates a duration from milliseconds.

### Syntax

```luau
Duration.FromMilliseconds(milliseconds: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `milliseconds` | `number` | Duration expressed in milliseconds. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `milliseconds` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromMilliseconds(1.0)
print(result) -- expected: Duration
```

## `Duration.FromMinutes`

### Description

Duration.FromMinutes creates a duration from minutes.

### Syntax

```luau
Duration.FromMinutes(minutes: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minutes` | `number` | Duration expressed in minutes. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `minutes` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromMinutes(1.0)
print(result) -- expected: Duration
```

## `Duration.FromMonths`

### Description

Duration.FromMonths creates a duration from months.

### Syntax

```luau
Duration.FromMonths(months: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `months` | `number` | Number of average calendar months (30.436875 days each, a twelfth of a Gregorian year). |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `months` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromMonths(1.0)
print(result) -- expected: Duration
```

## `Duration.FromNanoseconds`

### Description

Duration.FromNanoseconds creates a duration from nanoseconds.

### Syntax

```luau
Duration.FromNanoseconds(nanoseconds: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `nanoseconds` | `number` | Duration expressed in nanoseconds. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `nanoseconds` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromNanoseconds(1.0)
print(result) -- expected: Duration
```

## `Duration.FromSeconds`

### Description

Duration.FromSeconds creates a duration from seconds.

### Syntax

```luau
Duration.FromSeconds(seconds: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `seconds` | `number` | Duration expressed in seconds. |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `seconds` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromSeconds(1.0)
print(result) -- expected: Duration
```

## `Duration.FromYears`

### Description

Duration.FromYears creates a duration from years.

### Syntax

```luau
Duration.FromYears(years: number) -> Duration
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `years` | `number` | Number of average Gregorian years (365.2425 days each). |

### Returns

Returns `Duration`.

### Errors

Raises an argument error when `years` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.FromYears(1.0)
print(result) -- expected: Duration
```

## `Duration.TimeSinceEpoch`

### Description

Duration.TimeSinceEpoch returns the time elapsed since the Unix epoch.

### Syntax

```luau
Duration.TimeSinceEpoch() -> Duration
```

### Parameters

This function has no parameters.

### Returns

Returns `Duration`.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Duration.TimeSinceEpoch()
print(result) -- expected: Duration
```

## `Stopwatch.new`

### Description

Stopwatch.new creates a stopwatch.

### Syntax

```luau
Stopwatch.new() -> Stopwatch
```

### Parameters

This function has no parameters.

### Returns

Returns `Stopwatch`.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Stopwatch.new()
print(result) -- expected: Stopwatch
```

## `Stopwatch.Reset`

### Description

Stopwatch.Reset resets the elapsed time.

### Syntax

```luau
Stopwatch.Reset() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local stopwatch = Stopwatch.new()
stopwatch:Reset() -- expected: the operation completes without returning a value
```

## `Stopwatch.Start`

### Description

Stopwatch.Start starts or resumes the stopwatch.

### Syntax

```luau
Stopwatch.Start() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local stopwatch = Stopwatch.new()
stopwatch:Start() -- expected: the operation completes without returning a value
```

## `Stopwatch.Stop`

### Description

Stopwatch.Stop stops the stopwatch.

### Syntax

```luau
Stopwatch.Stop() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local stopwatch = Stopwatch.new()
stopwatch:Start()
task.wait()
stopwatch:Stop() -- expected: the operation completes without returning a value
```

## `Timer.new`

### Description

Timer.new creates a timer.

### Syntax

```luau
Timer.new() -> Timer
```

### Parameters

This function has no parameters.

### Returns

Returns `Timer`.

### Errors

This function has no function-specific error conditions.

### Notes

Duration values use nanoseconds internally. Unit conversions can lose precision for very large values.

### Example

```luau
local result = Timer.new()
print(result) -- expected: Timer
```

## `Duration` properties

Each property is the whole duration expressed in that unit, as a number (not a component of it): a 90-second duration has `Seconds` 90 and `Minutes` 1.5.

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Nanoseconds` | `number` | Read-only | Length in nanoseconds. |
| `Microseconds` | `number` | Read-only | Length in microseconds. |
| `Milliseconds` | `number` | Read-only | Length in milliseconds. |
| `Seconds` | `number` | Read-only | Length in seconds. |
| `Minutes` | `number` | Read-only | Length in minutes. |
| `Hours` | `number` | Read-only | Length in hours. |
| `Days` | `number` | Read-only | Length in days. |
| `Months` | `number` | Read-only | Length in average months of 30.436875 days. |
| `Years` | `number` | Read-only | Length in average years of 365.2425 days. |

## `Stopwatch` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `ElapsedTime` | `Duration` | Read-only | Time measured so far, including the current run while the stopwatch is running. |

## `Timer` properties and events

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Enabled` | `boolean` | Read/write | Whether the timer is running. Setting it starts or stops the timer. |
| `Interval` | `Duration` | Read/write | Time between firings. Must be finite and greater than zero. Changing it while running restarts the countdown. |
| `RepetitionCount` | `integer` | Read/write | How many more times the timer fires; `-1` repeats until stopped. Setting `0` while running stops it. |
| `TimeLeft` | `Duration` | Read-only | Time until the next firing, or zero while stopped. |
| `LastElapsed` | `Duration` | Read-only | Time the last interval actually took. |
| `OnElapsed` | `MadiumSignal` | Read-only | Fires each time the interval elapses. |
