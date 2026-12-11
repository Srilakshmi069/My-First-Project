 function outer(){
    let x=10
    function inner(){
        console.log(x)
    }
    return inner // given inner to outside
} 
const fn=outer()// inner gets its backpack , fn is inner
fn()

function siri(){
    console.log("hello")
}
siri()
(function (){ // without writing function name we simply use parathese , we call onlt()
    console.log("hi")
}) ()

// a function that accepts another function as an argument and executes it.

function runfuction(fn){
    fn()
}

function sayHello(){
    console.log("hello")
}
runfuction(sayHello)
//a function that returns another function and demonstrate closures. 
function outerFunction(){
    let a = 10
    function innerFunction(){
      //  a++ 
        console.log(a)
    }
    return innerFunction
}
const counter = outerFunction()
counter()
counter()
counter()

const add = (a, b)=>a+b
console.log(add(3,6))

function functionName(b,c){
    console.log(b+c)
}
functionName("hi",3,5)

const sub =(s,h)=>s-h
    console.log(sub(6,9))
// Anonymous without a ()name
const addNumber=function(f,g){
    const result=f+g
    console.log("anonymous",result)
}
addNumber( 6,8)

const addNumbers=function(e,r){
    let hi=e*r
   console.log(hi)
  // console.log(hi, addNumbers(8,0))
}
addNumbers(8,7)
//immediately invoked function expression
(()=>{
   console.log(3+4)
})()

(function(s,r){
    const sum=s+r
    console.log(sum)
})(4,6)
//multiline strings uses blackticks
let address=`123 main
vijayawada,ap`
//variable interpolation
let name1="ravi"
let greets=`hello ${name1}!`

//strings
let name="sri lakshmi"
let age=19
let height=5.5
console.log(` 
    my name is : ${name} 
    my age is : ${age}
    my height is : ${height}`)

    
const i =`hi 
my dear
friends`
console.log(i)
// length
let names='srilakshmi,bhavani'
console.log("length:",names.length)
//
let tree='appletree'
let len=tree.length
console.log(len)
//substring
let w='javascript tutorial'
let s=w.substring(0,12)
console.log(s)

//upper case and lower case
let g="srilakshmi"
let l=g.toUpperCase()
let d=g.toLowerCase()
console.log(l)
console.log(d)
// string search
let q="hi hello hey"
let y=q.indexOf("hello")
console.log(y)
// replace string
let xt="hey iam learning javascript using the javascript syntax"
let jj=xt.replace(/learning/g,"studying")
    console.log(jj)
// trimming whitespace
let ss1='   helo hi  '
let ss2=ss1.trim()
console.log(ss2)
//access
let ww1='learn the javascript'
let ww2=ww1[8]
console.log(ww1)
ww2=ww1.charAt(8)
console.log(ww2)

let ys="book is not a booking"
let srr=ys.at(-1)
console.log(srr)
//reverse string
let string="hi my name is"
let reverse=string.split('').reverse().join('')
console.log(reverse)

function reversestring(str2){
    return str2.split("").reverse().join("")
}
console.log(reversestring("bhavani"))

//by using for loop
let str3="lakshmi"
let reversed=""
for(let i=str3.length-1;i>=0;i--){
    reversed +=str3[i]
}
console.log(reversed)


































