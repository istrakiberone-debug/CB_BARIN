// Описание логина и пароля, которые нужно ввести
const correctLogin = "user123";
const correctPassword = "pass456";

// Функция при нажатии на кнопку "Войти"
document.getElementById("loginBtn").addEventListener("click", function() {
    const enteredLogin = document.getElementById("username").value;
    const enteredPassword = document.getElementById("password").value;

    const messageDiv = document.getElementById("message");

    if (enteredLogin === correctLogin && enteredPassword === correctPassword) {
        messageDiv.textContent = "Успешный вход!";
        messageDiv.style.color = "green";
            window.location.href = 'school.html';
    } else {
        messageDiv.textContent = "Неверное имя пользователя или пароль.";
        messageDiv.style.color = "red";
    }
});