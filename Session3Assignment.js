 const obj=[
              {
                  firstName: 'alina',
                  id: 1,
                  age: 24,
                  salary: 10000
              }, {
                  firstName: 'harry',
                  id: 2,
                  age: 12,
                 salary: 20000
              }, {
                  firstName: 'alina',
                  id: 3,
                  age: 20,
                  salary: 40000
              }
            ]

//1. Check if all the property values(firstName) in an array of object is same or not
const name = obj[0].firstName;
console.log("name in first obj is:", name);
const val = obj.every((item)=>{
    item.firstName === name;
});
console.log("whether firstname in each obj is same or not?", val);

//2. Get all the person name based on age greater than and equal to 18, eligible to vote
const filteredArray = obj.filter((ele)=>{
    if(ele.age > 18)
        return ele.firstName;
});
console.log("all person name greater than 18:", filteredArray);

//3.Filter data based on a id(property) in an array of objects: pick any random id value (2)

const randomValue = obj[Math.floor(Math.random() * obj.length)].id;
console.log("pick any random value id:", randomValue);

//4. Get the value of the first element in an array that has value greater than 20 [10, 100, 20, 30, 40]
const arr = [10, 100, 20, 30, 40];
const greaterThan20 = arr.find((ele) => ele > 20);
console.log("first ele in array is:", greaterThan20);

//5.Get the value of the first element in an array that has value less than 20 [10, 100, 20, 30, 40]
const lessThan20 = arr.find((ele)=>ele<20);
console.log("first ele in array less than 20:", lessThan20);

//6.Round off all the decimal numbers in an array and sum all the values [9.8, 9.7, 4.5, 3.4] (Math object)
const array = [9.8, 9.7, 4.5, 3.4];
const roundedVal= array.map((ele)=>Math.ceil(ele)).
    reduce((acc, ele)=>{
        return acc+ele;
    }, 0);
console.log("rounded val is:", roundedVal);

//7.Sum all the elements of an array [90, 89, 56, 45]
const sumAllEle = [90, 89, 56, 45];
const res = sumAllEle.reduce((acc, ele)=>{
    return ele+acc;
},0);
console.log("sum of all ele is:", res);

//8.Check element is odd or even in an array [90, 89, 56, 45]
const evenOrOdd=[90, 89, 56, 45];
const checkRes=evenOrOdd.map((ele)=>({
    num: ele,
    type: ele%2==0?"Even":"odd"
}));
console.log("whether ele is even of odd:", checkRes);

//9. Sum of all the salaries and display final sum value 
const sumOfAllSalaries = obj.reduce((acc,ele)=>{
    return ele.salary+acc;
},0)
console.log("sum of all salaries is:", sumOfAllSalaries);

//10. Concatenation of all array elemets ['pink', 'blue', 'green', 'red']: 'pinkbluegreenred'
const concatArr =  ['pink', 'blue', 'green', 'red'];
let resArr = concatArr.toString;
let final="";
for(let i=0;i<concatArr.length;i++){
    final = final+concatArr[i];
}
console.log("concatenation of all array is:", final);

//11.Symmetric difference & Intersection of 2 arrays
            
let arr1 = [
              {
                  firstName: 'alina',
                  id: 1,
                  age: 42
              }, {
                  firstName: 'harry',
                  id: 2,
                  age: 2
              }
]
            
let arr2=  [
              {
                  firstName: 'alina',
                  id: 2,
                  age: 20
              }, {
                  firstName: 'harry',
                  id: 3,
                  age: 24
              }
]

output = [{
                  firstName: 'alina',
                  id: 1,
                  age: 42
              },{
                  firstName: 'harry',
                  id: 3,
                  age: 24
}]
          
output = {
                  firstName: 'harry',
                  id: 2,
                  age: 2
              },
              {
                  firstName: 'alina',
                  id: 2,
                  age: 20
}


const symDiff = [
  ...arr1.filter(a1 => !arr2.some(a2 => a2.id === a1.id)),
  ...arr2.filter(a2 => !arr1.some(a1 => a1.id === a2.id))
];

console.log("sym difference of array:",symDiff);

const intersection = [
  ...arr1.filter(a1 => arr2.some(a2 => a2.id === a1.id)),
  ...arr2.filter(a2 => arr1.some(a1 => a1.id === a2.id))
];

console.log("intersection of array:",intersection);

//11.Flatten an array: [['E'], ['F]] : ['E', 'F']
const nestedArr = [['E'], ['F']];

const flatArr = nestedArr.flat();

console.log(flatArr);

//12. Convert this ['E', 'F'], [['F'], ['G']] to ['E', 'G', 'F']
const array1 = ['E', 'F'];
const array2 = [['F'], ['G']];

const flatArr2 = arr2.flat();
const combined = [...arr1, ...flatArr2];

const result = [...new Set(combined)];

console.log(result);

//13. Get all the tables where first element of str matching with storageVal of arr
const str = ['u', 'ec'];
const arrrray = [
  { storageVal: 'u', table: ['E', 'F'] },
  { storageVal: 'data', table: ['E', 'F'] },
  { storageVal: 'ec', table: ['E'] }
];

const matchedTables = arrrray
  .filter(obj => str.includes(obj.storageVal))  
  .map(obj => obj.table);

console.log(matchedTables);
