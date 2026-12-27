function sendJson(url, data, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }
  return fetch(url, { method: "POST", headers: headers, body: JSON.stringify(data) })
    .then(function (response) {
      return response.json().then(function (body) {
        return { status: response.status, data: body };
      });
    });
}

const authLink = document.getElementById("auth-link");
if (localStorage.getItem("token") && authLink) {
  authLink.textContent = "Logout (" + localStorage.getItem("userName") + ")";
  authLink.href = "#";
  authLink.addEventListener("click", function (event) {
    event.preventDefault();
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    window.location.href = "index.html";
  });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const message = document.getElementById("login-message");
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    sendJson("/api/auth/login", { email: email, password: password })
      .then(function (result) {
        if (result.status === 200) {
          localStorage.setItem("token", result.data.token);
          localStorage.setItem("userName", result.data.user.name);
          window.location.href = "index.html";
        } else {
          message.innerHTML = '<div class="alert alert-danger">' + result.data.error + "</div>";
        }
      })
      .catch(function () {
        message.innerHTML = '<div class="alert alert-danger">Could not reach the server.</div>';
      });
  });
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const message = document.getElementById("register-message");
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;

    sendJson("/api/auth/register", { name: name, email: email, password: password })
      .then(function (result) {
        if (result.status === 201) {
          window.location.href = "login.html";
        } else {
          message.innerHTML = '<div class="alert alert-danger">' + result.data.error + "</div>";
        }
      })
      .catch(function () {
        message.innerHTML = '<div class="alert alert-danger">Could not reach the server.</div>';
      });
  });
}
