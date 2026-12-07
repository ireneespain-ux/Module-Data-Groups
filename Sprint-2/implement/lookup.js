function createLookup(countryCurrencyPairs) {
  // implementation here
 const lookup = {}; //create an empty look up to store the result
 for (const pair of countryCurrencyPairs){ //look up for the pair values
  console.log(pair);

  const countryCode = pair[0]; //access them using indexes
  const currencyCode = pair[1]

  lookup[countryCode]= currencyCode;
  }
  
  return lookup;
}

module.exports = createLookup;