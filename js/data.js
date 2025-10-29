let defaultData = {
  users: {
    admin: {
      details: {
        userName: 'admin',
        firstName: 'admin',
        lastName: 'admin',
        email: 'admin@notewords.com',
        password: 'admin'
      },
      previousPasswords: ['admin'],
      notes: []
    }
  }, 
  settings: {
    scoreWeights: {
      lower: 2,
      upper: 3,
      number: 1,
      special: 5,
      extended: 10,
      unique: 7
    },
    ratings: [
      {
        name: "Very Weak",
        threshold: 500
      }, 
      {
        name: "Weak",
        threshold: 1000
      }, 
      {
        name: "Medium",
        threshold: 1500
      }, 
      {
        name: "Strong",
        threshold: 2000
      }, 
      {
        name: "Very Strong",
        threshold: 2500
      }, 
    ]
  }
}

let appData = {}

function initData() {
  let storedAppDataString = localStorage.getItem("appData")
  if (storedAppDataString != null) {
    appData = JSON.parse(storedAppDataString)
  } else {
    appData = JSON.parse(JSON.stringify(defaultData))
  }
  if (typeof appData.loggedInUser !== 'undefined') {
    logInUser(appData.loggedInUser)
  }


  
  //TODO: Move elsewhere
  if (typeof appData.loggedInUser !== 'undefined') {
    let adminLinkContainer = document.getElementById("admin-link-container")
    if (adminLinkContainer != null && appData.loggedInUser.details.userName == 'admin') {
        adminLinkContainer.style.display = 'block'
    }

    let firstNameInput = document.getElementById("first-name-input")
    let lastNameInput = document.getElementById("last-name-input")
    let emailInput = document.getElementById("email-input")

    if (firstNameInput != null) {
      firstNameInput.value = appData.loggedInUser.details.firstName
    }
    if (lastNameInput != null) {
      lastNameInput.value = appData.loggedInUser.details.lastName
    }
    if (emailInput != null) {
      emailInput.value = appData.loggedInUser.details.email
    }
  }
}

function saveData() {
  localStorage.setItem("appData", JSON.stringify(appData))
}

function logInByForm() {
  let username = document.getElementById("login-username").value
  let password = document.getElementById("login-password").value
  let user = appData.users[username]
  if (typeof user !== 'undefined' && user.details.password == password) {
    logInUser(user)
  }
}

function logInUser(user) {
  appData.loggedInUser = JSON.parse(JSON.stringify(user))
  saveData()
  loggedInOutRedirect()
}

function loggedInOutRedirect() {
  let isLoggedIn = (typeof appData.loggedInUser !== 'undefined')
  if (isLoggedIn) {
    if (appData.loggedInUser.userName != "admin" && window.location.href.includes("admin") || window.location.href.includes("landing")) {
      window.location.href = "home.html"
    }
  } else {
    if (window.location.href.includes("home") || window.location.href.includes("account") || window.location.href.includes("admin")) {
      window.location.href = "landing.html"
    }
  }
}

function logout() {
  if (typeof appData.loggedInUser !== 'undefined') {
    delete appData.loggedInUser
    saveData()
    loggedInOutRedirect()
  }
}

function signUpForm() {
  let usernameInput = document.getElementById("username-input")
  let firstNameInput = document.getElementById("first-name-input")
  let lastNameInput = document.getElementById("last-name-input")
  let emailInput = document.getElementById("email-input")
  let passwordInput = document.getElementById("password-input-1")

  let signupIssues = ""
  if (usernameInput.value == '') {
    signupIssues += "Username cannot be blank.<br>"
  }
  if (firstNameInput.value == '') {
    signupIssues += "First name cannot be blank.<br>"
  }
  if (lastNameInput.value == '') {
    signupIssues += "Last name cannot be blank.<br>"
  }
  if (emailInput.value == '') {
    signupIssues += "Email cannot be blank.<br>"
  }

  for (let user of Object.values(appData.users)) {
    if (user.details.userName == usernameInput.value) {
      signupIssues += "Username is already in use.<br>"
    }
    if (user.details.email == emailInput.value) {
      signupIssues += "Email is already in use.<br>"
    }
  }

  if (signupIssues.length > 0) {
    document.getElementById("signup-check-output").innerHTML = signupIssues
    return
  }

  let newUser = {}
  newUser.details = {}
  newUser.details.userName = usernameInput.value
  newUser.details.firstName = firstNameInput.value
  newUser.details.lastName = lastNameInput.value
  newUser.details.email = emailInput.value
  newUser.details.password = passwordInput.value
  newUser.previousPasswords = [passwordInput.value]

  appData.users[usernameInput.value] = newUser
  saveData()
  logInUser(newUser)

}

function changeDetails() {
  let firstNameInput = document.getElementById("first-name-input")
  let lastNameInput = document.getElementById("last-name-input")
  let emailInput = document.getElementById("email-input")

  let changeDetailsIssues = ""
  if (firstNameInput.value == '') {
    changeDetailsIssues += "First name cannot be blank.<br>"
  }
  if (lastNameInput.value == '') {
    changeDetailsIssues += "Last name cannot be blank.<br>"
  }
  if (emailInput.value == '') {
    changeDetailsIssues += "Email cannot be blank.<br>"
  }

  for (let user of Object.values(appData.users)) {
    if (user.details.email == emailInput.value && appData.loggedInUser.details.email != emailInput.value) {
      changeDetailsIssues += "Email is already in use.<br>"
    }
  }

  document.getElementById("change-details-check-output").innerHTML = changeDetailsIssues
  if (changeDetailsIssues.length > 0) {
    return
  }

  appData.loggedInUser.details.firstName = firstNameInput.value
  appData.loggedInUser.details.lastName = lastNameInput.value
  appData.loggedInUser.details.email = emailInput.value

  appData.users[appData.loggedInUser.details.userName] = JSON.parse(JSON.stringify(appData.loggedInUser))
  saveData()
}

function changePassword() {
  let passwordInput1 = document.getElementById("password-input-1")
  let passwordInput2 = document.getElementById("password-input-2")
  if (appData.loggedInUser.previousPasswords.includes(passwordInput1.value)) {
    document.getElementById("save-password-check-output").innerHTML = "Cannot be a previous password."
    return
  }

  appData.loggedInUser.details.password = passwordInput1.value
  appData.loggedInUser.previousPasswords.push(passwordInput1.value)
  appData.users[appData.loggedInUser.details.userName] = JSON.parse(JSON.stringify(appData.loggedInUser))
  saveData()

  passwordInput1.value = ''
  passwordInput2.value = ''

  clearChecksDisplay()

  document.getElementById("strong-pwd").style.display = "none"
  document.getElementById("moderate-pwd").style.display = "none"
  document.getElementById("weak-pwd").style.display = "none"
}
