
// spread operator in arr
const nums1 = [1,2,3,4];
const nums2 = [5,6,7,8];

const joinedArr = [...nums1, ...nums2];
console.log(joinedArr)

const arr =  [...nums1, 9, 10, 11];
console.log(arr)

// spread operator in object

const user1 = {
    name: "digamber",
    age: 25,
    profession: "developer"
}
const user2 = {
    name: "john",
    age: 30,
    city: "New York"
}

const mergedUser = {...user1, ...user2};
console.log(mergedUser)

// spread operator in function

function sum(a, b, c, d) {
    return a + b + c + d;
}

const numbers = [1, 2, 3, 4];
console.log(...numbers);
const total = sum(...numbers);
console.log(total);