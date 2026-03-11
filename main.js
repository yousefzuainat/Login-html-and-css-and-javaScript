const form = document.getElementById('form')
const username_input = document.getElementById('username-input')
const password_input = document.getElementById('password-input')

form.addEventListener('submit',(e)=>{
    e.preventDefault(); 

    let username = username_input.value;
    let password = password_input.value;

    if (username === "admin" && password === "1234") {
        alert("Login Successful");
        console.log("Login Successful");
    } else {
        alert("Invalid Username or Password");
        console.log("Invalid Username or Password");
    }

})
