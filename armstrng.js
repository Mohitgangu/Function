// function countDigit(n){  // count the digit  //123
//     let count=0
//     while(n>0){
//         let last= n%10;  
//         count++
//         n = parseInt(n/10) 
//     }
//     return count
// }
// // console.log(countDigit(123456)) 
 
// function sumOfDigit(n){       // find the sum and cube
//     let numberOfDigit= countDigit(n)
//     let sum=0;
//     while(n>0){
//         let last= n%10
//         sum= sum + (last**numberOfDigit);
//         n= parseInt(n/10)
//     }
//     return sum
//     // console.log(sum)
// }
// // sumOfDigit(123)
// let n=153;             // check the condition of armstrong
// let sum= sumOfDigit(n);
// if(n==sum){
//     console.log("Armstrong")
// } else {
//     console.log("NOT")
// }

// let a= 9;
// let b= 15;
// let find= Math.max(a,b)
// let HCF=0
// // console.log(find)
// for(let i=1; i<=find; i++){
//     if(a%i==0 && b%i==0){
//         lcm= i
        
//     }
    
// }
// console.log(HCF)

// CHeck number will be mars number or not mars number
// let n=199;
// let steps=0;
// while(n>=10){
//     let sum=0;
//     while(n>0){
//         let last= n%10;
//         sum= sum + last;
//         n= parseInt(n/10);
        
//     }
//     steps++;
//      n=sum
// //    console.log(sum)
// }
// if(steps%2==0){
//     console.log("Mars number")
//   } else{
//     console.log("Not mars number")
//   }

// function checkMarsNum(a){
//  let steps= 0;
//  while(a>=10){
//    let sum=0;
//    while(a>0){
//      let last= a%10;
//      sum = sum + last
//      a= parseInt(a/10)
//    }
//    steps = steps + 1
//    a = sum;
// //   console.log(sum);
//  }
//  return steps
// }
// let step = checkMarsNum(199);
// if(step%2==0){
//     console.log("YES")
// } else{
//     console.log("NO")
// }

// let a= 10;
// let b= 50;
// for(let i=a;i<=50; i++){
//   if(i%3==0 && i%7==0 && i%5 !=0){
//     console.log(i)
//   }
// }

// function countDigit(a,b){
// for(let i=a; i<=b; i++){
//      if(i%3==0 && i%7==0 && i%5 !=0){
        
//        console.log(i)
//   }
    
//   }
  
// }
//  countDigit(10,50)

// let a= 2;
// let b=3;
// let lcm=1;
// let max= Math.max(a,b)
//  for(let i=max; i<=1; i++){
//   if(max%i==0 && b%i==0){
//     lcm *=i
//     console.log(lcm)
//   }
  
//  }