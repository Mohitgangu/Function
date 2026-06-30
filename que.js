// q1:
// Write a function that takes your name as a parameter and prints "Hello <name>".

// function Myname(name){
//     console.log("Hello" , name)
    
// }
// Myname("Mohit") // argument



//q2:
// Write a function that takes 2 numbers and prints their product.

// function productOf2Num(a,b){
//     let product= a*b;
//     return product;
// }
// console.log(productToNum(2, 4))


// q3:
// Write a function that takes 4 numbers and prints their product.

// function productOf4Num(a,b,c,d){
//     let product= a*b*c*d;
//     return product
// }
// console.log(productToNum(2,3,2,3))

//q4:
// Write a function named track_calls() that keeps track of how many times it has been called.
// track_calls() => called for 1 times
// track_calls() => called for 2 times
// track_calls() => called for 3 time 
// let count=0;
// function track_calls(){

// count++
// console.log(`called for ${count} times`)
    
// }
// track_calls()
// track_calls()
// track_calls()




// // q5: Take a function with three paramters and return the sum of three paramters and print the product of all 3 in same function

// function threeNum(a,b,c){
//     let sum= a+b+c;
    
//     let product= a*b*c;
//     console.log( product)
    
//    return sum;

// }
// console.log( threeNum(2,3,4))


// function isSpecialNumber(number) {
//     let sumFactorials = 0;
//     let originalNumber = number;
//     while (number > 0) {
//         let digit = number % 10;  
//         let factorial = 1;
//         for (let i = 1; i <= digit; i++) {
//             factorial *= i;
//         }
//         sumFactorials += factorial;
//         number = Math.floor(number / 10);
//     }
//     if (sumFactorials === originalNumber) {
//         return "YES";
//     } else {
//         return "NO";
//     }
// }

// // Input number
// let number = 145;  // You can change this value to test with other numbers

// // Output result
// console.log(isSpecialNumber(number));



// let n=4;
// let totalrows= 2*n-1;
// for(let i=1; i<=totalrows; i++){
//   let row="";
//   let space, insideSpace;
//   if(i<=n){
//     space= n-i;
//     for(let j=0; j<space; j++){
//       row += " ";
//     }
//     if(i==1){
//       row +="*"
//     }
//     else{
//       row +="*";
//       insideSpace= 2 * i-3;
//       for(let k=0; k<insideSpace; k++){
//         row +=" ";
//       }
//       row +="*"
//     }
//   }
//   else{
//     half= totalrows - i+1;
//     space= n-half;
//     for(let i=0 ; i<space ; i++){
//       row +=" ";
//     }
//     if(half==1){
//       row +="*";
//     }else{
//       row +="*";
//       insideSpace= 2 * half-3;
//       for(let j=0; j<insideSpace; j++){
//         row +=" ";
//       }
//       row += "*";
//     }
//   }
//   console.log(row)
// }
// let a= 145
// let original = a;
// let sum = 0;

// while (a > 0) {
//   let last = a % 10;

//   let fact = 1;
//   let i = 1;
//   while (i <= last) {
//     fact = fact * i;
//     i++;
//   }

//   sum = sum + fact;
//   a = Math.floor(a / 10); // Better than (a - last)/10
// }

// if (sum == original) {
//   console.log("YES");
// } else {
//   console.log("NO");
// }

