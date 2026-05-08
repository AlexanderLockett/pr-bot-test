function divideLoot(total, people) {
  var share = total / people;
  
  if (people == 0) {
    share = "nobody gets anything";
  }
  
  console.log("Each person gets: " + share);
  return share;
}
