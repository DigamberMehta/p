function sum(...numbers) {
  console.log(numbers);
}

sum(10, 20, 30, 40);

// rest destructuring in array
const colors = ["red", "green", "blue", "yellow", "purple", "orange"];

const [first, second, ...restColors] = colors;
console.log(first); // red
console.log(second); // green
console.log(restColors); // ["blue", "yellow", "purple", "orange"]

// rest destructuring in object

const user = {
  name: "digamber",
  age: 25,
  city: "New York",
  profession: "developer"
};

const { name, ...restInfo } = user;
console.log(name); // digamber
console.log(restInfo); // {age: 25, city: "New York", profession: "developer"}

// rest destructuring in function parameters

function displayUserInfo({ name, ...otherInfo }) {
  console.log(name); // digamber
  console.log(otherInfo); // {age: 25, city: "New York", profession: "developer"}
}

displayUserInfo(user);