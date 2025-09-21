// 1
let field1 = prompt("Введіть значення першого поля:");
let field2 = prompt("Введіть значення другого поля:");
if (field1 !== "" && field2 !== "") {
    alert("Обидва поля заповнені");
} else {
    alert("Не всі поля заповнені");
}
// 2
let a = 8;
let b = 1;
if (a + b >= 10) {
    alert("Сума більша за 10")
}
else if(a + b <= 10) {
    alert("Сума менша за 10")
}
// 3
let text = prompt("Введіть текст:");
if (text.includes("JavaScript")) {
    alert("Текст містить слово JavaScript")
}
else {
    alert("Текст не містить слово JavaScript")
}
// 4
let number = prompt("Введіть число:");
if (number > 10 && number < 20) {
    alert("Число входить в діапазон від 10 до 20")
}
else {
    alert("Число не входить в діапазон від 10 до 20")
}
// 5
let nameM = prompt();
let email = prompt();
let passwort = prompt();
if (nameM >= 3 && email.includes("@.") && passwort >= 6) {
    alert("Перенаправлення на іншу сторінку")
}
else {
    alert("Помилка: неправильне заповнення")
}