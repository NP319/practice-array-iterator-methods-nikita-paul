//Task 1: Using `forEach()`
let cities = ["Paris", "Tokyo", "Rome", "New York", "Sydney"];
cities.forEach(city => console.log(city.toUpperCase()));
// Output:
// PARIS
// TOKYO
// ROME
// NEW YORK
// SYDNEY


//Task 2: Transforming with `map()`
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);
// Output: [1, 4, 9, 16, 25]


//Task 3: Filtering with `filter()`
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);
// Output: [85, 90, 100]




//Task 4: Finding with `find()` and `findIndex()`

let favoriteFood = ["Pizza", "Sushi", "Tacos", "Curry", "Pasta", "Ramen"];

let firstLongFood = favoriteFood.find(food => food.length > 4);
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log(firstLongFood);      
// Output: Pizza
console.log(firstLongFoodIndex); 
// Output: 0
