
const EventEmitter = require("events");

// 1. Create a custom EventEmitter
const myEmitter = new EventEmitter();

// 2. Register greet event
myEmitter.on("greet", (name) => {
    console.log(`Hello, ${name}!`);
});

// 3. Register exit event
myEmitter.on("exit", (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// 4. Trigger custom events
myEmitter.emit("greet", "Student");
myEmitter.emit("exit", 0);

// 5. Simulate DOM-like button click events
const button = new EventEmitter();

button.on("click", () => {
    console.log("Listener 1: button clicked");
});

button.on("click", () => {
    console.log("Listener 2: update interface");
});

// Trigger click event
button.emit("click");

// 6. Demonstrate Node.js Event Loop
console.log("1. Synchronous start");

process.nextTick(() => {
    console.log("2. process.nextTick callback");
});

setTimeout(() => {
    console.log("setTimeout callback");
}, 0);

setImmediate(() => {
    console.log("setImmediate callback");
});

console.log("5. Synchronous end");
