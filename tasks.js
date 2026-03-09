// Задание 6.1

let phrases = [
    'Довод',
    'А роза упала на лапу Азора',
    'Сантимент'
];

for (let phrase of phrases) {

    let normalized = phrase.toLowerCase().replaceAll(' ', '');
    let reversed = '';

    for (let i = normalized.length - 1; i >= 0; i--) {
        reversed += normalized[i];
    }

    if (normalized === reversed) {
        console.log(`Слово "${phrase}" является палиндромом`);
    } else {
        console.log(`Слово "${phrase}" не является палиндромом`);
    }

}


// Задание 6.2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know'];
const new_arr = Array.from(new Set(arr));

console.log(new_arr);


// Задание 6.3

let userInput = Number(prompt("Введите любое положительное число"));

if (isNaN(userInput)) {
    alert("Введите число!");
}
else if (userInput < 0) {
    alert("Введите положительное число!");
}
else {
    const arrNums = [];
    for (let i = 0; i <= userInput; i++) {
        arrNums.push(i);
    }

    console.log(arrNums);
}


// Задание 6.4

for (let row = 0; row < 3; row++) {
    let line = '';
    for (let col = 0; col < 3; col++) {
        if ((row + col) % 2 === 0) {
            line += 'X ';
        } else {
            line += 'O ';
        }
    }

    console.log(line);
}


// Задание 6.5

const obj = {
  some: 'some',
  dom: 'text',
  arr: [1, 2, 3, 4, 5],
  tom: 'there'
};

const arrValues = [];

for (let key in obj) {
  if (Array.isArray(obj[key])) {
    for (let item of obj[key]) {
      arrValues.push(item);
    }
  } else {
    arrValues.push(obj[key]);
  }
}

console.log(arrValues);
