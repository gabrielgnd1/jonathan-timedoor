// for (i=0; i <10 ; i++){
//     console.log("hello")
// }

// for (i=0; i<20; i++){
//     console.log("My name's Adi")
// }

// for (i=1; i<21; i++){
//     console.log(i)
// }

// for (i=5; i<101; i+=5){
//     console.log(i)
// }


var hours = [2,2,3,3,1,4,5]
var hasExceedLimit = 0
var hasntExceedLimit = 0
for (i=0; i < hours.length; i++){
    if (hours[i] > 2){
        hasExceedLimit++
    }else{
        hasntExceedLimit++
    }
}

console.log(hasExceedLimit)
console.log(hasntExceedLimit)