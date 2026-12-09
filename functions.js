function calculateCartPrice(var1, var2, ...num){
    return num
}

// console.log(calculateCartPrice(1,2,40,50))


const user ={
    username: "Anuj",
    price : 230,
    welcomeMsg: function(){
        console.log(this)
        console.log(`Welcome back ${this.username}`)
    }
}
function handleObj(anyObj){
    return `${anyObj.username} has paid ${anyObj.price}`
}

// console.log(handleObj(user))
function one(){
    console.log(this)
}
// one()
// user.welcomeMsg()
// console.log(this)


//implicit arrow function 
const impfunc = (num1,num2) => (user)

// console.log(impfunc(3,4))

//explicit arrow function

const explfunc = (num1, num2) =>{
    return num1+num2
}

// console.log(explfunc(2,3))


//Imediately invoked function expression (IIFE)
//Named IIFE
(function chai(){
    console.log(`DB CONNECTED`)
})();

//unNamed IIFE
((name)=>(console.log(`DB CONNECTED TWO ${name}`)))("mongoose");
