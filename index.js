function checkPasswordInput() {
  let passwordInput1 = document.getElementById("password-input-1")
  let pwd = passwordInput1.value

  // check: password is empty or null
  if (!pwd) {
    document.getElementById("invalid-pwd-alert").style.display = "block"
    document.getElementById("password-check-results").style.display = "none"
    return
  }
  document.getElementById("invalid-pwd-alert").style.display = "none"
  document.getElementById("password-check-results").style.display = "block"

  let score = 0

  // check: minimum length should be 8 characters
  if (pwd.length >= 8) {
    document.getElementById("length-check").innerText = '✅'
    document.getElementById("length-check-container").classList.add("list-group-item-success")
    document.getElementById("length-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    document.getElementById("length-check").innerText = '⚠️'
    document.getElementById("length-check-container").classList.add("list-group-item-danger")
    document.getElementById("length-check-container").classList.remove("list-group-item-success")
  }

  let containsUppercase = false
  let containsLowercase = false
  let containsNumber = false
  let hasSpecialChar = false
  for (let i = 0; i < pwd.length; i++) {
    let char = pwd[i]
    if (char >= 'A' && char <= 'Z') {
      containsUppercase = true
    }
    if (char >= '0' && char <= '9') {
      containsNumber = true
    }
    if (char >= 'a' && char <= 'z') {
      containsLowercase = true
    }
    if (char == '$' || char == '@' || char == '#') {
      hasSpecialChar = true
    }
  }

  if (containsNumber) {
    console.log("At least one number ✅")
    document.getElementById("number-check").innerText = '✅'
    document.getElementById("number-check-container").classList.add("list-group-item-success")
    document.getElementById("number-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    console.log("At least one number ⚠️")
    document.getElementById("number-check").innerText = '⚠️'
    document.getElementById("number-check-container").classList.add("list-group-item-danger")
    document.getElementById("number-check-container").classList.remove("list-group-item-success")
  }

  if (containsUppercase) {
    console.log("At least one uppercase letter ✅")
    document.getElementById("uppercase-check").innerText = '✅'
    document.getElementById("uppercase-check-container").classList.add("list-group-item-success")
    document.getElementById("uppercase-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    console.log("At least one uppercase letter ⚠️")
    document.getElementById("uppercase-check").innerText = '⚠️'
    document.getElementById("uppercase-check-container").classList.add("list-group-item-danger")
    document.getElementById("uppercase-check-container").classList.remove("list-group-item-success")
  }

  if (containsLowercase) {
    console.log("At least one lowercase letter ✅")
    document.getElementById("lowercase-check").innerText = '✅'
    document.getElementById("lowercase-check-container").classList.add("list-group-item-success")
    document.getElementById("lowercase-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    console.log("At least one lowercase letter ⚠️")
    document.getElementById("lowercase-check").innerText = '⚠️'
    document.getElementById("lowercase-check-container").classList.add("list-group-item-danger")
    document.getElementById("lowercase-check-container").classList.remove("list-group-item-success")
  }

  if (hasSpecialChar) {
    console.log("At least one special character ✅")
    document.getElementById("special-char-check").innerText = '✅'
    document.getElementById("special-char-check-container").classList.add("list-group-item-success")
    document.getElementById("special-char-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    console.log("At least one special character ⚠️")
    document.getElementById("special-char-check").innerText = '⚠️'
    document.getElementById("special-char-check-container").classList.add("list-group-item-danger")
    document.getElementById("special-char-check-container").classList.remove("list-group-item-success")
  }

  const easyPasswords = ['user123', 'admin123', 'password123', 'test123']
  if (!easyPasswords.includes(pwd)) {
    document.getElementById("easy-check").innerText = '✅'
    document.getElementById("easy-check-container").classList.add("list-group-item-success")
    document.getElementById("easy-check-container").classList.remove("list-group-item-danger")
    score++
  } else {
    document.getElementById("easy-check").innerText = '⚠️'
    document.getElementById("easy-check-container").classList.add("list-group-item-danger")
    document.getElementById("easy-check-container").classList.remove("list-group-item-success")
  }

  if (score >= 6) {
    document.getElementById("strong-pwd").style.display = "block"
    document.getElementById("moderate-pwd").style.display = "none"
    document.getElementById("weak-pwd").style.display = "none"
  } else if (score >= 4) {
    document.getElementById("strong-pwd").style.display = "none"
    document.getElementById("moderate-pwd").style.display = "block"
    document.getElementById("weak-pwd").style.display = "none"
  } else {
    document.getElementById("strong-pwd").style.display = "none"
    document.getElementById("moderate-pwd").style.display = "none"
    document.getElementById("weak-pwd").style.display = "block"
  }

}

let password1Visible = false
function toggleVisiblePassword1() {
  let visibleSpan = document.getElementById("password-visible-span-1")
  let passwordInput = document.getElementById("password-input-1")

  if (password1Visible) {
    visibleSpan.textContent = 'Show'
    passwordInput.type = 'password'
  } else {
    visibleSpan.textContent = 'Hide'
    passwordInput.type = 'text'
  }
  password1Visible = !password1Visible
  console.log(password1Visible)
}
