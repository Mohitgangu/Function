// * * * * *
//     *
//     * 
//     * 
// * * * * * 

let n=5
for(let i=1; i<=n; i++){
    let str="";
    if(i===1 || i==n){
        str = "* ".repeat(n)
         
    } else{
        str= '  '.repeat(Math.floor(n / 2)) + '* ';
    }
    
    
   console.log(str)
    
}