import loginData from './data/loginData'

Cypress.Commands.add('login', () => {
  cy.session('admin', () => {
    cy.visit(loginData.urlLogin)
    cy.get('input[name="username"]').type(loginData.usernameValid)
    cy.get('input[name="password"]').type(loginData.passwordValid)
    cy.get('button[type="submit"]').click()
    cy.url().should('include', loginData.urlDashboard)
  })
})
