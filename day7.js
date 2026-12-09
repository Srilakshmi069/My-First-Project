// //function is a block of code , write once use many times, it will organize the code easiy , we find error easily, instead of checking every line
function hiHello(){
    console.log("hello")
}
hiHello()

function add(a,b){
    console.log(a+b)
}
add(5,10)

function sub(c,d){
    return(c-d)
} 
console.log(sub(5,6))

function multiTwo(n,m){ // function declaration
    console.log(n*m)// function body , parameters
}
multiTwo(4,8)

//function expression
const addTwos = function(r,s){
    console.log(r+s)
}
addTwos(5,6)

// arrow function
var subTwos = (s,f)=>{
    console.log(s-f)
}
subTwos(4,5)

// deafault value
function friend(name="lakshmi"){// friend = function name, name=parameter empty box , lakshmi=default value
    console.log("hello"+name)
}
friend()// no value given to function so its call s lakshmi
//friend("sri")// given value 

function dear(rear="sri"){
    console.log("hi"+rear)
}
dear("sirisha")

// pass multi arguments
function bagItems(...things){
    console.log(things)
}
bagItems(1,2,3,4)


function bags(...items){//function name lo parameters lo chala values asssign cheyachu
    console.log(items)
}
bags(1,2,3,45,6,7,8,8,9)

// return
function add2(a,b){
    return(a+b)
}
console.log(add2(5,6))
// outer and inner loop
for(let row=1;row<=3;row++){
    for(let col=1;col<=3;col++){
        console.log("*")
    }
}

for(r=1;r<=3;r++){
    for(c=1;c<=4;c++){
        console.log("hi", "**")
    }
}

// simple star pattern
for(let i=1;i<=4;i++){
    let line =""//creates empty string to store for that row, its like a bowl so every empty bowl it stores stars , after filling one row , next line have empyt bowl again so, if we dont use it stars will mix together become one 1 long line
    for(let j=1;j<=4;j++){
        line +="*"//add star for each line
    }
    console.log(line)
}

//stars +spaces centre
for(let k=1;k<=5;k++){
    let line=" "
    for(let s=1;s<=5-k;s++){
     line+=" "
 }
    for(let l=1;l<=k;l++){
        line+=" *"
    }
    console.log(line)
}

// left 
for(let y=1;y<=5;y++){
    let line2="   "
    for(let z=1;z<=y;z++){
        line2+=" * "
    }
    console.log(line2)
}
//right
for (let ww=1;ww<=6;ww++){
    let line=""
   for(let gg=1;gg<=6-ww;gg++){
    line +="  "
   }
    for(let o=1;o<=ww;o++){
        line+=" *"
    }
    console.log(line)
}
