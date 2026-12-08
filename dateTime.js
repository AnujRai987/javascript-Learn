let date = new Date();

console.log(date.toLocaleString("en-IN",{
    weekday : 'long',
    year : 'numeric',
    month  : 'long',
    day : '2-digit',
    hour  : '2-digit',
    minute : '2-digit',
    second : '2-digit'


}))
console.log(date.getFullYear())

let anotherDate = Date.now();

console.log(anotherDate)



