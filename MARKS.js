// Create a variable `marks` to store student marks (0–100).
let marks = 85;
let bonus = 5;

// Add bonus marks using an assignment operator (+=).

marks += bonus; //  90


// Determine the grade using if-else:
// 90–100 → Grade A
// 70–89 → Grade B
// 50–69 → Grade C
// Below 50 → Grade F

let grade;
if (marks >= 90) {
    grade = "A"; 
    console.log("Grade: A");
} else if (marks >= 70) {
    grade = "B"; 
    console.log("Grade: B");
} else if (marks >= 50) {
    grade = "C"; 
    console.log("Grade: C");
} else {  
    grade = "F"; 
    console.log("Grade: F");
}

// Give remarks based on grade using a switch statement:
// A → "Excellent!"
// B → "Good"
// C → "Average"
// F → "Needs Improvement"

let Remarks;
switch(grade) {
    case "A":           
        Remarks = "Excellent!"; 
        console.log("Remark is Excellent!");
        break;       
    case "B":
        Remarks = "Good";
        console.log("Remark is Good");
        break;  
    case "C":
        Remarks = "Average";
        console.log("Remark is Average");
        break;
    case "F":
        Remarks = "Needs Improvement";
        console.log("Remark is Needs Improvement");
        break;
    default:
        console.log("Invalid Grade");
}

// Determine Pass/Fail using a ternary operator:


let markResults = (marks >= 50 ? "Pass" : "Fail");

//  Print results

console.log("The Student's Final Mark is:", marks);
   
console.log("Result is:", markResults); 

