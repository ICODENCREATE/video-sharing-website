function isValidUser(username) {
  if (username.length < 3) return false;

  const firstChar = username.charAt(0);
  if (
    !(
      (firstChar >= "A" && firstChar <= "Z") ||
      (firstChar >= "a" && firstChar <= "z")
    )
  ) {
    return false;
  }

  for (let i = 0; i < username.length; i++) {
    const c = username.charAt(i);
    const isLetter = (c >= "A" && c <= "Z") || (c >= "a" && c <= "z");
    const isDigit = c >= "0" && c <= "9";
    if (!isLetter && !isDigit) return false;
  }

  return true;
}

function isValidEmail(email) {
  return email.includes("@") && email.includes(".") && email.length >= 5;
}

function isValidPassword(password) {
  if (password.length < 8) return false;

  let hasUppercase = false;
  let hasDigit = false;
  let hasSpecial = false;

  const specialChars = "/*-+!@#$^&~[]";

  for (let i = 0; i < password.length; i++) {
    const c = password.charAt(i);

    if (c >= "A" && c <= "Z") hasUppercase = true;
    else if (c >= "0" && c <= "9") hasDigit = true;
    else if (specialChars.includes(c)) hasSpecial = true;
  }

  return hasUppercase && hasDigit && hasSpecial;
}

function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword;
}

var usernameField = document.getElementById("username");
var emailField = document.getElementById("email address");
var passwordField = document.getElementById("password");
var confirmPasswordField = document.getElementById("confirm password");
var regForm = document.getElementById("reg-form");

if (usernameField) {
  usernameField.addEventListener("input", function (e) {
    const username = e.target.value.trim();
    const ruleBox = document.getElementById("username-rules");
    const ruleLength = document.getElementById("rule-username-length");
    const ruleStart = document.getElementById("rule-username-start");
    const ruleAlphanumeric = document.getElementById(
      "rule-username-alphanumeric"
    );

    const isLongEnough = username.length >= 3;
    const startsWithLetter = /^[a-zA-Z]/.test(username);
    const isAlphanumeric = /^[a-zA-Z0-9]+$/.test(username);

    // Show rule box if input is not empty
    if (username !== "") ruleBox.style.display = "block";

    ruleLength.textContent = `${
      isLongEnough ? "✅" : "❌"
    } Username must be at least 3 characters.`;
    ruleStart.textContent = `${
      startsWithLetter ? "✅" : "❌"
    } Must begin with a letter (A–Z or a–z).`;
    ruleAlphanumeric.textContent = `${
      isAlphanumeric ? "✅" : "❌"
    } Must contain only letters and digits (no symbols or spaces).`;

    if (isLongEnough && startsWithLetter && isAlphanumeric) {
      usernameField.classList.add("valid");
      usernameField.classList.remove("invalid");
      ruleBox.style.display = "none"; // ✅ Hide rules when all passed
    } else {
      usernameField.classList.remove("valid");
      usernameField.classList.add("invalid");
    }
  });
}

if (emailField) {
  emailField.addEventListener("input", function (e) {
    var email = e.target.value.trim();
    if (isValidEmail(email)) {
      emailField.classList.remove("invalid");
      emailField.classList.add("valid");
    } else {
      emailField.classList.add("invalid");
      emailField.classList.remove("valid");
    }
  });
}

if (passwordField) {
  passwordField.addEventListener("input", function (e) {
    const password = e.target.value;
    const ruleBox = document.getElementById("password-rules");
    const ruleLength = document.getElementById("rule-length");
    const ruleNumber = document.getElementById("rule-number");
    const ruleUppercase = document.getElementById("rule-uppercase");
    const ruleSpecial = document.getElementById("rule-special");

    const hasLength = password.length >= 8;
    const hasNumber = /\d/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecial = /[/*\-+!@#$^&~\[\]]/.test(password);

    // Show rule box only when typing
    if (password !== "") ruleBox.style.display = "block";

    ruleLength.textContent = `${
      hasLength ? "✅" : "❌"
    } Passwords must have at least 8 characters.`;
    ruleNumber.textContent = `${
      hasNumber ? "✅" : "❌"
    } Passwords must have at least 1 number.`;
    ruleUppercase.textContent = `${
      hasUppercase ? "✅" : "❌"
    } Passwords must have at least 1 uppercase letter.`;
    ruleSpecial.textContent = `${
      hasSpecial ? "✅" : "❌"
    } Passwords must have at least 1 special character (! * - + / $ % & @ ^ ~ [ ]).`;

    if (hasLength && hasNumber && hasUppercase && hasSpecial) {
      passwordField.classList.add("valid");
      passwordField.classList.remove("invalid");
      ruleBox.style.display = "none"; // ✅ Hide rules when all passed
    } else {
      passwordField.classList.remove("valid");
      passwordField.classList.add("invalid");
    }
  });
}

if (confirmPasswordField) {
  confirmPasswordField.addEventListener("input", function (e) {
    var confirmPassword = e.target.value;
    var password = passwordField.value;
    if (password !== "") {
      if (passwordsMatch(password, confirmPassword)) {
        confirmPasswordField.classList.remove("invalid");
        confirmPasswordField.classList.add("valid");
      } else {
        confirmPasswordField.classList.add("invalid");
        confirmPasswordField.classList.remove("valid");
      }
    }
  });
}

regForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = usernameField.value.trim();
  const password = passwordField.value;
  const confirmPassword = confirmPasswordField.value;

  if (!isValidUser(username)) {
    alert(
      "Invalid username, please make sure that the username begins with a character and contains 3 or more alphanumeric characters."
    );
  } else if (!isValidPassword(password)) {
    alert(
      'Invalid password, please make sure that the password contains 8 or more characters, atleast 1 uppercase letter and a number, and 1 of the following special characters "/ * - + ! @ # $ ^ & ~ [ ]".'
    );
  } else if (!passwordsMatch(password, confirmPassword)) {
    alert("Please make sure that both the passwords match.");
  } else {
    regForm.submit();
  }
});
