function sumofnumber(){
    let num1 = +prompt("Enter your First Number");
    let num2 = +prompt("Enter your Second Number");
    console.log(num1 + num2)
}
function subtractionofnumber(){
    let num1 = +prompt("Enter your First Number");
    let num2 = +prompt("Enter your Second Number");
    console.log(num1 - num2)
}
function multiplicationofnumber(){
    let num1 = +prompt("Enter your First Number");
    let num2 = +prompt("Enter your Second Number");
    console.log(num1 * num2)
}
function divisionofnumber(){
    let num1 = +prompt("Enter your First Number");
    let num2 = +prompt("Enter your Second Number");
    console.log(num1 / num2)
}
function modulusofnumber(){
    let num1 = +prompt("Enter your First Number");
    let num2 = +prompt("Enter your Second Number");
    console.log(num1 % num2)
}

// second algorithm

let num1 = +prompt("Enter your First Number");
let operator = prompt("Choose one Operator(+ , - , * , / or %)")
let num2 = +prompt("Enter your Second Number");

switch(operator){
    case "+":
    console.log(`Result: ${num1} + ${num2} =`,  num1 + num2);
    break

    case "-":
    console.log(`Result: ${num1} - ${num2} =` ,  num1 - num2);
    break

    case "*":
    console.log(`Result: ${num1} * ${num2} =` ,  num1 * num2);
    break

    case "/":
    console.log(`Result: ${num1} / ${num2} =`,  num1 / num2);
    break

    case "%":
    console.log(`Result: ${num1} % ${num2} =` ,  num1 % num2);
    break

    default:
        console.log("Something went wrong")
}