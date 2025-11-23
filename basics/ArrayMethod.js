// Methods (concat(), every(), filter(), find(), forEach(), Array.from(), index(), map(), reduce(), reverse
// ()),

let a = [1, 2];
let b = [3, 4];

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];


// concat

const concat = a.concat(b);
console.log(concat);

// every

const every = nums.every(num => {
    return num < 10;
})
console.log(every);

// filter

const filter = nums.filter(num => num < 7);
console.log(filter);

//find (return first element that matches the condition)
const find = nums.find(num => num > 6)
console.log(find)


//forEach

const forEach = nums.forEach(num => console.log(num));
