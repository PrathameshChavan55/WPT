function executeWithDelay(callback, delay) {
    console.log("Waiting...");
    setTimeout(callback, delay);
}

// Example usage:
executeWithDelay(() => {
    console.log("Hello! This message appeared after 2 seconds.");
}, 2000);