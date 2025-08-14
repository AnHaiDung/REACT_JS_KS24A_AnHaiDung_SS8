function partialUpdate(obj, updates) {
    return { ...obj, ...updates };
}
console.log(partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { age: 31 }));
export {};
//# sourceMappingURL=b8.js.map