function isPalindrome(num) {
    let temp = num; 
    let res = ""; 
    
    while (temp > 0) {
        res += temp % 10;                 
        temp = Math.floor(temp / 10);   
    }

    if (num.toString() === res) {
        console.log(num + " is a Palindrome");
    } else {
        console.log(num + " is NOT a Palindrome");
    }
}

isPalindrome(404); 
isPalindrome(123); 