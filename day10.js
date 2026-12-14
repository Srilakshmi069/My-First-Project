// const text="javascript"
// a=text.slice(0,4)
// a1=text.slice(-6)
// a2=text.slice(0,-7)
// a3=text.slice(2,-6)
// console.log(a3)
// // substring
// const string = "lakshmi"
// a4=string.substring(0,4)
// a5=string.substring(4,0)//agruments swapped
// a6=string.substring(4)
// a7=string.substring(-3,4)//negative becomes 0
// console.log(a7)
// //chatAt()
// const chat="bhavani"
// a8=chat.charAt(0)
// a9=chat.charAt(4)
// a10=chat.charAt(100)//empty string
// console.log(a9)
// //concatenate
// let user ="sri"
// let name = "lakshmi"
// fullname=user+" "+name
// console.log(fullname)
// //concatenate with template literal
// let firstName = "sri"
// let lastName="lakshmi"
// full=`${firstName} ${lastName}`
// console.log(full)
// //Arrays
// const fruits=['apple','banana','orange']
// const mixed =["works",1,true]
// const empty=[]
// console.log(`${fruits}
//      ${mixed} 
//      ${empty}`)
//      console.log(fruits)
//      console.log(mixed)
//      console.log(empty)
// //access ,update,remove array
// const hey =["hi", "bye", "hello"]
// danger = hey[1]
// console.log(danger)

// const book=["india book","china book","korean book"]
// book[3]= "hi book"
// console.log(book)

// const grammer = ["nation","naion","india"]
// delete grammer[1]
// console.log(grammer)

// splice 
// const age=[10,20,100,20]
// //ages=age.splice[2]
// age.splice (3,3)// remove 1 element at index1
// console.log(age)
// //removing last elemnet or 1t elemnt
// const items=[10,"apples",20]
// items.pop()//removes last
// items.shift()//removes first
// console.log(items)

// const ocean =["fish","jelly fish","catfish"]
// ocean.push("hourse fish")
// console.log(ocean)

// const tree=["banana","carrot","leaf","apple","heyy"]
// //tree.unshift("trees:")
// tress=tree.slice(0,3)
// console.log(tress)

// //for loop ,for of ,for each
// const fruit =["apple","banana","graphs"]
// for(i=0;i<fruit.length;i++){
//     console.log(fruit[i])
// }

// const g =["a","b","c"]
// for(const gs of g){
//     console.log(gs)
// }

// const u=["d","f","t","y"]

// u.forEach((k,index)=>{
//     console.log(index, k)
// })
// //map makes new array using present array
// const numbers=[1,2,3,4,5,6]
// let multi=numbers.map(n => n*2)
// console.log(multi)

// let series=[2,4,5,7,8]
// let num=series.map(n => n* 3)
// console.log(num)

// //filters 
// let naturalnumber=[1,2,3,4,5,6,7,8,9,10,1,22,45,67,24,23,89,100]
// let even=naturalnumber.filter(n => n%2==0)
// console.log("filter even:",even)

// // find
// let wholenumbers=[1,2,3,14,15,16,17,20]
// let findnumbers=wholenumbers.find(n => n>10)
// console.log(findnumbers)

// const h =("srilakshmi")
// let k=h.split("").reverse().join("")
// console.log(k)

// let numberss=[1,2,3,4,5]
// for(i=0;i<numberss.length;i++){
//     console.log(numberss[i])
// }


// const lakshmi=[12,3,4,5,6,7]
// //lakshmi.push(19)
// // lakshmi.pop()
// // lakshmi.shift()
// // lakshmi.unshift(1)
// // lakshmi.indexOf(2)
// // lakshmi.reverse()
// const lak=lakshmi.sort()
// console.log(lak)
// var tree =[5,7,3,6,2]
// let sort = tree.sort()
// console.log(sort)
var tree1 =[2,4,7,5]
let sort2 = tree1.sort()
console.log(sort2)
//include
let sentence ="iam a student"
let word = "student" 
if(sentence.includes(word)){
    console.log("word find")
}
else{
    console.log("not found")
}
//++ --
let natural=(10)
//natural++
natural--
console.log(natural)
// ternary operator
const age=19
const result=age>=18?"eligible":"not eligible"
console.log(result)
// even or add
const a = 4
const b = a%2==0?"even":"odd"
console.log(b)
// greater 2 numbers
let q =10
let r =9
let greater=q>r?"q is greater":"r is greater"
console.log(greater)
// bitwise and ,or,xor,left shift , right shit
let l=5
let v=3
// let answer=l&v
// console.log(answer)
//let answer=l|v
let answer=l^v
// let answer=l~v
// let answer=1>>v
// let answer=l<<v
console.log(answer)

// function functionName(a,b){
//     console.log(a+b)
// }
// functionName(2,5)

// left shift
let hlonumbeer=3
let hi=hlonumbeer>>1
console.log("right shift:",hi)
let hey1=hlonumbeer<<1
console.log("left shift",hlonumbeer)
// nullish ?? 
let variable=null
let variable2=0
let variable3=" "
let variable4=undefined
console.log(variable ?? "null")
console.log(variable2 ?? "0")
console.log(variable3 ?? "empty") 
console.log(variable4 ?? "undefined")
