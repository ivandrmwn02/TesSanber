import loginData from '../data/loginData'

class LoginAction {
  get usernameInput() {
    return cy.get('input[name="username"]')
  }

  get passwordInput() {
    return cy.get('input[name="password"]')
  }

  get loginButton() {
    return cy.get('button[type="submit"]')
  }

  get forgotPasswordLink() {
    return cy.get('.orangehrm-login-forgot-header')
  }

  visit() {
    cy.visit(loginData.urlLogin)
  }

  inputUsername(username) {
    this.usernameInput.type(username)
  }

  inputPassword(password) {
    this.passwordInput.type(password)
  }

  inputPasswordLaluEnter(password) {
    this.passwordInput.type(password + '{enter}')
  }

  clickLogin() {
    this.loginButton.click()
  }

  clickForgotPassword() {
    this.forgotPasswordLink.click()
  }
}

export default new LoginAction()
