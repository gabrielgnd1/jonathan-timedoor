// let input1 = prompt("Enter operator + for addition, - for subtraction, x for multiplication and / for division")
// let input2 = Number(prompt("Enter first number"))
// let input3 = Number(prompt("Enter second number"))
// let result = 0

// if (input1 !== "+" && input1 !== "-" && input1 !== "x" && input1 !== "/") {
//     input1 = prompt("Enter a real operator")
// }

// while (!Number.isInteger(input2)) {
//     input2 = Number(prompt("Enter a real number"))
// }

// while (!Number.isInteger(input3)) {
//     input3 = Number(prompt("Enter a real number"))
// }

// switch (input1) {
//     case "+":
//         result = input2 + input3
//         break
//     case "-":
//         result = input2 - input3
//         break
//     case "x":
//         result = input2 * input3
//         break
//     case "/":
//         result = input2 / input3
//         break
// }

// console.log(result)


var questionList = ["What country has the longest coastline in the world?", "By size, what is the smallest country in the world?", "which country has a unicorn as their national animal?", "whichh country is the home to the tallest building in the world?", "officiall, what's the coldest country in the world?"]
var answerList = ["Canada", "Vatican City", "Scotland", "United Arab Emirates", "Russia"]
var score = 0
var i = 0

do {
    var playerAnswer = prompt(questionList[i]).toLowerCase
    var answerKey = answerList[i].toLowerCase
    if (playerAnswer = answerKey){
    score+=20
    }else score +0 
    i++

}while (i<5)

console.log(score)