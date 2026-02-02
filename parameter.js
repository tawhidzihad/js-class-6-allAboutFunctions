/************About Function Parameter*************************
*
*   function fName (parameter1, parameter2, parameter3, can add more ) {
            };
*
*
* R function er moddhe jei Parameter add kora hoy seta Muloto Input Variable, r akta bisoy ei Parameter * ba , input variable function er vitor sara output dibe na.
* 
* 
* 
* 
**************************Importent Note - Interview Question?*************************
*
* Function er moddhe jei Parameter thake seta muloto Parameter = Receiver 📥
* Function call korar somoy jei input dei seta holo Argument = Sender 📤 
* 

***************************************************************************************
*
* Chaile ak ba akadhik parameter add kore jabe , kintu jodi 5 ta parameter add kore ami 4 tar value 
* jodi dei taile thik moto output dibe na, jetar value thakbe na seta (Undefiend) dekhabe.
*
*/



// Borgo kora mane, je sonkha ase tar nijer shathei gun kora, jemon (4*4=16), (22*22=484). 
// R muloto Borgo korake Square bola hoy.

function square (number) {
    console.log('This is the orginal value of Parametr', number);
    const borgo = number * number;
    console.log('This is the Square Number', borgo);
}

square(10);
console.log('Hello Wolrd');
console.log('Hello Wolrd');
console.log('Hello Wolrd');
console.log('Hello Wolrd');
console.log('Hello Wolrd');
square(22);


 