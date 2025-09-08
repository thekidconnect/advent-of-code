import { input } from "./input";

const lines = input.split("\n")
let sum = 0
function getFirstNumber(str) {
    for(let i=0;i<str.length;i++) {
        if (parseInt(str[i])) {
            return str[i]
        }
    }
}
function getLastNumber(str) {
    for(let i=str.length-1;i>=0;i--) {
        if (parseInt(str[i])) {
            return str[i]
        }
    }
}
for (let i=0;i<lines.length;i++) {
    const currentLine = lines[i]
    const firstNumber = getFirstNumber(currentLine)
    const lastNumber = getLastNumber(currentLine)
    const finalNumber = Number(firstNumber+lastNumber)
    sum+=finalNumber
}

const result = sum
console.log(result)