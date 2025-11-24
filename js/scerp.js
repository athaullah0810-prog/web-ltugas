// REGISTER
function register() {
  let user = document.getElementById("regUser").value;
  let pass = document.getElementById("regPass").value;

  if (user === "" || pass === "") {
    alert("Isi semua data!");
    return;
  }

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  alert("Registrasi berhasil!");
  window.location.href = "index.html";
}

// LOGIN
function login() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  if (user === savedUser && pass === savedPass) {
    alert("Login sukses!");
    window.location.href = "home.html";
  } else {
    alert("Username atau password salah!");
  }
}

// LOGOUT
function logout() {
  alert("Anda telah logout");
  window.location.href = "index.html";
}

// NAVIGASI HOME
function go(page) {
  let box = document.getElementById("contentBox");

  if (page == "home")
    box.innerHTML = "<h1>Beranda</h1><p>Selamat datang di web interaktif!</p>";
  if (page == "about")
    box.innerHTML =
      "<h1>About</h1><p>Website ini dibuat tanpa PHP hanya dengan JavaScript.</p>";
  if (page == "gallery")
    box.innerHTML = "<h1>Gallery</h1><p>Ini halaman gallery.</p>";
  if (page == "contact")
    box.innerHTML = "<h1>Contact</h1><p>Email: example@gmail.com</p>";
  if (page == "settings")
    box.innerHTML = `
    <h1>Setting</h1>
    <p>Ganti background:</p>
    <input type="file" id="bgInput" onchange="changeBackground()">
  `;
}

// GANTI BACKGROUND
function changeBackground() {
  let file = document.getElementById("bgInput").files[0];
  let reader = new FileReader();

  reader.onload = function (e) {
    document.body.style.backgroundImage = url("${e.target.result}");
    document.body.style.backgroundSize = "cover";
  };

  reader.readAsDataURL(file);
}
