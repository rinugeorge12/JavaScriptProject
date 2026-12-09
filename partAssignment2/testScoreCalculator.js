// Test Score Calculator
const javaScriptMarks = 75;
const testingMarks = 80;
const automationMarks = 70;

// Calculate total marks
const totalMarks = javaScriptMarks + testingMarks + automationMarks;

// Calculate average marks
const averageMarks = totalMarks / 3;

// Check whether the student passed JavaScript
const javaScriptPass = javaScriptMarks >= 40;

// Display results
console.log("JavaScript Marks:", javaScriptMarks);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("JavaScript Pass:", javaScriptPass);
