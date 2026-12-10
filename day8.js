// //execution context
// console.log(a)
// var a=10 // var a memory created but undefind
// t()
// function t(){ // store the full ()in memory
//     console.log("inside test")
// }
// let b=20//hoist ayyi tdz, tbz end and assign value
// console.log(b)
// //call stack
// // function a(){
// //     console.log("A")
// // }
// // function b(){
// //     a()
// //     console.log("B")
// // }
// // b()
// // largest of 3 numbers
// function largestNumbers(a,b,c){
//     return Math.max(a,b,c)
// }
// console.log("large number",largestNumbers(10,20,50))
// console.log("large number",largestNumbers(30,40,60))
// console.log("large number",largestNumbers(70,80,90))

// function number(a,b,c){
//     if(a>=b && a>=c){
//         return a
//     }
//     else if(b>=a && b>=c){
//         return b
//     }
//     else{
//         return c
//     }
// }
// console.log("larger num:",number(30,50,20))

// function prime(n){
//     if (n<=1) 
//         return false
//     for (let i=2; i<n; i++){
//         if(n%i==0){
//             return false
//         }
//     }
//     return true
// }
// console.log(prime(7))
// console.log(prime(10))

function primeNumber(k){
    if(k<=1)
        return false
    if(k==2)// only for 2 
        return true
    return true // k kosam , extra values kosam, other values like 5,7,
}
console.log(primeNumber(2))

function primeTwo(s){
    if(s<=1)
        return false
    for(i=2;i<s;i++){
        if(s%i==0){
            return false
        }
    }
    return true
}
console.log("hi",primeTwo(1))
console.log("hello",primeTwo(5))
console.log("bye",primeTwo(4))


function factorial(n){
    if(n<0)
        return undefined
    let result=1
    for(let i=1;i<=n;i++){
        result=result*i // 1x1,1x2=2,2x3=6,6x4=24,24x5=120
    }
    return result
}
console.log(factorial(5))
console.log(factorial(0))

function reverseNumber(m){
    let rev=0
    while(m>0){ // we want to repeat the step again and again until 0
       let digit =m%10 // 123%10=3, 12%10=2,1%10 =1
       rev=rev*10+digit // 3 , 32 , 321
       m=Math.floor(m/10)// 123 , 12, 1, 0
    }
    return rev // after completion of the loop , it will goes to function call by using return
}
console.log(reverseNumber(123))
// arrow function
const add = function(a,b){
    return a+b
}
console.log(add(5,2))


const add22=(e,f)=>
    {
    return e+f
    }

    console.log(add22(5,8))

// lexical scope means function can use variables that were written in outsideit,
// inner functions always see outer variables but outer function can not see inner variable
function outer(){
    let name="sri"// outer variable name
    function inner(){
        console.log(name)// inner function access the outer variable
    }
    inner()
}
outer()
//higher order () takes another () as a argument or returns a function
const multi=(y,x)=>y*x
const div=(y,x)=>y/x
function calculate(y,x, operation){
    return operation(y,x)
}
console.log(calculate(10,5,multi))
console.log(calculate(10,5,div))