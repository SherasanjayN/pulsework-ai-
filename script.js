/*var v1=12
let l1="hello"
//console.log(l1)
l1=12
//console.log(l1)

function sum(a,b){
    return a+b
}
console.log(sum(10,20))

let sum=(a,b)=>console.log(a+b)
sum(10,20)

let sum=function(a,b){
    console.log(a+b)
}
sum(10,20)

let a=["Arjun","Ravi","Priya"]
console.log(a)

console.log("start")
setTimeout(()=>{
    console.log("delayed time")
},20000)
console.log("waiting")
console.log("end")

const mypromise=new Promise((resolve,reject)=>{
    let orderPlaced=true
    if(orderPlaced){
        resolve("order successful")
    }
    else{
        reject("order rejected")
    }
})
mypromise.then((result)=>{
    console.log(result)
})
.catch((result)=>{
    console.log(result)
})
.finally(()=>{
    console.log("no orders")
})

async function getDatas(){
    return "helloworld";
}
console.log(getDatas())

getDatas().then((res)=>{
    console.log(res)
})

function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
        },2000)
    })
}
getDatas()
getDatas().then((res)=>{
    console.log(res)
})

function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
            resolve()
        },20000)
    })
}
async function display(){
    console.log("start")
    await getDatas()
    console.log("end")
}
display()*/
