
const obj1 ={1: "a",2: "b"}
const obj2 ={3: "c",4: "d"}

const obj3 = Object.assign({},obj1,obj2)
// console.log(obj3)
// console.log({...obj1,...obj2})

// console.log(Object.keys(obj3))
// console.log(Object.values(obj3))

// console.log(Object.entries(obj3))
// console.log(obj3.hasOwnProperty("1"))

const course = {
    courseName : "js in hindi",
    price : "999",
    courseInstructor : "Hitesh Choudhary"
}

const {courseInstructor : Instructor} = course
console.log(Instructor)

const navbar = ({company}) =>{

}
console.log(navbar(company = "anujprod"))