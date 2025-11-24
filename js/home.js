// --- SOUND EFFECT ---
const clickSound = document.getElementById("clickSound");
function playClick() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// --- LOADING SCREEN ---
setTimeout(() => {
    document.getElementById("loading").style.opacity = "0";
    setTimeout(() => document.getElementById("loading").style.display = "none", 500);
}, 1500);

// --- SIDEBAR ---
const sidebar = document.getElementById("sidebar");
document.getElementById("menuBtn").onclick = () => {
    sidebar.style.left = sidebar.style.left === "0px" ? "-270px" : "0px";
    playClick();
};

// --- USERNAME ---
document.getElementById("userShow").textContent =
    localStorage.getItem("username");

// --- BACKGROUND UPLOAD ---
document.getElementById("bgUpload").addEventListener("change", function(){
    let file = this.files[0];
    let reader = new FileReader();

    reader.onload = () => {
        document.body.style.backgroundImage = `url(${reader.result})`;
        localStorage.setItem("bgImage", reader.result);
    };
    reader.readAsDataURL(file);
});

// load saved bg
if(localStorage.getItem("bgImage")) {
    document.body.style.backgroundImage =
        `url(${localStorage.getItem("bgImage")})`;
}

// --- DARK MODE ---
document.getElementById("darkBtn").onclick = function(){
    document.body.classList.toggle("dark");
    playClick();

    this.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// --- PROFILE POPUP ---
const profilePopup = document.getElementById("profilePopup");
document.getElementById("openProfile").onclick = () => {
    profilePopup.style.display = "flex";
    playClick();
};

document.getElementById("closeProfile").onclick = () => {
    profilePopup.style.display = "none";
};

// tampilkan username
document.getElementById("profileUser").textContent =
    localStorage.getItem("username");

// upload foto profil
document.getElementById("pfpUpload").addEventListener("change", function(){
    let file = this.files[0];
    let reader = new FileReader();

    reader.onload = () => {
        document.getElementById("profilePic").src = reader.result;
        localStorage.setItem("pfpImage", reader.result);
    }
    reader.readAsDataURL(file);
});

// load pfp
if(localStorage.getItem("pfpImage")) {
    document.getElementById("profilePic").src =
        localStorage.getItem("pfpImage");
}

// --- LOGOUT ---
document.getElementById("logoutBtn").onclick = () => {
    playClick();
    alert("Logout berhasil!");
    window.location = "index.html";
};