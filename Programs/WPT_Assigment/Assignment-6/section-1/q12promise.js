const delayedPromise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Promise resolved after 3 seconds!");
    }, 3000);
});

// Usage
delayedPromise.then((message) => console.log(message));