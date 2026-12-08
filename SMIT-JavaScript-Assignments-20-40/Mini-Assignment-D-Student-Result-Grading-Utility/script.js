function calculateTotal(mark1, mark2, mark3) {
    return mark1 + mark2 + mark3;
}

function calculatePercentage(total) {
    return (total / 300) * 100;
}

var mark1 = Number(prompt("Enter marks for subject 1:"));
var mark2 = Number(prompt("Enter marks for subject 2:"));
var mark3 = Number(prompt("Enter marks for subject 3:"));

var total = calculateTotal(mark1, mark2, mark3);
var percentage = calculatePercentage(total);
var grade;

if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 70) {
    grade = "B";
} else if (percentage >= 60) {
    grade = "C";
} else if (percentage >= 50) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Total marks: " + total);
console.log("Percentage: " + percentage.toFixed(2) + "%");

switch (grade) {
    case "A":
        console.log("Grade: A - Excellent");
        break;
    case "B":
        console.log("Grade: B - Very Good");
        break;
    case "C":
        console.log("Grade: C - Good");
        break;
    case "D":
        console.log("Grade: D - Pass");
        break;
    case "F":
        console.log("Grade: F - Fail");
        break;
    default:
        console.log("Invalid grade");
}
