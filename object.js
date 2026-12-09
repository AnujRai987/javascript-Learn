const obj = new Object();

obj.name = "Anuj"
obj.email = "someone@gmail.com"
// console.log(obj.hasOwnProperty('name'))
// console.log(obj)

const userSymb = Symbol("key1")

const userInfo = {
    name : "Anuj",
    email : "user@gmail.com",
    mob : 8383838383,
    isLoggedIn : true ,
    lastLoginDays : ["Monday","Tuesday"],
    [userSymb] : "keyValue1",
    greeting : function(){
        console.log("hello User!!!")
    }

}
// console.log(userInfo.lastLoginDays)
// console.log(userInfo["email"])

// console.log(typeof(userSymb))
// console.log(userInfo)

// Object.freeze(userInfo);
userInfo.email = "anuj@gmail.com"
console.log(userInfo.greeting())


userInfo.greetingtwo = function(){
    console.log(`Hello ${this.name} !!!!`)
}
console.log(userInfo.greetingtwo())