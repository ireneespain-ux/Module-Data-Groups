// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    //invertedObj.key = value;
    invertedObj[value] = key;
  }

  return invertedObj;
}
module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// --> it return the same key : 1
// b) What is the current return value when invert is called with { a: 1, b: 2 }
// --> key : 2
// c) What is the target return value when invert is called with {a : 1, b: 2}
// --> ["1" : "a"] ["2" : "b"]
// c) What does Object.entries return? Why is it needed in this program?
// --> it returns both key and value of an object in an array, we need it to convert object to array and then invert
// d) Explain why the current return value is different from the target output
// --> because dot notation .key create a property named "key", it doesn't swap the key and value
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
