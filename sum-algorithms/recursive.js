// Since we assume the input will always produce a result less than Number.MAX_SAFE_INTEGER
// We don't need to worry about the input limit
function sum_to_n_c(n) {
    if (n === 1) {
        return 1;
    }
    return n + sum_to_n_c(n - 1);
}
