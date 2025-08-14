function findElement<T>(arr: T[], value: T): T| undefined {
    for (const index of arr) {
        if (index == value) {
            return index;
        }
    }
    return undefined
}

console.log(findElement([1,2,3],3));