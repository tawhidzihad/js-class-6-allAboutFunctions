function dubleIt (number){
    console.log('Default Number', number);
    const doubled = number * 2;
    console.log('Doubled Number', doubled);
}

// console.log('HDJKGDSDJSHLSdoda')
// dubleIt(123);
// console.log('________________')
// dubleIt(100);
// console.log('--------------')
// dubleIt(771);

// const number = 166;
// dubleIt(number);

// let money = 1213;
// dubleIt(money);

function differentAge (num1, num2){
    // console.log('Default Age For Num1', num1, ": :" , 'Default Age For Num2', num2)
    // console.log('Default Age For Num2', num2)
    const diffrent = num1 - num2;
    console.log("Age 1 is", num1, ":", "Age 2 is", num2, ":", "Diffrent Age is", diffrent);
}


let fatherAge = 47;
const sonAge = 13;
differentAge(fatherAge, sonAge);