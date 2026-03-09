Q:1> What is the difference between var, let, and const?
Answer: var is the old way to declare variables (before ES6).

Key features:

** Function scoped (not block scoped)

** Can be redeclared

** Can be reassigned

** Hoisted and initialized with undefined

** let modern way to declare variables that can change.

** Key features:

** Block scoped

** Can be reassigned

** Cannot be redeclared in the same scope

** Hoisted but not initialized

** const Used for variables that should not change.

Key features:

** Block scoped

** Cannot be reassigned

** Cannot be redeclared

** Must be initialized when declared

Q:2> What is the spread operator (...)?
Answer: Spread operator is heavily used in React, modern JavaScript, and state updates.
The spread operator (...) is used to:

** Copy arrays
** Merge arrays
** Copy objects
** Update objects
** Pass array elements as function arguments
Q:3> What is the difference between map(), filter(), and forEach()?
Answer: 
map() creates a new array by transforming each element of the original array.

Key points

** Returns a new array

** Same length as original array

** Used when you want to modify or transform data

filter() creates a new array with elements that pass a condition.

Key points

** Returns a new array

** Length can be smaller than the original

** Used to select specific elements

Q:4>  What is an arrow function?

Answer: An arrow function is a shorter syntax for writing functions in JavaScript, introduced in ES6 (ECMAScript 2015). It uses the => symbol and is commonly used for cleaner and more concise code.

Q:5> What are template literals?

Answer: Template literals are a feature in JavaScript (ES6) that allow you to create strings more easily using backticks ( ) instead of quotes (' ' or " "). They support string interpolation, multi-line strings, and embedded expressions