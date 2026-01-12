// learn about clearing code using javascript

// mendefinisikan variabel harus jelas biar tim juga ngerti maksud dari code nya
const age = 24;
console.log(age);

// mendefinisikan array harus dengan plurals karna jumlahnya banyak
const people = [];
const numbers = [1, 2, 3];

// mendefinisikan boolean agar kondisi nya mudah dimengerti
let isLoaded = false;
let hasRole = true;

// konstan (nilai tetap)
const PI = 3.14;

// pastiin function cuma punya satu fungsi buat dijalanin
const handleCounter = (a, b) => {
  return a + b;
};

const handleSubtract = (a, b) => {
  return a - b;
};

const person = {
  name: "Algi",
  age: 20,
  socialMedia: {
    instagram: "@algichandraa",
    x: "@algichandra",
  },
};

// console.log(person.socialMedia.x);
const { socialMedia } = person;
console.log(socialMedia.x);
