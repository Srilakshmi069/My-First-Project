// loop + iteration
for (let i = 2; i <= 5; i++) {
    console.log("Iteration number:", i)
}
// i = 1 where loop starts, i <=3 condition , i++ increment operator
var i = 10
var i = 20
var i =30
console.log(i)
let a = 20
a = 70
console.log(a)
const b =30
console.log(b)
// while loop
let j = 1
while (j <= 5) {
    console.log("lakshmi", j)
    j++
}
let k =1
while (k <= 8) {
    console.log("vijayawada", k)
    k++
}
// do while loop  runs the code first, then checks the condition ,,so it runs at least once even condition is false
let l=1 // initialiation
do { // loop
    console.log("sri", l) // 1st print value
    l++ //  increment
} while (l<=5)
 // condition 

 // entry controlled  :  the loop checks the condition 1st before running a code 
 // condition is false , loop never runs
 // while, for 
for (c=1; c<=5; c++)
    console.log(c)

let d = 2
while(d<=5){
    console.log(d)
    d++
}


 // exit controlled loops : the loop runs the body first then checks the condition like do while

s = 2
do {
    console.log(s)
    s++
}while(s>=6)

// Break statement: is used to stop the loop immediately ,
for (f=1; f<=20; f++){
    if(f>15){
        break;
    }
    console.log("hi",f)
}



for (m=1; m<=20; m++){
    if(m>15){
        console.log(m)
    }
}
//continue statement

for (let w = 2; w <=7; w++){
    if(w==4){
        continue;
    }
    console.log("continue",w)
}

for(q=10; q>=4; q--){
    if(q==3){
        break;
    }console.log("js",q)
}

//increment
for(r=10; r>=1; r--){
    console.log(r);
}

// initinte loop
//while(true){
  //  console.log("run1")
//}
//count=1
//while(true){
  //  console.log("run",count)
 //   count++
//} 
//for(g=2;g>=0;r++){
 //   console.log("hello")
//}
for(o=1;o<=100;o++){
    console.log(o)
}
//for(p=1;p<=100;p--){
 //   console.log(p)
//}
//for(let p = 100;p>=1;p++){
 //   console.log("count",p)
//}
//let p=100
//while(p>=1){
 //   console.log(p)
 //   p--
//}
let z=10
while(z>=1){
    console.log(z)
    z--
}
//print all even numbers 
function printEvent(j){ // function , fuction name
    for(p=2; p<=j; p+=2){// for loop
        console.log("even number",p)//print
    }
}
printEvent(10) // call the function


//odd nummber
function printOdd(n){
    for(t=1;t<=n;t+=2){
        console.log("odd number",t)
    }
}
printOdd(15)

// reverse 
function printReverse(u){
    for(t=u;t>=2;t--){
        if(t%2==0){
            console.log("reverse",t)
        }
    }
}
printReverse(10)

// sum of natural numbers
 function sumNatural(n){
     sum = (n *(n+1))/2 // 10(10+1)/2   10(11)/2    110/2 =55
    console.log("sum=",sum)
 }
 sumNatural(10)

 // multiplication table of given number
 function printTable(v){
    for(m=1;m<=10;m++){
        console.log(v+"x"+m+"="+(v*m)) // m + "x"  + i +  "="  + (m*i)
    }
 }
 printTable(5)

// 6 
 let n=6
 for(let p=1;p<=10;p++){
    console.log(n+"x"+p+"="+(n*p))
    //    1st number , text , loop number, text , 6*1
 }

 // loops
 for(x=1;x<=10;x++){
    console.log("loop",x)
 }

 let y = 1
 while(y<=10){
    console.log("while",y)
  //  y++
 }

 let ks = 1
 do{
    console.log("do while",ks)
    ks++
 }while(ks<=10)