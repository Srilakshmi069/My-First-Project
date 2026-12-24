// class student{
//     constructor(name,age){
//         this.name=name
//         this.age=age
//     }
// }
// let s1=new student("sri",200)
// let s2=new student("bhavani",567)
// console.log(s1.name,s1.age)
// console.log(s2.age,s2.name)

// //Learn to define methods inside classes and access and execute them through objects.
// class car{
//     constructor(name,color){
//         this.name=name
//         this.color=color
//     }
//     method(){
//         console.log("car is starting",this.name)//access the object
//         console.log("car color",this.color)
//     }
// }
// let branch=new car("www","black")
// branch.method()
// //Create a Student class with properties like name, age, and marks. Create multiple objects and define a method to display each student's details.
// class student2{
//     constructor(name,age,marks){
//         this.name=name
//         this.age=age
//         this.marks=marks
//     }
//     display(){
//         console.log("student name",this.name)
//         console.log("student age",this.age)
//         console.log("student marks",this.marks)
//     }
// }
// let details=new student2("sri",45,899)
// let d2=new student2("lakshmi",44,888)
// let d3=new student2("bhavani",99,8677)
// details.display()
// d2.display()
// d3.display()
//Write a program to create a Promise that resolves after 3 seconds.
// let prom=new Promise(function(resolve,reject){
//     let success=false
//     if(success){
//         resolve("operation success")
//     }
//     else{
//         reject("failed")
//     }
// })
// prom
// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })

// let prom2=new Promise(function(resolve,reject){
//     setTimeout(()=>{
//         console.log("operation success")
//     },2000)
// })
// prom2
// .then(function(success){
//    // resolve(success)
//    console.log(success)
// })
// .catch(function(failed){
//    // reject(failed)
//    console.log(failed)
// })
// //Create a Promise that resolves when a task is completed and rejects when a task fails.
// let pro=new Promise(function(resolve,reject){
//     let a = true
//     if(a){
//         console.log("sucess")
//     }
//     else {
//         console.log("fail")
//     }
// })
// pro
// .then(function(success){
//     console.log(success)
// })
// .catch(function(fail){
//     console.log(fail)
// })
// //Understand how to consume Promises using .then().
// let hey=new Promise(function(resolve,reject){
//     resolve("task completed")
// })
// hey.then(function(result){
//     console.log(result)
// })

// let hlo = new Promise(function(resolve,reject){
//     let a = 20
//     let b =30
//     sum = a+b
//     resolve(sum)
// })
// hlo
// .then(function(answer){
//     console.log("total:",answer)
// })

// //Create a Promise and handle its rejection using .catch()
// let cat=new Promise(function(resolve,reject){
//     reject("task failed")
// })
// cat
// .catch(function(ans){
//     console.log(ans)
// })
// //Understand how to execute cleanup operations using .finally().
// //Write a program to demonstrate the execution of .finally() after a Promise is settled.
// let forest = new Promise(function(resolve,reject){
//     resolve(true)
// })
// forest
// .then(function(resolve){
//     console.log(resolve)
// })
// .catch(function(fail){
//     console.log(fail)
// })
// .finally(function(){
//     console.log("task final")
// })
//Learn how to perform multiple asynchronous operations using Promise chaining.
//Understand how to return values from one .then() handler to another.
// let college=new Promise(function(resolve,reject){
//     resolve("task 1 complete")
// })
// college
// .then(function(result){
//     console.log(result)
//     return "task 2 complete"
// })
// .then(function(result){
//     console.log(result)
//     return "task 3 complete"
// })
// .then(function(result){
//     console.log(result)
// })

// let ind =new Promise(function(resolve,reject){
//     resolve(10)
// })
// ind
// .then(function(hlo){
//     console.log(hlo)
//     return hlo +20
// })
// .then(function(hlo){
//     console.log(hlo)
//     return hlo +30
// })
// .then(function(hlo){
//     console.log(hlo)
// })
//callback
// function task(callback){
//     console.log("task started")
//     callback()
// }
//     function message(){
//         console.log("task completed")
//     }

