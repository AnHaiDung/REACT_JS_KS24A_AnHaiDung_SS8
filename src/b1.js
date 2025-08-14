var weekDays;
(function (weekDays) {
    weekDays["Monday"] = "Thu hai";
    weekDays["Tuesday"] = "Thu ba";
    weekDays["Wednesday"] = " Thu tu";
    weekDays["Thursday"] = "Thu nam";
    weekDays["Friday"] = "Thu sau";
    weekDays["Saturday"] = "Thu bay";
    weekDays["Sunday"] = "Chu nhat";
})(weekDays || (weekDays = {}));
for (let day of Object.values(weekDays)) {
    console.log(day);
}
export {};
//# sourceMappingURL=b1.js.map