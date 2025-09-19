function search(budget, prices) {
  //given num as a budget
  //given array of prices of coffee beans
  //return stores that sell coffee within budget.
  //return string of prices need to be sorted in acending order
  //filter out prices and sort them acending order
  
  let affordable = prices.filter(s => s <= budget).sort((a,b) => a - b).toString()
  
  return affordable

}