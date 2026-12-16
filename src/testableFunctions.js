function capitalize(string) {
    let arr = string.split("")
    arr[0] = arr[0].toUpperCase()
    return arr.join("")
}

function reverseString(string) {
    return string.split("").reverse().join("")
}

class Calculator {
    constructor() {
        this.add = (a,b) => {
            return a + b
        }
        this.subtract = (a, b) => {
            return a - b
        }
        this.divide = (a, b) => {
            return a / b
        }
        this.multiply = (a, b) => {
            return a * b
        }
    }
}

function caesarCipher(string, shift) {
    let arr = string.split("")
    arr = arr.map((letter) => {
        if (/[^\w\s]/.test(letter) || letter === " ") {
            return letter
        } else {
        let letterCode = letter.charCodeAt(0) + shift

        if(letterCode > 122) {
            letterCode = 96 + ( letterCode - 122)
            return String.fromCharCode(letterCode)
        } else if(letterCode > 90 && letterCode < 97) {
            letterCode = 64 + (letterCode - 90)
            return String.fromCharCode(letterCode)
        } else {
            return String.fromCharCode(letterCode)
        }}
    })
return arr.join("")
}

function analyzeArray(array) {
    return { average: array.reduce((a, b) => a + b) / array.length, min: Math.min(...array), max: Math.max(...array), length: array.length}
}

export { capitalize, reverseString, Calculator, caesarCipher, analyzeArray }