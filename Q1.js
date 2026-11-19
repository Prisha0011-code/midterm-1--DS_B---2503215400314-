console.log("1: Start (sync)");

setTimeout(() => {
    console.log("2: setTimeout (macroTask - timers phase)");
}, 0);

setImmediate(() => {
    console.log("3: setImmediate (macroTask - check phase)");
});

process.nextTick(() => {
    console.log("4: process.nextTick (highest priority microtask)");
});

console.log("5: End (sync)");

