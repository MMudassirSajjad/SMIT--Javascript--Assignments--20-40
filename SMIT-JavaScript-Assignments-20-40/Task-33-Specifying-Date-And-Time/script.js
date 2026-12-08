var eventDate = new Date("December 25, 2026");
var currentDate = new Date();

var differenceInMilliseconds = eventDate.getTime() - currentDate.getTime();

console.log("Event date: " + eventDate);
console.log("Difference in milliseconds: " + differenceInMilliseconds);
