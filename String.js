// string

// let str = "Hello, World!";
// let str2 = 'hello, World!';
// console.log(str[1]); // e


// Template Literals

// let specialString = `This is a template literal ${2 + 3}`;
// console.log(specialString);



// \n= new line  \t= tab space

//  console.log("hello\nworld"); // new line
//  console.log("hello \n world"); // new line
//  console.log("hello \t world"); // tab space
//  let str = "hello\tworld";
//  console.log(str.length); // length of string




// let obj = {
//     item: "apple",
//     price: 20
// };

// let output = `the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);

// or

// let obj = {
//     item: "apple",
//     price: 20
// };

// console.log("the cost of", obj.item, "is", obj.price, "rupees" );


// string  method
 
// let str = "HelloWorld";
// str = str.toUpperCase();
// console.log(str); // HELLOWORLD

// let str = "HelloWorld";
// str = str.toLowerCase();
// console.log(str);

// string trim

// let str2 = "     Hello   World     ";
// console.log(str2.trim()); // "Hello World"

// string slice

// let str = "HelloWorld";
// let str1 = "0123456789";
// console.log(str1.slice(0, 5)); // 01234
// console.log(str.slice(0, 4)); // Hell


// string concat


// let str1 = "Hello";
// let str2 = "World";
// let res = str1.concat(str2);
// console.log(res); // HelloWorld


// let str1 = "Hello";
//  let str2 = "World";

// let res = str2.concat(str1);
// console.log(res);

// or

// let str1 = "Hello";
// let str2 = "World";

// let res = "heyy hiee" + str1 + str2;
// console.log(res); // heyy hieeHelloWorld


// string replace

// let str = "hello";
// console.log(str.replace("h", "o")); //  oello


// string charAt

// let str = "hello";
// str = str.replace("h", "d"); 
// console.log(str); // dello
// console.log(str.charAt(2)); // l



// practice set


// Prompt the user to enter their full name. Generate a username for them based on the input. Start username with @, followed by their full name and ending with the fullname length.

// eg: user name =“shradhakhapra”, username should be “@shradhakhapra13”


let fullName = prompt("Enter your full name without spaces:");
let username = "@" + fullName + fullName.length;

console.log(username);