function tally(items) {

    if (!Array.isArray(items)) {
        throw new Error ("Input must be an array");
    }

     const counter = {};
     for (const item of items) {
        if (Object.hasOwn(counter, item)) {
            counter[item] += 1;
        } else {
            counter[item] = 1;
        }
}

 return counter;

}


module.exports = tally;
