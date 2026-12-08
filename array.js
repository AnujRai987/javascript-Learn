const arr = [2,3,4,'hello']

console.log(arr[3])
console.log(typeof(arr))

const myarr = new Array(2,4,5,"not New",true,2)

// console.log(myarr.push(-2))  // return the new length of the array
// console.log(myarr)
// console.log(myarr.push(8))
// console.log(myarr)
// console.log(myarr.pop())
// console.log(myarr)

// myarr.unshift("Anuj")
// console.log(myarr)
// myarr.shift()
// console.log(myarr)
// myarr.shift()
// console.log(myarr)

const myar = new Array(1,2,3,0,4)

console.log(myar.join('-'))

// console.log(myar.slice(1,3))
// console.log("A ", myar)
// console.log(myar.splice(1,3))
// console.log("B " ,myar)

console.table([myar.includes(3),
    myar.find((n)=> n<1),
    myar.indexOf(2),
    myar.lastIndexOf(1)
    
])