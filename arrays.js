// Arrays
// Arrays can be declared using the square-brackets or the 
let favFruits = ["apple", "banana", "orange", "grape"]; //preferred way
let favVegetables = new Array("carrot", "broccoli", "spinach", "pepper"); // array constructor
console.log(`Arrays using square brackets: ${favFruits}`);
console.log(`Arrays using Array constructor: ${favVegetables}`);

//mixed data types array
let mixedArray = ["Wuod Rhoda", 32, 'male', 'married', 2, true];
console.log(`Mixed data types array: ${mixedArray}`);

// Accessing array elements
console.log(`Full Name: ${mixedArray[0]}`);
console.log(`Age: ${mixedArray[1]}`);
console.log(`Gender: ${mixedArray[2]}`);
console.log(`Marital Status: ${mixedArray[3]}`);
console.log(`Number of Children: ${mixedArray[4]}`);
console.log(`Is Employed: ${mixedArray[5]}`);

// overriding array elements
mixedArray[1] = 33; // changing age from 32 to 33
console.log(`Updated Age: ${mixedArray[1]}`);

// check length of array
console.log(`mixedArray has ${mixedArray.length} elements`);

//practice exercise
let shoppingList = ["milk", "bread", "eggs", "cheese", "fruits"];
console.log(`shoppingList has ${shoppingList.length} items`);
//update bread to bananas
shoppingList[1] = "bananas";
console.log(`Updated shoppingList: ${shoppingList}`);

// Add new item to the end of the array
shoppingList.push("vegetables");
console.log(`Updated shoppingList after adding vegetables: ${shoppingList}`);

// adding new item at specific index using splice method
shoppingList.splice(2, 0, "butter"); // adding butter at index 2. The 0 indicates that no items should be removed from the array.
console.log(`Updated shoppingList after adding butter: ${shoppingList}`);

// removing an item from the array using splice method
shoppingList.splice(3, 1,'mangoes'); // removing eggs from index 3 and adding mangoes
console.log(`New shoppingList: ${shoppingList}`);

//deleting elements
shoppingList.pop(); // removes the last element from the array
console.log(`New Shopping List after removing last item: ${shoppingList}`);
shoppingList.shift(); // removes the first element from the array
console.log(`New Shopping List after removing first item: ${shoppingList}`);

// finding elements in an array
let intArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let findValue = intArray.find(function(e){return e === 5}); // find method returns the first element that satisfies the condition
let findVal2 = intArray.find(e => e === 10); // using arrow function to find value 10
console.log(findValue, findVal2); // returns 5 and undefined since 10 is not in the array

//finding the index of an element in an array
let indexOfValue = intArray.indexOf(7);
console.log(`Index of 7 in intArray is ${indexOfValue}`); // returns 6 since 7 is at index 6

//sorting an array
let unsortedArray = [5, 3, 8, 1, 2];
console.log(`Sorted array: ${unsortedArray.sort()}`); // sorts the array in ascending order