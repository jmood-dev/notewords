function checkPasswordInput() {
  let passwordInput1 = document.getElementById("password-input-1")
  let pwd = passwordInput1.value

  // check: password is empty or null
  if (!pwd) {
    document.getElementById("invalid-pwd-alert").style.display = "block"
    document.getElementById("password-check-results").style.display = "none"
    return {requirementsMet:false, score:0}
  }
  document.getElementById("invalid-pwd-alert").style.display = "none"
  document.getElementById("password-check-results").style.display = "block"

  let scoreComponents = {
    lower: 0,
    upper: 0,
    number: 0,
    special: 0,
    extended: 0,
    unique: 0
  }
  let scoreWeights = {
    lower: 2,
    upper: 3,
    number: 1,
    special: 5,
    extended: 10,
    unique: 7
  }

  // check: minimum length should be 8 characters
  if (pwd.length >= 8) {
    document.getElementById("length-check").innerText = '✅'
    document.getElementById("length-check-container").classList.add("list-group-item-success")
    document.getElementById("length-check-container").classList.remove("list-group-item-danger")
  } else {
    document.getElementById("length-check").innerText = '⚠️'
    document.getElementById("length-check-container").classList.add("list-group-item-danger")
    document.getElementById("length-check-container").classList.remove("list-group-item-success")
  }

  let passwordForScoring = getPasswordForScoring()

  let containsUppercase = false
  let containsLowercase = false
  let containsNumber = false
  let hasSpecialChar = false
  let hasControlChar = false
  let uniqueChars = ""
  for (let i = 0; i < pwd.length; i++) {
    let char = pwd[i]
    if (char >= 'A' && char <= 'Z') {
      containsUppercase = true
    } else if (char >= '0' && char <= '9') {
      containsNumber = true
    } else if (char >= 'a' && char <= 'z') {
      containsLowercase = true
    } else if (char >= ' ' && char <= '~') {
      hasSpecialChar = true
    } else if (char <= String.fromCharCode(31) || char == String.fromCharCode(127)) {
      hasControlChar = true
    }
  }

  for (let i = 0; i < passwordForScoring.length; i++) {
    let char = passwordForScoring[i]
    if (char >= 'A' && char <= 'Z') {
      scoreComponents.upper++
    } else if (char >= '0' && char <= '9') {
      scoreComponents.number++
    } else if (char >= 'a' && char <= 'z') {
      scoreComponents.lower++
    } else if (char >= ' ' && char <= '~') {
      scoreComponents.special++
    } else if (char >= String.fromCharCode(128)) {
      scoreComponents.extended++
    }
    if (!uniqueChars.includes(char)) {
      uniqueChars += char
    }
  }
  scoreComponents.unique = uniqueChars.length

  if (containsNumber) {
    console.log("At least one number ✅")
    document.getElementById("number-check").innerText = '✅'
    document.getElementById("number-check-container").classList.add("list-group-item-success")
    document.getElementById("number-check-container").classList.remove("list-group-item-danger")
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
  } else {
    console.log("At least one special character ⚠️")
    document.getElementById("special-char-check").innerText = '⚠️'
    document.getElementById("special-char-check-container").classList.add("list-group-item-danger")
    document.getElementById("special-char-check-container").classList.remove("list-group-item-success")
  }

  let isEasyPassword = commonPasswords.includes(pwd.toLowerCase())
  if (!isEasyPassword) {
    document.getElementById("easy-check").innerText = '✅'
    document.getElementById("easy-check-container").classList.add("list-group-item-success")
    document.getElementById("easy-check-container").classList.remove("list-group-item-danger")
  } else {
    document.getElementById("easy-check").innerText = '⚠️'
    document.getElementById("easy-check-container").classList.add("list-group-item-danger")
    document.getElementById("easy-check-container").classList.remove("list-group-item-success")
  }

  let isSimilarToPreviousPassword = false
  if (appData.loggedInUser != null) {
    let similarityThreshold = 0.7
    for (let savedPassword of appData.loggedInUser.previousPasswords) {
      let similarSubstringLength = Math.floor(savedPassword.length * similarityThreshold)
      for (let i = 0; i < savedPassword.length - similarSubstringLength + 1; i++) {
        let substring = savedPassword.slice(i, similarSubstringLength + i)
        if (pwd.indexOf(substring) >= 0) {
          isSimilarToPreviousPassword = true
        }
      }
    }
  }

  
  if (!isSimilarToPreviousPassword) {
    document.getElementById("previous-check").innerText = '✅'
    document.getElementById("previous-check-container").classList.add("list-group-item-success")
    document.getElementById("previous-check-container").classList.remove("list-group-item-danger")
  } else {
    document.getElementById("previous-check").innerText = '⚠️'
    document.getElementById("previous-check-container").classList.add("list-group-item-danger")
    document.getElementById("previous-check-container").classList.remove("list-group-item-success")
  }

  if (hasControlChar) {
    document.getElementById("control-char-alert").style.display = 'block'
  } else {
    document.getElementById("control-char-alert").style.display = 'none'
  }

  let score = 0
  for (let key of Object.keys(scoreComponents)) {
    score += scoreComponents[key] * scoreWeights[key]
  }
  score *= passwordForScoring.length

  if (score >= 2000) {
    document.getElementById("strong-pwd").style.display = "block"
    document.getElementById("moderate-pwd").style.display = "none"
    document.getElementById("weak-pwd").style.display = "none"
  } else if (score >= 1000) {
    document.getElementById("strong-pwd").style.display = "none"
    document.getElementById("moderate-pwd").style.display = "block"
    document.getElementById("weak-pwd").style.display = "none"
  } else {
    document.getElementById("strong-pwd").style.display = "none"
    document.getElementById("moderate-pwd").style.display = "none"
    document.getElementById("weak-pwd").style.display = "block"
  }

  let passwordsMatch = checkPasswordsMatch()
  let requirementsMet = passwordsMatch && containsUppercase && containsLowercase && containsNumber && hasSpecialChar && !hasControlChar && !isEasyPassword && !isSimilarToPreviousPassword && pwd.length >= 8

  let saveButton = document.getElementById("sign-up-button")
  if (saveButton == null) {
    saveButton = document.getElementById("change-password-button")
  }
  saveButton.disabled = !requirementsMet

  return {
    requirementsMet: requirementsMet,
    score: score
  }

}

