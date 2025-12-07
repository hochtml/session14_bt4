let original = {
  name: "Bod",
  age: "30",
};
let copy = { ...original };
copy.name = "Henry";
copy.age = "25";
console.log(copy);
copy.name = "Charlie";
console.log(copy);
