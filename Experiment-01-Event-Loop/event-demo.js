
const EventEmitter = require('events');

// Create custom event emitter
const myEmitter = new EventEmitter();

// Register greet event
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
myEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Trigger custom events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

// Simulate DOM-like click event
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Trigger click event
button.emit('click');

// Event loop demonstration
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
