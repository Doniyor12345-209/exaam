// //Задание 1
// let name = prompt('Здравствуйте,Введите ваше имя');
// let age = Number(prompt('Введите ваш возраст'));

// if (age < 18) {
//     alert('Ваш возраст не подходит!');

// } else {
   
//     alert('Ваш возраст подходит для регистрации!');

// }

// alert(`Здрааствуйте ${name} вы успешно зарегестрировались!`)

// ЗАдание 2


// let imya = prompt('Здравствуйте,Введите ваше имя').trim()

// let data = prompt('Введите год!').trim()

// let vozrast = Number(prompt('Введите год рождения!'))

// let vozrast2 = Number(data - vozrast)

// if (vozrast2 < 18 ) {
//     alert("Вы подросток")
// } else if (vozrast2 > 21){
//       alert("Вы взрослый")
// }else if(vozrast2 > 50){
//  alert('Вы пожилой')
// }

// let category = ''

// if (vozrast2 < 18 ) {
//     category = "подросток"
// } else if (vozrast2 > 21){
//     category = "взрослый"
// }else if(vozrast2 > 50){
//     category= 'пожилой'
// }

// let id = Math.round(Math.random() * 100000)

// alert(`Здравствуйте ${imya} ваш возраст ${vozrast2}`)

// alert(`В этом году вам будет ${vozrast2 + 1}`)

// alert(`Ваш ID: ${id}`);



// let user = {
//     name:imya,
//     currentYear:vozrast2,
//     birthYear:vozrast,
//     iD:id,
//     licnost:category
// };

// console.log(`${user}`);


// alert(`Здравствуйте, ${imya}, Вам ${vozrast2}, Вы ${vozrast} года рождения, ваш ID, ${id}, вы ${category}`)

// console.log(user);


// Задание 3
let name3 = prompt('Введите имя!').trim().toUpperCase();
let age3 = Number(prompt('Введите возраст!').trim());
let city = prompt('Введите город проживания!').trim();
let ID = Math.round(Math.random() * 100000);

alert(`Через 5 лет вам исполнится ${age3 + 5} лет!`);
alert(`Ваш ID ${ID}`)
alert(`Здравствуйте ${name3},
Вам ${age3} лет,
Через 5 лет вам исполнится: ${age3 + 5} лет,
Ваш: город ${city},
Ваш: ID ${ID}.`);

let user = {
  Имя: name3,
  Возраст: age3,
  Город: city,
  Айди: ID
};

console.log(user);

