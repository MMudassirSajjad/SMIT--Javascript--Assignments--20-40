var name = prompt("Enter your name:");
var cleanName = name.trim().replace(/\s+/g, " ");
cleanName = cleanName.toLowerCase();

var formattedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
var text = prompt("Enter a sentence:");
var cleanText = text.replace(/spam/gi, "***");

console.log("Formatted name: " + formattedName);
console.log("Clean text: " + cleanText);
