// template literal
let fruit = "apple";
console.log(`hey ${fruit}`);

// multi liner literal
let hlo = `
hey
hlo
hi
bye`;
console.log(`multi literal ${hlo}`);

// assigning variable and expression inter polation with expresssion
let a = 10;
let b = 20;
console.log(`a is ${a} and b is ${b} added to gether we have ${a + b}`);

// function s in template
function animals(name, age) {
  return `my name is ${name} and my age is ${age}`;
}
console.log(animals("sri", 12));

// in html
let company = "hlooo";
let greetings = `<h1>${company}<h1>`;
console.log(greetings);

// condition
function student(age) {
  if (age >= 18) {
    return `my age ${age} so iam adult`;
  } else {
    return `my age ${age} so iam not adult`;
  }
}
console.log(student(50));
console.log(student(40));

// global scope : we have declare variable , outiside the function
let name1 = "sree";
function r() {
  console.log(name1);
}
r();

// local scope: we have declare variable , inside the function
function y() {
  let name2 = "lakshmi";
  console.log(name2);
} //console.log(name2)
y();

// block scope : we have declare the variable in between blocks { }, use only let and const , dont write function
{
  let name3 = "bhavani";
  console.log(name3);
}

// var let const in globsl, function  scope, block scope

// global let var const can work in inside and outside

let ab = "hi";
var bc = "ai&ds";
const ca = "ds";
function t() {
  console.log("global inside ", ab);
  console.log("inside", bc);
  console.log("inside", ca);
}
console.log("global  outside ", ab);
console.log("outside", bc);
console.log("outside", ca);
t();

// function ler var const can only work in inside
function w() {
  let yy = "hi";
  var ww = "ai&ds";
  const zz = "ds";
  console.log("function inside ", yy);
  console.log("inside", ww);
  console.log("inside", zz);
}
//console.log("inside",zz)
w();

// block let const can work in inside not outside , but var can both
{
  let yp = "hi";
  var wp = "ai&ds";
  const zp = "ds";
  console.log("block inside ", yp);
  console.log("inside", wp);
  console.log("inside", zp);
}
//console.log("let",yp)
function c(a,b){
    console.log(a+b)
    function e(g,k){
        console.log(g+k)
    }
    e(6,17)
}
c(4,6)

function qw(){
    let t ="bhavani"
    function we(){
        console.log(t)
    }we()
}
qw()

function wee(){
    let tt="toy"
    function eeq(){
        console.log(tt)
    } 
    return eeq
}
const trr=wee()
trr()

 console.log(Number.isNaN("123"))
// console.log(Number.isNaN("undefined"))
// console.log(Number.isNaN("abc"))
// console.log(Number.isNaN(nan))
// console.log(Number.isNaN(null))
console.log(isNaN("avc"))
console.log(isNaN(123))
console.log(isNaN(NaN))
console.log(isNaN(null))
console.log(isNaN(false))
console.log(isNaN(true))
console.log(isNaN(undefined))
console.log(isNaN("123"))

//json stringify ,json prase
//Create a JavaScript object and convert it into a JSON string using JSON.stringify().
//Convert a JSON string back into a JavaScript object using JSON.parse().

let toy={name:"teddy",color:"pink",price:20000}
const picture=JSON.stringify(toy) // convert to object to string
const box=JSON.parse(picture) //converts the string to object
console.log(picture)
console.log(box)

//Create a JavaScript object and convert it into a JSON string using JSON.stringify().
let student1={name:"bear",age:999}
console.log(JSON.stringify(student1))

function student33(){
  let hii2 = "hlo"
  function adress(){
    console.log(hii2)
  }adress()
}
student33()


//Write a program to demonstrate closures by maintaining a counter using an inner function.
function outer(){
  let count = 0 // count 0
  function inner(){
    count++  // increment 
    console.log(count) //outer () variable inside inner function
  } return inner // return the inner function we can see the outer function
}
const closure=outer()
closure()
closure()
closure()
//Create a private variable using closures and access it through inner functions.
function outer2(){
  let ui="hloo"
 function inner4(){
  console.log(ui)
}return inner4 // inner4 remebers the variable ui 
}
const uit= outer2()
uit()


