// // Задание 7.1

function printInfo() {
    console.log("Name: " + this.name + ', ' + 'Age: ' + this.age);
}

const person = {
    name: 'John',
    age: 28
}

printInfo.call(person);


// // Задание 7.2

function calculate() {

    if (this.operator === "+") return this.a + this.b;
    if (this.operator === "-") return this.a - this.b;
    if (this.operator === "*") return this.a * this.b;
    if (this.operator === "/") return this.a / this.b;

}

const context = {
    a: 2,
    b: 3,
    operator: "+"
};

const result = calculate.apply(context);

console.log(result);


// // Задание 7.3

const arrUsers = [
    {
        name: 'Oliver',
        age: 18
    },
    {
        name: 'George',
        age: 19
    },
    {
        name: 'Emma',
        age: 15
    }
]

const names = arrUsers
    .filter(user => user.age >= 18)
    .map(user => user.name);

console.log(names);


// // Задание 7.4

function setFullName(fullName) {
    this.fullName = fullName;
};

const setPersonFullName = setFullName.bind(person);
setPersonFullName('John Smith');
console.log(person.fullName);


// Задание 7.5

const arrNumbers = [5, 8, 5, 6, 7, 6, 1, 2, 2, 10, 12, 10, 11, 13, 12];

const uniqueNumbers = Array.from(new Set(arrNumbers)).sort((a, b) => a - b);

console.log(uniqueNumbers);