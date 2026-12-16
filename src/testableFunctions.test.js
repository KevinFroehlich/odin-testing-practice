import { capitalize, reverseString, Calculator, caesarCipher, analyzeArray } from "./testableFunctions.js"

test('returns the string with the first letter capitalized', () => {
    expect(capitalize("this sucks")).toBe("This sucks")
})

test('returns the string reversed', () => {
    expect(reverseString("this sucks")).toBe("skcus siht")
})

test('returns the sum of both arguments', () => {
    const calculator = new Calculator
    expect(calculator.add(1,2)).toBe(3)
})

test('returns the difference of the second argument subtracted from the first', () => {
    const calculator = new Calculator
    expect(calculator.subtract(2,1)).toBe(1)
})

test('returns the quotient of the first argument divided by the second', () => {
    const calculator = new Calculator
    expect(calculator.divide(6,3)).toBe(2)
})

test('returns the product of both arguments', () => {
    const calculator = new Calculator
    expect(calculator.multiply(5,5)).toBe(25)
})

test('returns the string with every letter shifted by the given amount', () => {
    expect(caesarCipher("T i B . Z z!", 1)).toBe("U j C . A a!")
})

test('returns an object with min, max, average and length properties', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
  average: 4,
  min: 1,
  max: 8,
  length: 6
})
})
