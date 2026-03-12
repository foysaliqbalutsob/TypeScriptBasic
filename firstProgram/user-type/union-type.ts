export {}; // এই লাইনটি দিলে লাল দাগ চলে যাবে



let userId : (string | number );
userId = "101"
userId = 101;
console.log(userId)

function displayUse(userId: number){
    console.log(userId)

}
displayUse(2202113)