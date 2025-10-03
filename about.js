let getStudets = JSON.parse(localStorage.getItem('users'))
console.log(getStudets);

let ava = document.querySelector('.ava')
ava.src = getStudets.img
let gamer = document.querySelector('.gamer')
gamer.innerHTML = ` Grade: ${getStudets.position}`

let names = document.querySelector('.name')
names.innerHTML = ` ${getStudets.names} ${getStudets.surname}`

let star = document.querySelector('.stars')
star.innerHTML = `${getStudets.reyting}`

let coins = document.querySelector('.coins')
coins.innerHTML = `${getStudets.coins}`

let enerii = document.querySelector('.eneriya')
enerii.innerHTML = `${getStudets.energy}`