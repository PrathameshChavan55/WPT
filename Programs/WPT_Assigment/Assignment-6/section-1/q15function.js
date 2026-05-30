const processNumbers = (numbers) => numbers
    .filter(num => num % 2 === 0)
    .map(num => num * 2)
    .reduce((sum, num) => sum + num, 0);

const nums = [1, 2, 3, 4, 5, 6];
console.log("Total:", processNumbers(nums)); // Output: 24