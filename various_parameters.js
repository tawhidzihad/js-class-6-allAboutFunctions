function evenNumber(text){
    const len = text.length;
    if(len % 2 ===0){
        // console.log('Even Number', len);
        return true;
    } 

    else{
        // console.log('Odd Number', len);
        return false;
    }
}

let name = evenNumber("TAWHID"); // This variable give return value.
// console.log(name); 



// ---------------------------------------------------------------

function  doubleOrTriple(number, isDouble){
    // if(isDouble)
    if(isDouble === true){
        const result = number * 2;
        return result
    } else {
        return number * 3;
    }
}

let numAndBoolean = doubleOrTriple(10, false);
// console.log(numAndBoolean);

// -------------------------------------------------------

function numOfElements(numbers){
    const len = numbers.length;
    return len
}

let array = numOfElements([1, 2, 43, 3, 23]);
// console.log(array);

// --------------------------------------------------------------------

