function sumAll(...arr){
    return arr.reduce((sum, n)=> sum+n , 0);
}

console.log(sumAll(10,40));
console.log(sumAll(10,40,60,30,90));
console.log(sumAll(10,40,50));