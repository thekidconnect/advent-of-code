import { input } from "./input";

const lines = input.split("\n")
let sum = 0
const digits = {'one':'1','two':'2','three':'3','four':'4','five':'5','six':'6','seven':'7','eight':'8','nine':'9'}
const keys = Object.keys(digits)
function getFirstNumber(str) {
    let result
    for(let i=0;i<str.length;i++) {
        if (parseInt(str[i])) {
            result = str[i]
        }
        // If not a digit, check if the next sequence of characters spell a digit
        else {
            for(let j=0;j<keys.length;j++) {
                if(str.slice(i,i+5).startsWith(keys[j])) {
                    result= digits[keys[j]]
                }
            }
        }
        if (result) {
            console.log(result)
            return result
        }
    }
}
function getLastNumber(str) {
    let result
    for(let i=str.length-1;i>=0;i--) {
        if (parseInt(str[i])) {
            result = str[i]
        }
        else {
            for(let j=0;j<keys.length;j++) {
                if(str.slice(i,i+5).startsWith(keys[j])) {
                    result = digits[keys[j]]
                }
            }
        }
        if (result) {
            console.log(result)
            return result
        }
    }
}
for (let i=0;i<lines.length;i++) {
    const currentLine = lines[i]
    console.log("\n".repeat(5))
    console.log(currentLine)
    const firstNumber = getFirstNumber(currentLine)
    const lastNumber = getLastNumber(currentLine)
    const finalNumber = Number(firstNumber+lastNumber)
    console.log(finalNumber)
    sum+=finalNumber
}

const result = sum
console.log(result)