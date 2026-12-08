var globalMessage = "I am a global variable";

function checkScope() {
    var localMessage = "I am a local variable";
    console.log(globalMessage);
    console.log(localMessage);
}

checkScope();

console.log(globalMessage);
// console.log(localMessage); // This gives a ReferenceError because localMessage is inside the function.
