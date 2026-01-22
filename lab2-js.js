

// 1- Create a function called ‘capitalizeWords’ that takes a string
// and returns the string with the first letter of each word capitalized.

function capitalizeWords(string) {
    return string.split(" ").map( word => `${word[0].toUpperCase()}${word.slice(1)}`).join(" ");
}

console.log(capitalizeWords("how are you"));



// 2- Create a function called ‘mergeSortedArrays’ that takes two
// sorted arrays and returns a single sorted array by merging them.
// ([1, 3, 5], [2, 4, 6]) ==> [1, 2, 3, 4, 5, 6]

function mergeSortedArrays(arr1, arr2) {
    // return arr1.concat(arr2).sort();
    return [...arr1, ...arr2].sort();
}

console.log(mergeSortedArrays([1, 2, 5], [3, 4]));




// 3- Write a function called ‘sumOfSquares’ that takes an array of
// numbers and returns the sum of their squares.
// Hint : use reduce()

function sumOfSquares(nums) {
    // return nums.reduce( (sum, currVal) => sum + Math.pow(currVal, 2), 0);
    return nums.reduce( (sum, currVal) => sum + currVal**2, 0);
}

console.log(sumOfSquares([1, 2]));


// 4- Create a function called ‘filterArray’ that takes an array and a
// callback function. The filterArray function should return a new array
// that contains only the elements for which the callback function
// returns true.
// Hint : do not use built in methods

function filterArray(array, callback) {
    let passedValues = [];
    // for (let i=0; i<array.length; i++) {
    //     if (callback(array[i])) {
    //         passedValues.push(array[i]);
    //     }
    // }
    for (let ele of array) {
        if(callback(ele)) {
            passedValues.push(ele);
        }
    }
    return passedValues;
}

let nums = [1, 2, 3];

function getEven(number) {
    return number % 2 === 0;
}
console.log(filterArray(nums, getEven));



let names = ["Ali", "Osama", "Ahmed", "Hassan", "Amany", "Jomaa"];

function startsWithA(name) {
    console.log(name)
    return (name.charAt(0).toLowerCase() === "a");
}

console.log(filterArray(names, startsWithA));



// 5- Create a function called ‘mapArray’ that takes an array and a
// callback function. The mapArray function should return a new array
// where each element is the result of the callback function applied to
// the corresponding element of the input array.
// Hint : do not use built in methods

function mapArray(array, callback) {
    let passedValues = [];
    for (let element of array) {
        passedValues.push(callback(element));
    }
    return passedValues;
}

function first3Letters(val) {
    return val.slice(0, 3);
}

console.log(mapArray(names, first3Letters));


// 6- Create a function called ‘reduceArray’ that takes an array, a
// callback function, and an initial value. The reduceArray function
// should return a single value that is the result of applying the
// callback function to each element of the array, using the initial
// value as the starting point.
// Hint : do not use built in methods

function reduceArray(array, callback, initialVal) {
    let lastVal = initialVal;
    for (const val of array) {
        lastVal = callback(lastVal, val);
    }
    return lastVal;
}

function plus2(acc, curr) {
    return acc + curr;
}

console.log(reduceArray([1, 2, 3], plus2, 0));



// 7- Create a function called forEachArray that takes an array and a
// callback function. The forEachArray function should apply the
// callback function to each element of the array.

// Hint : do not use built in methods


function forEachArray(array, callback) {
     for(let i=0; i<array.length; i++) {
        callback(array[i]);
    }
}

let result = forEachArray([1, 2, 3], (currentVal) => {
    // return currentVal + 100;
    console.log(currentVal + 100)
})

console.log(result);


// 8- Write a function called findMax that takes an array of numbers and
// returns the maximum number in the array.
// Hint : use Math.max()

function findMax(nums) {
    return Math.max(...nums);
}

console.log(findMax([1, 3, 15, 10]));



// 9- Write a function called mergeObjects that takes two objects and
// returns a new object that combines the properties of both. If a
// property exists in both objects, the value from the second object
// should be used.


function mergeObjects(obj1, obj2) {
    return {
        ...obj1,
        ...obj2
    }
}

console.log(mergeObjects(
    {
        username: "Ahmed",
        age: 45,
    },
    {
        id: 104,
        age: 13,
    }
));




// 10- Write a function called invertObject that takes an object and
// returns a new object where the keys and values are swapped.
// { a: 1, b: 2, c: 3 } ==> { 1: 'a', 2: 'b', 3: 'c' }



function invertObject(obj) {
    const invertedObj = {};
    const objKeys = Object.keys(obj);
    
    for(let i=0; i<objKeys.length; i++) {
        invertedObj[obj[objKeys[i]]] = objKeys[i];
    }

    return invertedObj;
}

// function invertObject(obj) {
//     const invertedObj = {};
    
//     for(const key in obj) {
//         invertedObj[obj[key]] = key
//     }

//     return invertedObj;
// }


console.log(invertObject({ a: 1, b: 2, c: 3 }));




// 11- Write a function called omitKeys that takes an object and an
// array of keys, and returns a new object that omits the specified keys.
// { a: 1, b: 2, c: 3, d: 4 } ==> omit (b , d) ====> { a: 1, c: 3 }



function omitKeys(obj, arr) {
    const newObj = {};

    for(const key in obj) {
        let shouldOmit = false;

        for(let i=0; i<arr.length; i++) {

            if (key === arr[i]) {
                shouldOmit = true;
                break;
            }
        }
    
        if(!shouldOmit) {
            newObj[key] = obj[key];
        }

    }

    return newObj;

}

console.log(omitKeys({ a: 1, b: 2, c: 3, d: 4 }, ["a", "b"]));





// 12- Write a function called pickKeys that takes an object and an
// array of keys, and returns a new object that includes only the
// specified keys.

// { a: 1, b: 2, c: 3, d: 4 } ==> omit (b , d) ====> { b: 2, d: 4 }


function pickKeys(obj, arr) {

    const newObj = {};

    for(const key in obj) {
        let isExist = false;

        for(let i=0; i<arr.length; i++) {
            
            if(key === arr[i]) {
                isExist = true;
                break;
            }
        }

        if(isExist) {
            newObj[key] = obj[key];
        }
    }

    return newObj;
}

console.log(pickKeys({ a: 1, b: 2, c: 3, d: 4 }, ["b", "c"]));


// 13- Write a function called reverseArray that takes an array and
// returns a new array with the elements in reverse order.


// function reverseArray(array) {
//     return array.reverse();
// }

function reverseArray(array) {
    let newArray = [];
    // let counter = 0;
    for(let i=array.length - 1; i>=0; i--) {
        // newArray[counter] = array[i];
        // counter++;
        newArray.push(array[i]);
    }
    return newArray;
}

console.log(reverseArray([1, 2, 3]));


// 14- Write a function called countOccurrences that takes an array and
// a value, and returns the number of times the value appears in the
// array.

function countOccurrences(arr, val) {
    let counter = 0;

    for(const value of arr) {
        if (value === val) counter++;
    }

    return counter;
}

console.log(countOccurrences(["s", "4", "s", "ss", "55", "s"], "s"));


// :>>> done!