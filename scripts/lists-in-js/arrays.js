console.log("Working with Arrays");
console.log("-------------------");
const people = [
  { name: "Ana", age: 25, country: "Colombia" },
  { name: "Luis", age: 30, country: "México" },
  { name: "Sara", age: 22, country: "Argentina" },
  { name: "Tom", age: 28, country: "Estados Unidos" },
  { name: "Mari", age: 19, country: "España" }
];

const people2 = [
  { name: "Carlos", age: 27, country: "Perú" },
  { name: "Julia", age: 31, country: "Chile" },
  { name: "Marco", age: 24, country: "Brasil" },
  { name: "Elena", age: 29, country: "Uruguay" },
  { name: "David", age: 21, country: "Ecuador" }
];

// push()	Adds new elements to the end of an array, and returns the new length


// .at() return the value of a indexed value
// is the same []
console.log(people.at(3)); // retruns Tom...
console.log(people[3]); // returns Tom...

// concat()	Joins arrays and returns an array with the joined arrays
const concatedArray = people.concat(people2, people);
console.log(concatedArray);

// filter

// find()       --> return the first found value
// findIndex()  --> returns the index of the first found value
// findLast()
// findLastIndex()

const foundValue = people.find( x => x.name === "Tom");
const foundIndex = people.findIndex( x => x.name === "Tom");
console.log(foundValue);
console.log(foundIndex);


//
let nums = [2,7,11,15];
let target = 9;

const map = new Map();
let result = [];

for (let i = 0; i < nums.length; i++) {
    let diff = target - nums[i]; 
    console.log(diff);
    
    if (!map.has(diff)) {
        map.set(nums[i], i);
        console.log(map);
    }
    else {
        result.push(map.get(diff));
        result.push(i);
        break;
    }

}

console.log(result);

// 

let l1 = [2,4,3]; 
let l2 = [5,6,4];

l1 = [...l1.toReversed()];

console.log(parseInt(l1.toString().replaceAll(',' , '')));

