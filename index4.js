
const person = {
    name: "Alice",
    age: 30,
    greet: function() {
        return `Hello, I'm ${this.name}`;
    }
};


console.log(person.name);     
console.log(person['age']);  
console.log(person.greet());  