
//   uy ishi


// // 1)
let ism = prompt(`ismingizni kiriting:`)
let result = ism.toLocaleUpperCase()
console.log(result);

// // 2)
let familiya = prompt("Familiyangizni kiriting:")
console.log(familiya.toLocaleLowerCase());

// // 3)
let email = prompt("Emailingizni kiriting:")
console.log(email.includes("@"));

// // 4)
let eMail = prompt("Emailingizni kiriting:")
console.log(eMail.endsWith(`@gmail.com`));

// // 5)
let kir = prompt("Ismingizni kiriting:")
console.log(kir.startsWith(`a`));

// // 6)
let prob = `sizning ismingiz: ${ism} , sizning familiyangiz ${familiya}`;
alert(prob); 
console.log(prob.indexOf('ism')); 

// // 7)
let unzun = prompt(`ismingizni kiriting;`)
console.log(unzun.length);

// // 8)
let tel = prompt('telefon raqamingizni kiriting:')
console.log(tel.slice(-4));

// // 9)
let name = prompt("Boshida yoki oxirida bo‘sh joylari bor ism kiriting:");
console.log(ism.trim());

// // 10)
let change = prompt(' ismingizni yozing:'); 
console.log(change.replace('Oydin', 'Zilola')); 

// // 11)
let im = prompt("Ismingizni kiriting:");
let fmiliya = prompt("Familiyangizni kiriting:");
let toliqIsm = ism.concat(" ", familiya);
console.log(toliqIsm);

// // 12)
let is = prompt("Ismingizni kiriting:");
let tasdiq = confirm("Ma'lumotlar to‘g‘rimi?");

console.log(ism);
console.log(tasdiq);
