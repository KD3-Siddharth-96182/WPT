function calculator(num1, num2, operator) {
    switch (operator) {
        case "+":
            return num1+num2;
            break;
        case "-":
            return num1<num2 ? num2-num1: num1-num2;
            break;
        case "*":
            return num1*num2
            break;
        case "/":
            return num2===0 ? "Error: Cant divide by zero":num1/num2;
            break;
        default:
            return  "Invalid Operator";
            break;
    }
}


console.log(calculator(10,0,"*"));
