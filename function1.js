// let binaryStr = "1010";  // Binary input
// let decimal = 0;
// let power = 1;

// for (let i = binaryStr.length - 1; i >= 0; i--) {
//     let digit = binaryStr[i];
//     if (digit === '1') {
//         decimal = decimal + power;
//     }
//     power = power * 2;
// }

// console.log(decimal);  // Output: 10

// let n=1010;
// let power= 0;
// let decimal= 0;
// while(n>0){rrr
//     let digit= n%10 //0, 1, 0, 1
//     decimal += digit * 2**(power)
//      power++;
//     n= parseInt(n/10);
// }
// console.log(decimal)

// let n = 1010;      // binary number (as integer)
// let decimal = 0;   // result
// let power = 0;     // power position, starting from 0 (rightmost bit)

// while (n > 0) {
//     let digit = n % 10;            // last digit (0 or 1)
//     decimal += digit * (2 ** power);  // digit * 2^power
//     power++;                      // next bit position
//     n = Math.floor(n / 10);       // remove last digit
// }

// console.log(decimal);  // Output: 10


// factorial of NcR
                
// let n=5;
// let r= 3;
// let fact1=1;
// for(let i=1;i<=n; i++ ){
//     fact1 *=i;
// }
// let fact2=1
//     for(let j=1; j<=r;j++){
//      fact2 *=j
//     }
//     let fact3 = 1
//     for(let k=1; k<=n-r;k++){
//         fact3 *= k
//     }
//     let result= fact1/(fact2* fact3)
//     console.log(result)

// function fact(n){
//     let f=1;
//     for(let i=1; i<=n; i++){
//         f= f*i
//     }
//     return f;
// }
// let a=5;
// let b=3
// let ans= fact(a)/(fact(b)*fact(a-b))
// console.log( "finalFact", ans)

// let n = 123
// Step 1: Find sum of square of each digit => 1^2 + 2^2 + 3^2 = 14 
// ans for step 1 => n+step1 ans => 123 + 14 => 137

// step 2 => sum of cube of each digit => 1^3 + 3^3 + 7^3 => x 
// step 2 =>  137 + step2 => 137+x => 178 

// step 3 => 1^4 + 3^4+7^4 => sum whai hamara ans

// function finalAns(n, power){
//     let sum=0;
//     while(n>0){
//         let last= n%10;
//         sum = sum + last **(power)
//         n= parseInt(n/10)
//     }
//     return sum
// }
// let n=123;
// let square= finalAns(n,2)
// let step1= square+ n;
// let cube= finalAns(step1, 3)
// let step2= cube +step1;
// let power4= finalAns(step2, 4)
// console.log(power4)
    
// function sumOfDigit(n, power){
//     let sum=0;
//     while(n>0){
//         let last= n%10;
//         sum = sum + last**(power)
//         n= parseInt(n/10)
//     }
//     return sum
// }
// let n=405;
// let result= sumOfDigit(n,3)
// console.log(result)

//   *
//  * *
// *   *
//*     *
// *   *
//  * *
//   *
let n=4;
let rows= 2 * n - 1;
for(let i=1; i<=rows; i++){
    let row= "";
    let space, insideSpace;
    if(i<=n){
        space= n-i;
        for(let j= 1; j<=space; j++){
            row +=" ";
        }
    if(i==1){
       row += "*" 
    }
    else{
        row +="*";
      insideSpace= 2 * i -3;
    for(let k=0; k<insideSpace; k++){
        row += " ";
    }
    row += "*";
    }
    }
    console.log(row);
}