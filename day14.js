
// function apple(s){
//     s()  // calling agruments 
// }
// function graphs(){
//     console.log(3+9)//sending values to agruments
// }
// apple(graphs) //inner function has outer function


// apple(()=>{
//     console.log(4-7)

// }
// )

// setInterval(() => {

//     console.log("happy new year")

// },5000);

// setTimeout(()=>{
//     console.log("helo")
// },2000)
// Understand how to pass functions as arguments to other functions.

// function start(){
//     console.log("say hlo")
// }
// function close(abc){
//     console.log("say 2nd function")
//     abc()

// }
// //console.log("hey")
// //start(close)
// close(start)
// //start(close)
// // Learn how to execute callback functions inside another function.
// function first(){
//     console.log("first")
// }
// function second(wer){
//   //  wer()// argunments to calling first ()
//     console.log("second")
//    wer()
   
// }
// second(first)
// // Understand the difference between synchronous callbacks and asynchronous callbacks.

// // synchronous
// function third(){
//     console.log("2. third")
// }
// console.log("1.sri")
// third()
// console.log("3.lakshmi")

//asynchronus

// function animals(){
//     console.log("3.hey")
// }
// console.log("1.hlo")
// setTimeout(animals,2000)
// console.log("2.bye")

// Learn how to use setInterval() to execute code repeatedly at specified intervals.

// function dew(){
//     console.log("happy new year")
// }
// setInterval(dew,2000)

//Understand execution order when synchronous and asynchronous operations are used together.

// console.log("1.")
// setTimeout(()=>{
//     console.log("asy,syn")
// },2000)
// console.log("2")

// function order(){
//     console.log("payment")
// }
// function orders(rewq){
//     rewq()
//     console.log("placed")
// }
// orders(order)

// //Create an order processing system using callbacks to complete order placement, payment, and delivery confirmation
// function placeOrder(item,callback){
//     console.log(`1.placing order for ${item}...`)
//     setTimeout(()=>{
//         console.log(`order placed for ${item}`)
//         callback()
//     },1500)
// }

// function payment(amount,callback){
//     console.log(`payment processing ${amount}`)
//     setTimeout(()=>{
//         console.log(`payment of ${amount} sucessfull`)
//         callback()
//     },1500)
// }

// function delivery(address){
//     console.log(`deliver ${address}`)
//     setTimeout(()=>{
//         console.log(`delivery order ${address}  placed successfully`)
//     },1300)
// }

// placeOrder("masala dosa", (()=>{
//     payment(1440, (()=>{
//         delivery("vijayawada")
//     }))
// }))

// //block
// console.log("hey")
// for(let i=0;i<20000;i++){}
// console.log("2.end")

// //unblock
// console.log("1.apple")
// setTimeout(()=>{
//     console.log("2.graphs")
// },2000)
// console.log("3.jooesh")
// //i function maultiple call functions
// //Write a program to demonstrate nested callbacks by retrieving user details, orders, and payment information.
// function userDetails(detail,callback){
//     console.log(`user details ${detail}`)
//     setTimeout(()=>{
//         console.log(`user details ${detail} uploaded`)
//         callback()
//     },2000)
// }

// function userOrders(order,callback){
//     console.log(`userorders ${order}`)
//     setTimeout(()=>{
//         console.log(`user orders ${order} placed `)
//         callback()
//     },2000)
// }

// function paymentInfo(info,callback){
//     console.log(`payment information ${info}`)
//     setTimeout(()=>{
//         console.log(`payment information ${info} updated`)
//         callback()
//     },2000)
// }

// userDetails("name :srilakshmi", (()=>{
//     userOrders("ice creams", (()=>{
//         paymentInfo(1112 )
//     }))
// }))

 function first(next){
    console.log("1.")
    next()
 }
 function second(next){
    console.log("2.")
    next()
 }
 function third(next){
    console.log("3.")
   next()
 }

 first(()=>{
    second(()=>{
      third(()=>{
        console.log("4r.")
      } )
    })
 })

 function r(callback){
    try{
        let x=5+1
        callback(null,x)
    }catch(err){
        callback("something broke",null)
    }
 }
 r(function (err,data){
    if(err) return console.log(err)
        console.log(data)
 })
 
 