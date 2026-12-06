const name = new String("Anuj")
const win = 23

console.log(`Hello ${name.toUpperCase()} , You have win ${win} matches.`)

const str = "Hello-world-anuj-game-zone"

console.log(str.concat(name).toUpperCase())

console.log(str.split("-"))

console.log(str.substring(0,10))

console.log(name.repeat(3)) //AnujAnujAnuj

console.log(str.slice(9,-2).replace('-','+')) //ld-anuj-game-zo
console.log(str.slice(9,-2).replaceAll('-','+').split('+')) 

console.log(str.length)

console.log(str.includes("anuj+"))

console.log(str.charAt(4))

console.log(str.indexOf("a"))