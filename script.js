const form = document.getElementById("loginForm");

if(form){
form.addEventListener("submit", function(e){
e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

if(email === "admin@youth.com" && password === "12345"){
localStorage.setItem("loggedIn","true");
window.location.href = "dashboard.html";
}else{
alert("Invalid Email or Password");
}
});
}

if(window.location.pathname.includes("dashboard.html")){
if(localStorage.getItem("loggedIn") !== "true"){
window.location.href = "login.html";
}
}

function logout(){
localStorage.removeItem("loggedIn");
window.location.href = "login.html";
}