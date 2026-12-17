//destructuring in arrays
const names=["sri","bavani","sirisha",]
const [a,b,c]=names
console.log(a)
console.log(b)
console.log(c)

//swapping values
let d =1,
  f =2 ,
  g=3,
  j=7;
[d,f,g,j]=[f,g,d,j]
console.log(d)
console.log(f)
console.log(g)

//defult values
let numbers=[1,2,3,4,5]
//let [w,e,r,t,y,o]=numbers
let [w,e,r,t,y,o=7]=numbers
console.log(w)
console.log(o)

//skipping values
let num=[8,9,10]
let  [q, ,x]=num
let newArray = [q,x]
console.log(newArray)
console.log(q)
console.log(x)

// ...
let nurmerials=[55,66,77,88,99,12,34,56]
let [kk, ...pp]=nurmerials
console.log(kk)
console.log(pp)

// object destructuring 
let student ={
    name:"sri",
    age:277,
    branch:"ai&ds"
};
let {name,age,branch}=student
console.log(name)
console.log(age)

// spread operators copying , merging, adding
let wholenumbers =[1,2,3,4]
let copynumbers=[...wholenumbers]
console.log(copynumbers)

//merging
let series=[1,2]
let serial=[3,5]
let merging=[...series, ...serial]
console.log(merging)

// adding numbers
let seriesnumb=[20,30]
let adding=[...seriesnumb,40,50]
console.log(adding)

//adding
function addes(a,b){
    return a+b
}
const addings= [20,30]
console.log(addes(...addings))

// spread in string
const word="srilakshmi"
const spread=[...word]
console.log(spread)

// spread operator with objects
let friend={name:"sri",age:277}
const update={...friend, place:"vijayawada"}
console.log("update",update)

//merge
let l={n:"e",r:"t"}
let yt={age:24,address:"vijayawada"}
const merge={...l,...yt}
console.log(merge)

// clone without chnaging the orginal object and add new
let clone={name:"lakshmi",age:90}
let updated={...clone,address:"hyb"}
console.log(updated)

//rest parameters
function values(...numberss){
    console.log(numberss)
}
values(22,33,44,55,11,33,22)

let orage=["alll","dddd","ssses"]
let [ae,bd,cc]=orage
console.log(ae)
console.log(bd)

let honey={
    namee:"fourth",
    book:"phy"
};
const { namee ,book}=honey
console.log(namee)

let ai=[1,2,3]
let qw=[67,99,21]
const mergess=[...ai,...qw]
console.log(mergess)

let clones={
    ages:222,
    falvor:"rrrr"
}
const updatess={...clones, colours:"pink"}
console.log(updatess)

function mentors1234(...favours){
    console.log(favours)
}
mentors1234(1,2,3,45,5,5)