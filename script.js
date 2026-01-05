class Person {
  constructor(firstname, lastname) {
    //same syntax as function
    this.firstname = firstname; //the this keyword specifies that the "firstname" is the one in the constructor
    this.lastname = lastname;
  }
}
let p = new Person("Thuli", "Mahlangu");
let p2 = new Person("Ntokozo", "Tshabalala");

console.log("Hello, ", p.firstname, p.lastname);
console.log("Hello, ", p2.firstname, p2.lastname);
