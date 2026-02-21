const producto = "Monitor 20 Pulgadas";

console.log(producto.length); // 20

// indexOf method returns the position of the element. O(n)
console.log(producto.indexOf("Monitor")); // -1, indexOf is case sensitive
console.log(producto.indexOf("20"));

// includes method, return true or false O(n)
// it is case sensitive
console.log(producto.includes("onitor"));