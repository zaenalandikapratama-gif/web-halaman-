
function login() {
    let username = document.getElementById("user").value;
    let password = document.getElementById("pass").value;

    if (username === "admin" && password === "123") {
        window.location.href = "dashboard.html";
    } else {
        alert("Username atau password salah!");
    }
}

function lihatsandi() {
    const pwd = document.getElementById("pass");
    pwd.type = pwd.type === "password" ? "text" : "password";
}

function create() {
  let nama = document.getElementById('user').value;
  let pass1 = document.getElementById('pass').value;
  let pass2 = document.getElementById('pass1').value;
  
  if(nama == "" && pass1 == "" && pass2 == ""){
   window.location.href="dashboard.html";
  }
    else{
      alert('masukan nama dan sandi yang benar kocak')
    }
}