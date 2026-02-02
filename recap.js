function add(price1, price2){
    const total = price1 + price2;
    return total;
}

let bill = add(5, 80);




// Return Shorcut
function add2(price1, price2){
    return price1 + price2;
}

let bill2 = add2(90, 10);

// console.log(bill, bill2);


function doMath(number1, number2){
    const sum = number1 + number2;
    const diffrent = sum - number2;
    const multi = sum * diffrent;
    const result = multi / 2;
    return result;
}

const output = doMath(20, 20);
// console.log(output);

