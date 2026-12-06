/* Primitive data types*/

let name = "Anuj Kumar" // return typeof string 

let marks = 23 //return typeof number 

let bigNumber = 24323423423423423n

let isLoggedIn = true  //return typeof boolean

let phoneNumber = null; // return typeof object 

let score ;  // return typeof undefined 

let id = Symbol("123") // return typeof Symbol

let anotherId = Symbol("123")

//console.log(id === anotherId)

//console.table([typeof name , typeof marks ,typeof bigNumber, typeof isLoggedIn , typeof phoneNumber, typeof score, typeof id ])


/* Non Primitive DataType */

let arr = ["Anuj" , 2 , true ]

let myObj = {
    name : "Anuj",
    age : 20
}

const myFunc = function(){
    console.log("Hello world!")
}


console.table([typeof arr, typeof myObj, typeof myFunc])