function getValue<T,U>(a:T,b:U) {
    return [a,b];
}

let str = getValue<number,string>(1,"dung");
console.log(str);