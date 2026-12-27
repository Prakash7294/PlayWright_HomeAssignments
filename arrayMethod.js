let browsers = ["Chrome", "Firefox", "Edge"];

// 1. push() - add an element to the end
browsers.push("Safari");
console.log("After push():", browsers);

// 2. pop() - remove the last element
browsers.pop();
console.log("After pop():", browsers);

// 3. shift() - remove the first element
browsers.shift();
console.log("After shift():", browsers);

// 4. unshift() - add an element to the beginning
browsers.unshift("Opera");
console.log("After unshift():", browsers);

// 5. includes() - check whether an element exists
console.log("Includes Chrome:", browsers.includes("Chrome"));

// 6. indexOf() - find the position of an element
console.log("Index of Edge:", browsers.indexOf("Edge"));

// 7. join() - convert the array into a string
console.log("Joined array:", browsers.join(", "));

// 8. reverse() - reverse the array
browsers.reverse();
console.log("Reversed array:", browsers);

// 9. sort() - sort the array in alphabetical order
browsers.sort();
console.log("Sorted array:", browsers);
