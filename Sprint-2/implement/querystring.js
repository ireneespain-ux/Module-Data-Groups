function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const breakIndex = pair.indexOf("=");
    const key = pair.slice(0,breakIndex);
    const value = pair.slice(breakIndex+1);
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
