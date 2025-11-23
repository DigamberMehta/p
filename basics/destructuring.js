// ----------------------------------------
// 🟦 ARRAY DESTRUCTURING
// ----------------------------------------

const colors = ["red", "green", "blue", "yellow", "purple", "orange", "pink", "brown"];

// Basic Array Destructuring
const [first, second] = colors;
console.log(first, second); // red green

// Skipping elements (directly accessing 3rd element)
const [,, c3] = colors;
console.log(c3); // blue



// ----------------------------------------
// 🟦 OBJECT DESTRUCTURING
// ----------------------------------------

const user = {
    name: "digamber",
    age: 25,
    city: "New York",
    profession: "developer",
    address: {
        street: "123 Main St",
        zip: "10001"
    }
};

// Basic Object Destructuring with Renaming
const { name: username, age } = user;
console.log(username, age); // digamber 25

// Extracting Nested Object
var { address } = user;
console.log(address); // {street: "123 Main St", zip: "10001"}

// Nested Destructuring (Direct Access to street)
var { address: { street } } = user;
console.log(street); // 123 Main St



// ----------------------------------------
// 🟦 DESTRUCTURING IN FUNCTION PARAMETERS
// ----------------------------------------

function users({ name, age }) {
    console.log(name, age);
}

users(user); // digamber 25
