//**************************function deaclration***********************************//

// function funcName(){
//     //do something
// }
// funcName();        // caling the function


// function hello(){
//     console.log("hello");
// }
// hello();

//************************function argument , parameter**************************//

// function sum(a, b){
//     let result = a+b;
//     // console.log(sum);
//     return result;
    
// }
//  console.log(sum(10, 15));

 //******************************************Loop by using function*********************************//

//  function printNum(){
//     for(let i=1; i<=10; i++){
//        console.log("hello")
//     }
    
//  }

//  printNum();

 //**************************************by using return keyword*********************************//
// function getSum(n){
//     let sum=0;
//     for(let i=1; i<=n; i++){
//         sum+=i;
//     }

//     return sum;
// }
// console.log(getSum(1000));

//*****************create a funvtion with roll a dice of random number 1to 6*********************//

// function rollDice(){
//     let result= Math.floor(Math.random()*6)+1;
//     // return result;          //with return keyword 

//     console.log(result);
// }
// // console.log(rollDice(result));
//  rollDice();

// *********************create a function average of three number***************//
// function average(a,b,c){
//     let averageNum= (a+b+c)/3;
//     console.log(averageNum);

// }
// average(4,5,3);

// //by using return keyword
// function average(a,b,c){
//     let averageNum= (a+b+c)/3
//     return averageNum;

// }
// console.log(average(5,5,5));

//**************************print multiplication table*******************************/
// function multiTable(n) {
// for(let i=1; i<=10; i++){
//     console.log(n*i);
// }
    
// }

// multiTable(10);

//**************By Using return keyword **********************/
// function multiTable(n) {
 
// for(let i=1; i<=10; i++){
//     //  let result= n*i;
//     console.log(n*i);
// }
//     return ;
// }

// console.log(multiTable(9));

//*****************************************Scope ****************************/

// let greet="hello";              //Global scope
// function changeGreet() {        // lexical Scope (outer)
//     let greet ="Namamste";      // Block Scope
//     console.log(greet);
//     function innerGreet(){      // lexical Scope (inner)
//         console.log(greet);
//     }
// }
//  console.log(greet);
//  changeGreet();


                         // Practice Question//
// Write a JavaScript function that returns array elements larger than a number.//

// let array=[3, 5, 6, 8, 7,9,10];
//  let num= 5;
// function getLargerElement(array, num){
//     for(let i=0; i<array.length; i++){
//         if(array[i]>num){
//             console.log(array[i]);
//         }
//     }
     
// }
// getLargerElement(array,num);

//Find unique character/////////////////

// let str= "abcdabcdefgggh";
// let ans= "";

// function uniqueChar(str) {
// for(let i=0; i<str.length; i++){
//      let currChar= str[i];
//      if (ans.indexOf(currChar)==-1){
//      ans+=currChar;
//      }
//     }
//     return ans;
// }
// console.log(uniqueChar(str));

//array splice the ItemToAdd

function splice(array, startIndex, deleteCount, ...itemsToAdd) {
   const newArray= [];
   //array before start index
   for(let i=0; i<startIndex; i++){
      newArray.push(array[i])
   }
   for(let i=0; i<itemsToAdd.length; i++){
    newArray.push(itemsToAdd[i]);
   }
   //array after the startindex+deletcound
   for(let i=startIndex+deleteCount; i<array.length;i++){
    newArray.push(array[i]);
   }
   return newArray;
}
 
let array = [1,2,3,4,5,6,7,8,9];
console.log("spilice", splice(array, 2, 3, 11,12,15, 16));

//squared srray

// let array10= [1,2,3,4,5,6,7,8,9]
// const squaredArray= array10.map(function(n));
