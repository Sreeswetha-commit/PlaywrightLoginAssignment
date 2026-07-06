const loginData = {
  validLogin: {
    username: "standard_user",
    password: "secret_sauce"
  },

  invalidPassword: {
    username: "standard_user",
    password: "wrongpassword"
  },

  invalidUsername: {
    username: "invalid_user",
    password: "secret_sauce"
  },

  emptyCredentials: {
    username: "",
    password: ""
  },

  usernameOnly: {
    username: "standard_user",
    password: ""
  },

  passwordOnly: {
    username: "",
    password: "secret_sauce"
  }
};

module.exports = { loginData };