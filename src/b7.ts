function flatten<T>(arr: T[][]) {
    let res: T[] = [];
    for (const value of arr) {
       for (const index of value) {
          res.push(index);
       }
    }
    return res;
}

console.log(flatten([[1,2],[3,4]]));