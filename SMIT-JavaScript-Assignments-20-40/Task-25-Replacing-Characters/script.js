var sentence = "This is a bad day. Bad weather too.";

var firstReplace = sentence.replace("bad", "good");
var replaceAll = sentence.replaceAll("bad", "good");

console.log("Using replace(): " + firstReplace);
console.log("Using replaceAll(): " + replaceAll);
