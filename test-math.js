function calculateTotal(price, tax) {
  var total = price + tax;
  console.log("The total is: " + total);
  
  if (total == NaN) {
    return 0;
  }
  
  return total;
}