// task(message)

// function a(){
//     console.log("1.")
//     function hlo(){
//         console.log("2.")
//     } hlo()
// }
// a()
// //Understand the difference between callbacks and Promise
// function x(callback){
//     setTimeout(()=>{
//         console.log("1.task starting")
//         callback()
//     },2000)
// }
// function y(){
//     console.log("2....")
// }
// x(y)



// let juice = new Promise(function(resolve,reject){
//      setTimeout(()=>{
//         console.log("1......")
//      },1000)
// })
// juice
// .then(function(resul){
//     console.log(resul)
// })
// .catch(function(resulw){
//     console.log(resulw)
// })
// avoid callback hell
// function login(){
//     return Promise.resolve("login completed")
// }
// function data(){
//    // return Promise.resolve("data ")
//    return new Promise((resolve)=>{
//    setTimeout(()=>{
//     resolve("data")

//    },2000)
//    })
// }
// function hey(){
//     return Promise.resolve("hey")
    
// }
// login()
// .then (function (result){
//     console.log(result)
//     return data()
// })
// .then(function(result){
//     console.log(result)
//     return hey()
// })
// .then(function(result){
//     console.log(result)
// })

// let proo=Promise.resolve("1")
// proo
// .then(function(result){
//     console.log(result)
// })
//promise all
// let p1=Promise.resolve("promis")
// //let p2=Promise.resolve("dataaa")
// let p2 = new Promise(function(resolve){
//     setTimeout(()=>{
//         resolve("data")
//     },2000)
// })
// let p3=Promise.resolve("hhh")

// Promise.all([p1,p2,p3])
// .then(function(results){
//     console.log(results)
// })

// .catch(function(results){
//     console.log(results)
// })

// let p4=Promise.resolve("login success")
// let p5=Promise.reject("failed")
// let p6=Promise.resolve("dashboard")
// Promise.allSettled([p4,p5,p6])
// .then(function(result){
//     console.log(result)
// })

// let p7=new Promise(function(resolve){
//     setTimeout(()=>{
//         resolve("hey")
//     },2000)
// })
// let p8=new Promise(function(resolve){
//     setTimeout(()=>{
//         resolve("hlo")
//     },1000)
// })
// let p9=new Promise(function(resolve){
//     setTimeout(()=>{
//         resolve("g")
//     },4000)
// })
// Promise.race([p7,p8,p9])
// .then(function(rew){
//     console.log(rew)
// })
// error handling in js
console.log("hlo")
try{
    let x=y+9
    console.log(x)

}
catch{
    console.log("hey")
}
//console.log("h")
try{
    let a=4
    let b=8
    sum=a+b
    console.log(sum)
}
catch{
    console.log("j")
}
try{
    let a=18
    if(a>17){
        console.log("eligible")
    }
}
catch{
    console.log("not eligible")
}
finally{
    console.log("3")
}
//throw
try{
    a=20
    if(a>15){
        console.log("true")
    }
    throw("jiii")
}
catch{
    console.log("error")
}
//async
async function water(){
    try{
    let a=await Promise.resolve("water is poured")
     console.log(a)
        console.log("wait")
    }
    catch{
        console.log("error")
    }
}
water()

async function w(){
    try{
        let h=await Promise.reject("o")
        console.log(h)
    }
    catch{
        console.log("u")
    }
}
w()
async function y(){
    try{
    let s=await Promise.reject("success")
    console.log("i")
}
catch{
    console.log("e")
}
}
y()


function orderFood(){
    return new Promise(function(resolve,reject){
        let order="delivered"
        if(order){
            console.log("food delivered")
        }
        else{
            console.log("not eached")
        }
    })
}
async function food(){
    try{
        let a=await orderFood()
        console.log(result)
        }
        catch{
            console.log(error);
            
    }
}
orderFood()