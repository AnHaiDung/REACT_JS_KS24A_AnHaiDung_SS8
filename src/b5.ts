function checkNumber<T>(arr: T[]): T | undefined {
    for (const value of arr) {
        if (typeof value === "number" && value % 2==0) {
            return value;
        }
    }
    return undefined;
}

console.log(checkNumber([1,2,4,"a"]));