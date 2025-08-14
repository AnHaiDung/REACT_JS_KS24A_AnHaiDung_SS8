let check: boolean = true;
function checkValue<T extends boolean>(value: T): void {
    if (value) {
        console.log("Xin chao");
    }else{
        console.log("Tam biet");
    }
}

checkValue(check);