var month = parseInt(prompt("Enter event month (1 to 12):"));
var day = parseInt(prompt("Enter event day:"));

var year = new Date().getFullYear();
var eventDate = new Date(year, month - 1, day);

var formattedYear = eventDate.getFullYear();
var formattedMonth = String(eventDate.getMonth() + 1).padStart(2, "0");
var formattedDay = String(eventDate.getDate()).padStart(2, "0");

console.log("Event Date: " + formattedYear + "-" + formattedMonth + "-" + formattedDay);
