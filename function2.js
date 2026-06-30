// function countZero(n){
//     if(n==0){
//         return 1;
//     }
//     let count=0;
//     while(n>0){
//         let last= n%10;
        
//         if(last==0){
//             count++;
//         }
//         n= parseInt(n/10)
//     }
//     return count;
// }
// let n=0;
// console.log(countZero(n));

function countZerosAtEnd(n){
   if(n==0){
     return 1
   }
  let count = 0 
  // one small issue
  while(n>0){
     let last = n%10 
     if(last ==0){
       count++
     }
     else{
       break
     }
     n = parseInt(n/10)
  }
  return count
}


function rev(n){
  
  let r = 0
  while(n>0){
    let last = n%10 
    r = r*10 +last
    n = parseInt(n/10)
  }
  return r
}

function displyEvenDigits(n){
  while(n>0){
    let last = n%10 
    if(last%2==0){
      console.log(last)
    }
    n = parseInt(n/10)
  }
}

let n = 10240
let numberOfZeros = countZerosAtEnd(n) // 2
let revNumber = rev(n) // 4201
displyEvenDigits(revNumber) // 0 2 4

for(let i = 1; i<=numberOfZeros; i++){
    console.log(0)
}

