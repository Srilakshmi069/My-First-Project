let name11 = null
console.log(name11 ?? "guest")// fallback value

for (let i=1;i<=5;i++){
    console.log(i)
}

const user1 ={
    profile :{
        name1 : "ales"
    }
}
console.log(user1.profile?.name1)
console.log(user1.address?.city)

let series=[2,4,5,7,8]
let num=series.map(n => n* n)
console.log(num)


// //filters 
let naturalnumber=[1,2,3,4,5,6,7,8,9,10,1,22,45,67,24,23,89,100]
let even=naturalnumber.filter(n => n%2==0)
console.log("filter even:",even)
//even.forEach(n => console.log(n))

// const num =[20,40,60,70]
// let i=0
// while(i<num.length){
//     if(num[i]%2==0){
//         console.log(num[i])
//     }
//     i++
// }
const tree=[2,5,8,9]
const orange =tree.filter(y=>y%2==0)
console.log(orange)

const hii =[2,4,6,7]
const hlo=hii.map(k=>k*k*k)
console.log(hlo)

const user2={
    profile2:{
        name4:"sri"
    }
}
console.log(user2.profile2?.name4)
console.log(user2.place?.city)

let animals={
    name:"snake",
    color:"black",
    height:3.5
};
animals.name="elephant"
animals.age=[5.9]
console.log(animals.height)
console.log(animals["name"])
console.log(animals.age)

let employee1={
    name:"bhavani",
    department:"software",
    salary:4000
};employee1.salary=6900
//  // delete employee.department
console.log(employee1.salary)
console.log(employee1.department)
let things={
    toy:"girl toy",
    age:56,
    number:123,
    gender:"female"
};totalValue=things.age+things.number
delete things.gender
things.place="vijayawada"
console.log(things)
console.log(totalValue)
// nested ,object inside another object 
const ocean={
      type : "normal fish",
      color:"black",
      weight:"6kgs",
       animals: {
        name:"dog",
        height:5.5
      }
}
console.log(ocean.animals.name)
//this keyword we have to write in function, without using object we can call value
let company={
    greetings:"welcome",
    show(){
        console.log("company is:",this.greetings)
    }
}
company.show()

// print keys values using capital O , object.key(),object.values(),object.entries()
let fruits={
    name:"apple",
    price:250
}
console.log(Object.keys(fruits))
console.log(Object.values(fruits))
console.log(Object.entries(fruits))
// Create an employee object and check whether the salary property exists using the in operator.
//in operator used for value is exits or not , if exits true , if not false
const employee={
     name:"orange",
     salary:5000
}
console.log("salary" in employee)
console.log("age" in employee)
// //Create an array and an object, then use the instanceof operator to check their types.
let flowers =[1,2,3,4,5]
let plants ={name:"banana",age:20000}
console.log(flowers instanceof Array )
console.log(plants instanceof Object)
// //Create a student object and remove the marks property using the delete operator.
const students={
    name:"kk",
    marks:95
};delete students.marks
console.log(students)
//Write a program to count the total number of properties in an object.
const student={
    name:"rose",
    age:12,
    department:"cse"
}
console.log(Object.keys(student).length)

//Create two objects and merge them using the spread operator.

const student1={name:"lilly",age:34}
const student2={name:"rossy",age:66,height:55}
const student3={name:"rrr",weight:44}
console.log({... student1 ,... student2 ,...student3})
//Create an object and extract its properties into variables using object destructuring.
const rose={
    name:"rose",
    color:"black"
 };//delete rose.name
// rose.name="siri"
 //rose.height=77
//console.log(rose)

const {name,color}=rose
console.log(name)
console.log(color)
//Create a user object with nested address details and display the city using optional chaining and a default value using ??.
const user={
    name:"srilakshmi",
    age:199,
    city:{
        address:"vijaywada"

    }
}
const citys=user.city?.address ?? "city not found"
console.log(citys)


 
