const firstName = "Pranjal";
const lastName = "Pokharel";
const city = "Kathmandu";

console.log(firstName + " " + lastName + " lives in " + city);
console.log(`${firstName} ${lastName} lives in ${city}`);


const fullName = firstName + " " + lastName;

console.log("Full name length:", fullName.length);

const doubleQuote = "Hello JavaScript";
const singleQuote = 'Hello JavaScript';
const backtickString = `Hello JavaScript`;

console.log(typeof doubleQuote);
console.log(typeof singleQuote);
console.log(typeof backtickString);


let message = "Welcome";

message += " to";
message += " Techspire";
console.log(message);


console.log("10" + 5);        
console.log("10" - 5);        
console.log(Number("10") + 5); 


const studentName = "Pranjal Pokharel";
const rollNumber = "TSCPP199583";
const semester = "1st";
const college = "Techspire";

console.log(`Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`);


const itemName = "Notebook";
const itemPrice = 150;
const deliveryCharge = 20;

console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);

console.log(`Price after adding delivery: Rs. ${itemPrice + deliveryCharge}`);

console.log("Uppercase:", fullName.toUpperCase());

console.log("Lowercase:", fullName.toLowerCase());