let savedPasswords = []
function savePassword() {
  let checkResults = checkPasswordInput()
  if (!checkResults.requirementsMet) {
    return
  }
  let passwordInput1 = document.getElementById("password-input-1")
  let pwd = passwordInput1.value
  savedPasswords.push(pwd)

  let passwordInput2 = document.getElementById("password-input-2")
  let saveButton = document.getElementById("password-save-button")
  passwordInput1.value = ''
  passwordInput2.value = ''  
  saveButton.disabled = true
  clearChecksDisplay()

  document.getElementById("strong-pwd").style.display = "none"
  document.getElementById("moderate-pwd").style.display = "none"
  document.getElementById("weak-pwd").style.display = "none"
  
}

let password1Visible = false
let password2Visible = false
function toggleVisiblePassword1() {
  let visibleSpan = document.getElementById("password-visible-span-1")
  let passwordInput = document.getElementById("password-input-1")

  toggleVisiblePassword(visibleSpan, passwordInput, password1Visible)
  
  password1Visible = !password1Visible
}

function toggleVisiblePassword2() {
  let visibleSpan = document.getElementById("password-visible-span-2")
  let passwordInput = document.getElementById("password-input-2")

  toggleVisiblePassword(visibleSpan, passwordInput, password2Visible)
  
  password2Visible = !password2Visible
}

function toggleVisiblePassword(visibleSpan, passwordInput, isVisible) {
  if (isVisible) {
    visibleSpan.textContent = 'Show'
    passwordInput.type = 'password'
  } else {
    visibleSpan.textContent = 'Hide'
    passwordInput.type = 'text'
  }
}

function checkPasswordsMatch() {
  let passwordInput1 = document.getElementById("password-input-1")
  let passwordInput2 = document.getElementById("password-input-2")
  let matchAlert = document.getElementById("passwords-dont-match-alert")

  if (passwordInput1.value == passwordInput2.value) {
    matchAlert.style.display = "none"
    return true
  } else {
    matchAlert.style.display = "block"
    return false
  }
}

function getPasswordForScoring() {
  let passwordInput1 = document.getElementById("password-input-1")
  let pwd = passwordInput1.value
  
  let indeciesToRemove = new Array(pwd.length).fill(false)
  
  for (let easyPassword of commonPasswords) {
    if (easyPassword.length > 3) {
      let index = pwd.toLowerCase().indexOf(easyPassword)
      if (index >= 0) {
        for (let i = index; i < easyPassword.length + index; i++) {
          indeciesToRemove[i] = true
        }
      }
    }
  }

  let pwdToReturn = ""
  for (let i = 0; i < pwd.length; i++) {
    if (!indeciesToRemove[i]) {
      pwdToReturn += pwd[i]
    }
  }

  return pwdToReturn
}

function clearChecksDisplay() {
  document.getElementById("length-check").innerText = ''
  document.getElementById("length-check-container").classList.remove("list-group-item-success")
  document.getElementById("length-check-container").classList.remove("list-group-item-danger")

  document.getElementById("number-check").innerText = ''
  document.getElementById("number-check-container").classList.remove("list-group-item-success")
  document.getElementById("number-check-container").classList.remove("list-group-item-danger")

  document.getElementById("uppercase-check").innerText = ''
  document.getElementById("uppercase-check-container").classList.remove("list-group-item-success")
  document.getElementById("uppercase-check-container").classList.remove("list-group-item-danger")

  document.getElementById("lowercase-check").innerText = ''
  document.getElementById("lowercase-check-container").classList.remove("list-group-item-success")
  document.getElementById("lowercase-check-container").classList.remove("list-group-item-danger")

  document.getElementById("special-char-check").innerText = ''
  document.getElementById("special-char-check-container").classList.remove("list-group-item-success")
  document.getElementById("special-char-check-container").classList.remove("list-group-item-danger")

  document.getElementById("easy-check").innerText = ''
  document.getElementById("easy-check-container").classList.remove("list-group-item-success")
  document.getElementById("easy-check-container").classList.remove("list-group-item-danger")

  document.getElementById("previous-check").innerText = ''
  document.getElementById("previous-check-container").classList.remove("list-group-item-success")
  document.getElementById("previous-check-container").classList.remove("list-group-item-danger")
}
