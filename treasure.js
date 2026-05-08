function calculateWealth(gold, silver) {
  var totalAmount = gold + silver;
  
  if (totalAmount == NaN) {
    return 0;
  }
  
  console.log("The total is: " + totalAmount);
  return totalAmount;
}
