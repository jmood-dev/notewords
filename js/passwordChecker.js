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
  let reqComponents = {
    lower: 0,
    upper: 0,
    number: 0,
    special: 0,
    extended: 0,
    unique: 0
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

  let hasControlChar = false
  let uniqueChars = ""
  for (let i = 0; i < pwd.length; i++) {
    let char = pwd[i]
    if (char >= 'A' && char <= 'Z') {
      reqComponents.upper++
    } else if (char >= '0' && char <= '9') {
      reqComponents.number++
    } else if (char >= 'a' && char <= 'z') {
      reqComponents.lower++
    } else if (char >= ' ' && char <= '~') {
      reqComponents.special++
    } else if (char <= String.fromCharCode(31) || char == String.fromCharCode(127)) {
      hasControlChar = true
    } else if (char >= String.fromCharCode(128)) {
      reqComponents.extended++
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

  let requirementsMet = pwd.length >= appData.settings.requirements.length
  for (let reqKey of Object.keys(reqComponents)) {
    if (reqComponents[reqKey] >= appData.settings.requirements[reqKey]) {
      document.getElementById(reqKey + "-check").innerText = '✅'
      document.getElementById(reqKey + "-check-container").classList.add("list-group-item-success")
      document.getElementById(reqKey + "-check-container").classList.remove("list-group-item-danger")
    } else {
      requirementsMet = false
      document.getElementById(reqKey + "-check").innerText = '⚠️'
      document.getElementById(reqKey + "-check-container").classList.add("list-group-item-danger")
      document.getElementById(reqKey + "-check-container").classList.remove("list-group-item-success")
    }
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
    let similarityThreshold = appData.settings.requirements.similarity / 100
    for (let savedPassword of appData.loggedInUser.previousPasswords) {
      let similarSubstringLength = Math.max(Math.floor(savedPassword.length * similarityThreshold), 2)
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
    score += scoreComponents[key] * appData.settings.scoreWeights[key]
  }
  score *= passwordForScoring.length

  if (pwd.length > 0) {
    let strengthOutput = document.getElementById("pwd-strength-output")
    for (let strengthKey of Object.keys(appData.settings.strengths)) {
      let strength = appData.settings.strengths[strengthKey]
      if (score >= strength.threshold) {
        strengthOutput.innerHTML = `Your password is <b>${strength.name}</b>`
        for (let innerStrengthKey of Object.keys(appData.settings.strengths)) {
          strengthOutput.classList.remove(appData.settings.strengths[innerStrengthKey].colorClass)
        }
        strengthOutput.classList.add(appData.settings.strengths[strengthKey].colorClass)
        break
      }
    }
    strengthOutput.style.display = "block"
  } else {
    strengthOutput.style.display = "none"
  }



  let passwordsMatch = checkPasswordsMatch()
  requirementsMet = requirementsMet && passwordsMatch && !hasControlChar && !isEasyPassword && !isSimilarToPreviousPassword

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

  document.getElementById("pwd-strength-output").style.display = "none"
  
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

  for (let reqKey of Object.keys(appData.settings.requirements)) {
    if (document.getElementById(reqKey + "-check")) {
      document.getElementById(reqKey + "-check").innerText = ''
      document.getElementById(reqKey + "-check-container").classList.remove("list-group-item-success")
      document.getElementById(reqKey + "-check-container").classList.remove("list-group-item-danger")
    }
  }

  document.getElementById("easy-check").innerText = ''
  document.getElementById("easy-check-container").classList.remove("list-group-item-success")
  document.getElementById("easy-check-container").classList.remove("list-group-item-danger")

  document.getElementById("previous-check").innerText = ''
  document.getElementById("previous-check-container").classList.remove("list-group-item-success")
  document.getElementById("previous-check-container").classList.remove("list-group-item-danger")
}
