// TODO: Create a function called 'multiply' that will take in 3 parameters and multiply 
// all 3 numbers together. Note: The argument passed must Not be the saame number.
function multipy(num1, num2, num3) {
    return num1* num2* num3;
}

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a
//number of minutes as an argument and returns the amount in seconds. 
// ***Do not use a console.log() inside of the function***
const convertToSeconds = function(minutes){
    return minutes * 60;
};

//TODO: Create a function called fahrenheitToCelsius that takes the temperature as
// an parameter and returns the equivalent temperature in Celsius.
// ***Do not use a console.log() inside of the function ***
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

// TODO:Create a function that takes a string as a parameter 
// and returns the reverse of the string.
function reverseString(str){
    return str.split("").reverse ().join("");
}

// TODO: Create a function that takes in a string and returns the number of vowels
// in the sentence .E.g. countVowels('Javascript')
//output = 3
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes*(str[i])){
            count++;
        }
    }
 return count;
}

// TODO: Create a "isPrime" function that takes a number as a parameter and returns true
// if the number is primr, and false otherwise.
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
           return false;
    }
}
return true;

}

// Testing all functions - console.log ONLY here,not inside the functions
console.log(isPrime(7)); 
console.log(isPrime(10)); 
console.log(isPrime(13)); 
console.log(isPrime(15)); 