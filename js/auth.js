let isSignup = true;

const form = document.getElementById("authForm");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const nameInput = document.getElementById("name");
const nameLabel = document.getElementById("nameLabel");
const submitBtn = document.getElementById("submitBtn");
const toggleBtn = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", () => {
  isSignup = !isSignup;

  if (isSignup) {
    formTitle.innerText = "Join Us";
    formSubtitle.innerText = "Start your journey to inner peace";
    nameInput.style.display = "block";
    nameLabel.style.display = "block";
    submitBtn.innerText = "Create Account";
    toggleText.innerText = "Already have an account?";
    toggleBtn.innerText = "Sign in";
  } else {
    formTitle.innerText = "Welcome Back";
    formSubtitle.innerText = "Sign in to continue your journey";
    nameInput.style.display = "none";
    nameLabel.style.display = "none";
    submitBtn.innerText = "Sign In";
    toggleText.innerText = "New here?";
    toggleBtn.innerText = "Create account";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (isSignup) {
    const name = nameInput.value;

    if (!name) {
      alert("Please enter your name");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("mindfulAccount", JSON.stringify(user));
localStorage.setItem("currentUser", JSON.stringify(user));
window.location.href = "dashboard.html";


  } else {
 const storedUser = JSON.parse(localStorage.getItem("mindfulAccount"));


    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
        localStorage.setItem("currentUser", JSON.stringify(storedUser));

      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password");
    }
  }
});
