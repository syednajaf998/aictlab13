const consumerName = "Usman Raza";
const meterNumber = "MTR-458921";
const unitsConsumed = 250;
const ratePerUnit = 10;

const billAmount = unitsConsumed * ratePerUnit;

console.log("===== Electricity Bill =====");
console.log("Consumer Name  :", consumerName);
console.log("Meter Number   :", meterNumber);
console.log("Units Consumed :", unitsConsumed);
console.log("Rate per Unit  : Rs.", ratePerUnit);
console.log("Total Bill     : Rs.", billAmount);