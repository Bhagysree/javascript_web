/* variables :
A JavaScript variable is a container for storing data. 
*/
let num = 5;
/*Declare Variables in JavaScript:
In JavaScript, we use the var or let keywords to declare variables.
*/
var age;
let name;
// difference between var and let:
// var is function-scoped or globally scoped, while let is block-scoped.
// var can be redeclared and updated, while let can only be updated but not redeclared in the same scope.
/* Initialize Variables in JavaScript: 
We use the assignment operator = to assign a value to a variable.*/
// declare variable num
let num1;

// assign 6 to num
num1 = 6;
//Here, 5 is assigned to the variable num.

//You can also initialize variables during its declaration.
// declare variable num1 and assign 5 to it
let num2 = 5;

// declare variable num2 and assign 6 to it
let num3 = 6;

//in JavaScript, it's possible to declare multiple variables in a single statement.

// declare variables num1, num2, and num3
// assign values 5, 6, and 7 respectively
let num4 = 5, num5 = 6, num6 = 7;
/*Here, we have declared and assigned values to three variables in a single line:

The value assigned to num1 is 5.
The value assigned to num2 is 6.
The value assigned to num3 is 7.*/
//If you use a variable without initializing it, it will have an undefined value.

// declare variable num
let num7; 

// print num7
console.log(num7); 

// Output: undefined

//Here, we have declared a variable named num. However, since it does not contain any value, its value is undefined.
/*Change the Value of Variables
The value of a variable may vary. Hence, the name variable.

Let's look at the example below to learn how to change the value of a variable:
*/
// assign 5 to variable score
let score = 5; 
console.log(score); // 5

// change the value of score to 3
score = 3; 
console.log(score); // 3
/*
Here, the value of the score variable is changed from 5 to 3 when we assign a new value to it.

Rules for Naming JavaScript Variables
Variable names must start with a letter, an underscore _, or the dollar sign $. For example,*/
// valid
let message = "hello";
let _message = "hello";
let $message = "hello";
//Variables cannot start with numbers. For example,
// invalid
//let 1message = "hello"; // this gives an error
//Variable names are case-sensitive. So age and Age are different variables. For example,
let a = 23;
let Age = 20;

console.log(a); // 23
console.log(Age); // 20

//Variable names cannot be keywords (special words reserved for specific purposes in JavaScript such as if, else, let, var, etc.). For example,
//invalid
//let new = 5; // Error! new is a keyword
/*You can name the variables any way you want. However, we recommend you use the following naming conventions:

In JavaScript, variables are generally named in camelCase format if they have multiple words.

For example, firstName, annualSalary, numberOfBooks, etc.
It's a good practice to give a descriptive name to a variable.

For example, if you are using a variable to store the number of apples, it is better to name that variable apples or numberOfApples rather than x or n.*/

/*javaScript Constants
A constant is a type of variable whose value cannot be changed.

In JavaScript, we use the const keyword to create constants. For example,
*/
// assign 5 to num 
const num8 = 5;
//Once a constant is initialized, we cannot change its value.

// assign 5 to num
const num0 = 5;

// assign 10 to num
num9 = 10;  
console.log(num9) // Error! constant cannot be changed
/*
Always Initialize a Constant During Declaration
If you do not initialize a constant at the time of declaration, it throws an error. For example,
*/
// Error! Missing initializer in const declaration
//const y;

// attempt to initialize constant after declaration
const y = 5;

console.log(y)

//Note: If you are sure that the value of a variable won't change throughout the program, we recommend you use const.
