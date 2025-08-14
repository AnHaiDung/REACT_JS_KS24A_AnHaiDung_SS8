function findElement(arr, value) {
    for (const index of arr) {
        if (index == value) {
            return index;
        }
    }
    return undefined;
}
console.log(findElement([1, 2, 3], 3));
export {};
//# sourceMappingURL=b6.js.map