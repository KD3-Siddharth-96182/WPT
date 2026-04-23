function isPrime(n) {
    if(n<=1){
        return false;     
    }
    for(let i=2;i<=Math.sqrt(n);i++){
        if(n%i==0){
            return false;
        }
    }
    return true;

}

let isNumPrime=isPrime(23);
if(isNumPrime){
    console.log("Given number is Prime number");
    
}else{
     console.log("Given number is not Prime number");
}

// console.log(isPrime(40000000003));

