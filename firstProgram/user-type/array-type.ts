export {}; 

let userNames :string[];
let userId : number[];
let isStudents :Array<boolean>;
userNames = ["hfoysal", "Iqbal","autsob"];
console.log(userNames);
userId = [2202113,2202114,2202115];
isStudents =[true,false,true]

console.log(`${userNames[0]} is a  student(${isStudents[0]}).His id is ${userId[0]}`); 

userNames.sort();
console.log(userNames)
