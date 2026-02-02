function sumofNumbers(numbers){
    let sum = 0;
    for(let number of numbers){
        sum += number;
    }
    return sum;
}


let arrayNumber = [1, 2, 4, 6, 8, 2, 8];
const sum = sumofNumbers(arrayNumber);
console.log('Sum Of Numbers Is', sum)