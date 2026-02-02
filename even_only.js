// Return will only even numbers
// Return sum of numbers

function evenNumbersOnly(numbers){
    const evenNumber = [];

    for(const number of numbers){
        if (number % 2 ===0){
            evenNumber.push(number);
        }
    }
    return evenNumber;
}


const number = [3, 5, 6, 4, 50, 88];
// const numList = evenNumbersOnly(number);
// console.log('Even Number List',  numList);


// -------------------------------------------------------------------

function sumOfEvenNumber(numbers){
    let sum = 0;
    for(const number of numbers){
        if(number % 2 ===0){
            console.log('This is a even number', number);
            sum += number;
        }
    }
    return sum;
    // console.log(sum);
}

const sum = sumOfEvenNumber(number);
console.log("This is total even sum", sum);