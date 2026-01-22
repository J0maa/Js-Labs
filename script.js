
// Author => Jomaa Saeed Mansour

let num = "hello" * 5; // 5 hello 
let num2 = num;
console.log(num);
console.log(typeof num)

// 1- Create a function that accepts a variable and returns its type
function getDataType(data) {
    return typeof data;
};

console.log(getDataType(num2));

// 2- Create functions for addition, subtraction, multiplication, and
// division

// test data type
function testDataType(data) {
    return data.every(num => typeof num === "number");
};

// addition

function sum(...nums) {
    // test for number type
    if (!testDataType(nums)) {
        alert("Numbers Only");
        return;
    } 
    return nums.reduce( (sum, currnum)=> sum + currnum)
};

console.log(sum(1, 2, 10, 1000, 1000));

// subtraction

function subtraction(...nums) {
    if (!testDataType(nums)) {
        alert("Numbers Only");
        return;
    }
    return nums.reduce( (sum, currnum)=> {
        if (sum > currnum) {
            return sum - currnum;
        } 
        return currnum - sum;
    })
};

console.log(subtraction(100, 50, 50, 10, 100));

// multiplication

function multiplication(...nums) {
    if (!testDataType(nums)) {
        alert("Numbers Only");
        return;
    }
    return nums.reduce( (multi, currnum) => multi * currnum);
};

console.log(multiplication(10 , 15, 2));


// division

function division(...nums) {
    if (!testDataType) {
        alert("Numbers Only");
        return;
    }
    return nums.reduce( (divsn, currnum) => {
        if (divsn > currnum) {
            return divsn / currnum;
        }
        return currnum / divsn;
    });
};

// 3- Create a function that checks if a value is NaN.

function isNotANumber(number) {

    if (!(typeof number === "number")) {
        return "Not A Number!";
    }
    return "a Number!";
}

console.log(isNotANumber(4 * 5))


// 4- Create a function that returns true if a number is even and false
// if odd

function evenOrOdd(number) {
    // test
    if (!(typeof number === "number")) {
        return "Not A Number!";
    }
    return number % 2 === 0;
}

console.log(evenOrOdd(11));

// 5- Create a function to concatenate two strings with a space in
// between

function concatString(str1, str2) {
    return str1.concat(" ").concat(str2);
}

console.log(concatString("Hello,", "world!"));

// 6- Create a function that takes a string and returns its uppercase
// version

function toUperCase(string) {
    return string.toUpperCase();
} 

console.log(toUperCase("jomaa"));

// 7- Create a function that takes a string and an index then returns
// the character at a given index in the string

function getCharByIndex(string, index) {
    // test
    typeof (string) !== "string" ? String(string) : string;
    if (!(typeof index === "number")) {
        if (isNaN(Number(index))) {
            alert("Please, enter valid number");
            return;
        }
    }

    if (index > string.length - 1) {
        alert("The index is greater than the word");
        return;
    }

    // return char[index];
    // return char.at(index);
    return string.charAt(index);
}

console.log(getCharByIndex("hello", false));

// 8- Create a functions greet() that takes a name of a person and then
// returns “Hello , name”

function greet(name) {
    return `Hello , ${name[0].toUpperCase()}${name.slice(1)}`;
}

console.log(greet("jomaa"));

// 9- Create a function that checks if a value is null or undefined

function checkNullOrUndefined(val) {
    if(!val) {
        return typeof val === "undefined"? "undefined" : "null";
    }
    return "Good value";
}

let notExist;
const listForTest = [
    "",
    0,
    null,
    undefined,
    ("dded" * "wedede"),
    ("wwd" / 2),
    notExist,
    false,
    true,
    123
];

console.log("test Started");
listForTest.forEach(val => console.log(checkNullOrUndefined(val)));

// 10- Create a function that generates a random number between two
// values.

function getRandomBetween2Values(...vals) {
    if(!(testDataType(vals))) {
        alert("Numbers Only");
    }
    const [val1 , val2] = vals;
    if (val1 > val2) {
        return Math.floor(Math.random() * (val1 - val2 + 1) + val2);
    }
    return Math.floor(Math.random() * (val2 - val1 + 1) + val1);
}


console.log(getRandomBetween2Values(10, 20));

// 11- Create a function that takes a number , checks its value and
// return “Positive” or “Negative” or “Zero”

function checkPositive(number) {
    return (number > 0) 
          ? "positive"
          : (number < 0)
          ? "negative"
          : "zero";
}

console.log(checkPositive(1))
console.log(checkPositive(0))
console.log(checkPositive(-1))

// 12- Create a function that safely evaluates a mathematical expression
// and handles errors gracefully.

function evalMathExp(expression) {

    try {
        console.log("Ji")
        return eval(expression)
    } catch (err) {
        alert("Please, enter a valid expression");
    }
}

console.log(evalMathExp(12 * 5 / 3 + 1 + "0eded0"))