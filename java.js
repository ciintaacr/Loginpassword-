// Username dan password yang benar
const validUsername = "Angguun";
const validPassword = "26februari";

function login(event) {
  event.preventDefault(); // Supaya halaman tidak refresh

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-message");

  if (username === validUsername && password === validPassword) {
    // Simpan status login
    localStorage.setItem("isLoggedIn", "true");
    // Arahkan ke halaman home
    window.location.href = "home.html";
  } else {
    errorMsg.textContent = "Username atau password salah!";
  }
}