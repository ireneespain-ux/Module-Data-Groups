// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {

  if (!Array.isArray(list) || list.length == 0){
    return null
  }

  const filterList = list.filter(isNumber);
  if (filterList.length == 0) {
    return null
  }

  const middleIndex = Math.floor(filterList.length / 2);
  const sortedList = filterList.toSorted(compareNumbers);

  

  if (sortedList.length % 2 === 0){
    const median = (sortedList[middleIndex-1] + sortedList[middleIndex]) / 2;
    return median;
}
  else {
    return sortedList[middleIndex];
  }
}

function compareNumbers(a, b) {
  return a - b;
  }

function isNumber(x) {
  return Number.isFinite(x);
  }


module.exports = calculateMedian;
