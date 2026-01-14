// let marks = [34, 23, 24, 93, 73, 25];
// console.log(marks);



// For a given array with marks of students -> [85, 97, 44, 37, 76, 60]
// Find the average marks of the entire class.



// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
//  for ( let val of marks)
//     {
//         sum +=val;
//     }
//     let avg = sum / marks.length;
//     console.log(` avg marks of the class = ${avg}`);



//  For a given array with prices of 5 items -> [250, 645, 300, 900, 50] All items have an offer of 10% OFF on them. Change the array to store final price after
// applying offer.


// let items = [250, 645, 300, 900, 50];
// let i = 0;

// for (let val of items)
// {
//     console.log (`value at index ${i} = ${val}`);
//     let offer = val /10;
//     items[i] = items[i] - offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }


// or

// let items = [250, 645, 300, 900, 50];

// for (let i = 0; i < items.length; i++)
// {
//     let offer = items[i] / 10;
//     items[i] = items[i] - offer;
// }
// console.log(items);





// arrays methods
// push

// let foodItems = ['pizza', 'burger', 'fingerChips', 'donuts', 'springRoll'];

// foodItems.push("panner")
// console.log(foodItems);


// pop

// let foodItems = ["potato" , "apple" , "litchi" , "tomato"];

// console.log(foodItems);
// let deletedItem = foodItems.pop();
// console.log(foodItems);
// console.log("deleted" , deletedItem);


// toString


// let foodItems = ["potato" , "apple" , "litchi" , "tomato"];
// let marks = [97, 69,44];
// console.log(foodItems);
// console.log(foodItems.toString());
// console.log(foodItems);


// splice

let arr = [1, 2, 3, 4, 5, 6, 7];
// arr.splice(2 , 2, 101, 102);


// // add element
// arr.splice(2, 0, 101);

// delete ele
// arr.splice(3, 1);


// replace ele
arr.splice(3, 1, 101);