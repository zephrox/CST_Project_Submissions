function watermelon(weight){
  if (weight % 2 === 0 && weight > 0){
    return "YES";
  }
  else {
    return "NO";
  }
}
console.log(watermelon(90));
console.log(watermelon(67));

let weight = Number(prompt("Enter the weight of the watermelon:"));
if (weight%2 == 0 && weight>0){
    alert("YES");
}
else{
    alert("NO");
}