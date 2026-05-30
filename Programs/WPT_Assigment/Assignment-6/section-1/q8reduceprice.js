let cart=[
    {item:"laptop", price:3000},
    {item:"mobile", price:500},
    {item:"ps5", price:7000},
];

const totalprice = cart.reduce((sum, currentItem)=>{
    return sum +currentItem.price;
},0);

console.log(totalprice);