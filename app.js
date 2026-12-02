let studentName = 'Damon'
localStorage.setItem('name', studentName)
let getItemName = localStorage.getItem('name')
console.log(getItemName)

let phoneNumber = 9045589249
localStorage.setItem('number', phoneNumber)

let fruit = ['mango', 'orange', 'lemon']
// console.log(fruit);

localStorage.setItem('eso', JSON.stringify(fruit))
let receive = JSON.parse(localStorage.getItem('eso'))
console.log(receive);
