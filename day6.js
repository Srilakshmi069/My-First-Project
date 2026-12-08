// nested loop
for (let i=1;i<=3;i++){
    for(let j=1;j<=4;j++){
        console.log(`i=${i}, j=${j}`)
    }
}
// ````` back ticks
let age =20
console.log(`your age is ${age}`) //$ is a black space , age variable fill the value or text by using $
// nested condition
let studentAge=19
let hasId=true
if(studentAge >= 18){
    console.log('eligible for college')
    if(hasId){
        console.log('eligible to have a id')
    }else{
        console.log('id is missing')
    }
} else {
    console.log("too young")
}

// last digit using modulus % , removing the last digit using division(/)
let n =567
let lastDigit=n%10
console.log(lastDigit)

let m =35
let lastDigits=n%5
console.log(lastDigits)

// remove last digit 
let k = 567
let remove =Math.floor(k/10)// math.floor igore the decimal part , we want only integer part
console.log(remove)
//break : stop the loop continue : current iteration ni skip chesi next iteration ki velthundhi
for(let l = 0; l<10; l++) {
    if(l==5){
        break
    }
    console.log(l)
}

for(h=0;h<10;h++){
    if(h==4){
        continue
    }
    console.log("hi",h)
}