let storedUsername = "";
let storedPassword = "";

/* SHOW SIGNUP FORM */
function showSignup(){
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
}

/* SHOW LOGIN FORM */
function showLogin(){
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

/* SIGNUP FUNCTION */
function signup(){

  let username = document.getElementById("signupUsername").value;
  let password = document.getElementById("signupPassword").value;
  let message = document.getElementById("signupMessage");

  if(username === "" || password === ""){
    message.style.color = "red";
    message.innerHTML = "Please fill all fields";
    return;
  }

  storedUsername = username;
  storedPassword = password;

  message.style.color = "green";
  message.innerHTML = "Signup Successful! Now login.";
}

/* LOGIN FUNCTION */
function login(){

  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;
  let message = document.getElementById("loginMessage");

  if(username === "" || password === ""){
    message.style.color = "red";
    message.innerHTML = "Please fill all fields";
    return;
  }

  if(username === storedUsername && password === storedPassword){
    message.style.color = "green";
    message.innerHTML = "Login Successful!";
  }
  else{
    message.style.color = "red";
    message.innerHTML = "Invalid Username or Password";
  }
}