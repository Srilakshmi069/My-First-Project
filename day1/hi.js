console.log("hello world");
// convering string to number
let str = "123";
let num = Number(str);
console.log(num); // Output: 123

//converting number to string
let num2 = 89
let str2 = String(num2)
console.log(num2, typeof num2)
console.log(str2, typeof str2)
//converting string to boolean
let str3 = "true";
let bool = Boolean(str3)
console.log(bool)
//type coercion means automatically converting one data type into another data type in correct order
let a = "6"
let c = 9
console.log(a+c)

let b = 7
let d = "3"
console.log(b-d)
// Assignments 
let x = 10;
x += 5;
console.log(x)
let y = 20
y *= 4
y /= 2
console.log(y)
// comparison operators
let z = "10"
let p = 10
console.log(z == p)// same value 10 , igores string vs num true
console.log(z === p)// same value but different data type f
console.log(z != p)// values are equal but different data type false
console.log(z !== p)// values are equal but different data type true
console.log(z > p)// false
console.log(z < p)// false

console.log("lakshmi")
console.log(20)
console.log("vijayawada")

let r = 10
r = 20
console.log(r)

const li = [1,2,4]
console.log(li)

var v = 20
console.log(v)

let k ="sri"
console.log(k, typeof k)
let l = 20
console.log(l, typeof l)
let m = true
console.log(m, typeof m)
let n = null
console.log(n, typeof n)
let o
console.log(o, typeof o)
let s = Symbol("hello")
console.log(s, typeof s)
let q = 123456789n
console.log(q, typeof q)
let j = {name: "sri", age: 13}
console.log(j, typeof j)
let f = [2,4,6,7]
console.log(f, typeof f)

