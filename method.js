// map method

// let nums = [67, 52 ,39];


// let newArr = nums.map((val) =>
// {
//     return val * 2;
// });

// console.log(newArr);
// let calSquare = (num) =>
// {
//     console.log(num*num);
// };


// filter


// let arr = [1,2,3,4,5,6,7];
// let evenArr = arr.filter((val) =>
// {
//     return val > 3;

// });
// console.log(evenArr);



// reduce method

// let arr = [1,2,3,4];
// const output = arr.reduce((res, curr) =>
// {
//     return res + curr;
// });
// console.log(output);



    //  practice set
// We are given array of marks of students. Filter our of the marks of students that scored 90+.

// Take a number n as input from user. Create an array of numbers from 1 to n.

// Use the reduce method to calculate sum of all numbers in the array.

// Use the reduce method to calculate product of all numbers in the array.



// let n = prompt ("enter a  number :");

// let arr = [];
//  for (let i = 1; i <=n; i++)
//  {
//     arr[i-1] = i;
//  }
//  console.log(arr);
 

//  let sum = arr.reduce((res, curr) =>
//  {
//     return res +curr;
//  });
//  console.log( "sum =", sum);


// let factorial = arr.reduce((res, curr) =>
//  {
//     return res * curr;
//  });
//  console.log("factorial =", factorial);





// Practice set
// Create a H2 heading element with text - “Hello JavaScript”.  Append “from Apna College students” to this text using JS.

// Create 3 divs with common class name - “box” . Access them & add some unique text to each of them.


// let  h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + "with code";


let divs = document.querySelectorAll(".box");

let idx = 1;
for (div of divs)
{
   div.innerText = `new unique value ${idx}`;
   idx++;
}
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";

