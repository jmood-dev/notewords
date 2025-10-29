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
  if (window.location.href.includes("landing.html")) {
    loggedInRedirect()
  }
  
}

function loggedInRedirect() {
  //window.location.replace("home.html")
  window.location.href = "home.html"
}

function loggedOutRedirect() {
  //window.location.replace("landing.html")
  window.location.href = "landing.html"
}

function logout() {
  if (typeof appData.loggedInUser !== 'undefined') {
    delete appData.loggedInUser
    saveData()
    if (!window.location.href.includes("landing.html")) {
      loggedOutRedirect()
    }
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

  appData.users[usernameInput.value] = newUser
  saveData()
  logInUser(newUser)

}
