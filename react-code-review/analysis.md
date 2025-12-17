# Problem 3 Analysis: Computational Inefficiencies and Anti-Patterns

## Issues Found

### 1. **Undefined Variable Reference (Critical Bug)**

- **Location**: Line 50
- **Issue**: `lhsPriority` is referenced but never defined. Should be
  `balancePriority`.
- **Impact**: Code will crash at runtime with `ReferenceError`.

### 2. **Inverted Filter Logic (Logic Error)**

- **Location**: Lines 48-55
- **Issue**: The filter returns `true` when `balance.amount <= 0`, keeping
  balances with zero or negative amounts.
- **Expected**: Should filter OUT balances with amount <= 0 (return `false` for
  these cases).
- **Impact**: Displays empty or negative balances to users.

### 3. **Missing Type Definition**

- **Location**: WalletBalance interface (line 12-15)
- **Issue**: The interface is missing the `blockchain` property that's used
  throughout the code.
- **Impact**: TypeScript compilation errors.

### 4. **Use of `any` Type**

- **Location**: Line 30 - `getPriority` function parameter
- **Issue**: `blockchain: any` defeats the purpose of TypeScript's type safety.
- **Solution**: Should be typed as `string` or better yet, a union type of valid
  blockchain names.

### 5. **Unnecessary Dependency in useMemo**

- **Location**: Line 65
- **Issue**: `prices` is included in the dependency array but never used in the
  memoized computation.
- **Impact**: Causes unnecessary recalculations whenever prices change, even
  though the sorting/filtering doesn't depend on prices.

### 6. **Redundant getPriority Calls (Performance Issue)**

- **Location**: Lines 49, 57-58
- **Issue**: `getPriority` is called multiple times for the same blockchain:
  - Once during filtering for each balance
  - Twice during each sort comparison (once for left, once for right)
- **Impact**: For 100 balances, this could result in hundreds of unnecessary
  function calls during sorting.

### 7. **Incomplete Sort Comparator**

- **Location**: Lines 59-63
- **Issue**: The sort function doesn't return `0` when priorities are equal,
  instead returning `undefined`.
- **Impact**: Unstable sorting behavior when priorities match.

### 8. **Double Iteration / Unused Variable**

- **Location**: Lines 67-72 and 74-85
- **Issue**: `formattedBalances` is created by mapping over `sortedBalances`,
  but then `rows` maps over `sortedBalances` again instead of using
  `formattedBalances`.
- **Impact**:
  - Unnecessary computation creating `formattedBalances` that's never used
  - The `rows` mapping tries to access `balance.formatted` which doesn't exist
    on `WalletBalance`

### 9. **Using Index as React Key (Anti-Pattern)**

- **Location**: Line 79
- **Issue**: Using array index as `key={index}` instead of a unique identifier.
- **Impact**: Can cause rendering bugs when the list order changes, leading to
  incorrect component state and poor performance.

### 10. **Type Mismatch**

- **Location**: Line 74
- **Issue**: `sortedBalances` contains `WalletBalance` items but typed as
  `FormattedWalletBalance` in the map function. Then tries to access
  `balance.formatted` which doesn't exist.
- **Impact**: Runtime error when trying to access undefined property.

### 11. **Undefined Variable `classes`**

- **Location**: Line 78
- **Issue**: `classes.row` is used but `classes` is never defined or imported.
- **Impact**: Runtime error.

### 12. **Redundant Type Annotation**

- **Location**: Line 25
- **Issue**: `(props: Props)` is redundant since `React.FC<Props>` already types
  the props.
- **Impact**: Code verbosity without benefit.

### 13. **Empty Interface**

- **Location**: Lines 22-24
- **Issue**: `Props` interface extends `BoxProps` but adds nothing, making it
  redundant.
- **Impact**: Unnecessary abstraction.

### 14. **Unused `children` Variable**

- **Location**: Line 26
- **Issue**: `children` is destructured but never used in the component.
- **Impact**: Minor - just unused code.

### 15. **Missing Memoization for formattedBalances (Performance Issue)**

- **Location**: Lines 67-72
- **Issue**: `formattedBalances` is computed directly without `useMemo`, causing
  it to be recreated on every render.
- **Impact**:
  - Unnecessary array mapping operation on every component render
  - Even though this variable is unused (see issue #8), if it were used
    properly, the lack of memoization would cause performance degradation
  - Creates unnecessary garbage for the garbage collector

### 16. **Missing Memoization for rows (Performance Issue)**

- **Location**: Lines 74-85
- **Issue**: `rows` array is computed directly without `useMemo`, causing all
  JSX elements to be recreated on every render.
- **Impact**:
  - Every component render triggers mapping over sortedBalances and creating new
    React elements
  - Even when `sortedBalances` and `prices` haven't changed, the rows are
    recalculated
  - This is particularly problematic because it happens on EVERY parent
    re-render, not just when dependencies change
  - Causes unnecessary reconciliation work for React

## Summary

The code contains **16 distinct issues** including:

- **2 critical bugs** that would crash the application
- **3 logic errors** that would produce incorrect results
- **6 performance inefficiencies** causing unnecessary computations and
  re-renders
- **5 React anti-patterns** affecting maintainability and performance

## Refactored Version

See `refactored.tsx` for the improved implementation addressing all these
issues.
