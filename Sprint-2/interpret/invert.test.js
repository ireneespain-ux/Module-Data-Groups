const invert = require("./invert");

test("invert an object 1 property", () => {
    expect(invert({a : 1})).toEqual({"1" : "a"})
});



test("invert an object with many properties", () =>{
    expect(invert({a : 1, b : 2})).toEqual({
        "1" : "a",
        "2" : "b"
    });
});