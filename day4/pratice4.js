// js datatypes
let a = "lakshmi"
console.log(a, typeof a)
let ispassed = true
console.log(ispassed, typeof ispassed)
let city
console.log(city, typeof city)
let middlename = null
console.log(middlename, typeof middlename)
let age =5
let canvote = age >= 18;
console.log(canvote, typeof canvote)
if(canvote){
    console.log("eligible to vote")
 
} else {
    console.log("not eligible to vote")
}
a = 20
b = 3
console.log(a/b)
let x = 10
x += 5
x -= 2
x *= 3
x /= 4
console.log(x)
//logical
let ages = 20
let fff = true
console.log(ages >= 18 && fff)
console.log(ages < 18  ** fff)
console.log(!fff)
// type of coversion and type coercion
let c = Number("100")
console.log(c, typeof c)
let f = String(200)
console.log(f, typeof f)
let g = Boolean(1)
console.log(g, typeof g)
// text to number
console.log("20" + 12)
// number to text
console.log(20 + "12")

console.log("20" == 20)// == check only value
console.log("20" === 20)// ==== checks value and data  type
// fuction excution context and calls stack
function second(){ // function second is called inside first box
    let y = 20;  // local variable y is created 
    console.log(y)
}
function first(){ // function first is called in 1st box of stack
    let x = 10;
    second() // function second is called and excuted in 2nd box of stack
    console.log(x) // after excution of second fuction, comes back to firest function and excutes the remaining code
}
first()//first fuction is called and excuted in 1st box of stack
let siteName = "website"// global variable
function site(){
    console.log(siteName)
}
site()
console.log(siteName)
//fuction scope
function o(){ // declare inside function
    let s = "hello"
    console.log(s)
}
o()

