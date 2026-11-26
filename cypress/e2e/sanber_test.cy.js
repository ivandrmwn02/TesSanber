describe('Login - Swag Labs', () => {
  it('TC01 - Login dengan username valid & password valid', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[id="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory.html')
    cy.get('[data-test="title"]').should('have.text', 'Products')
  })

  it('TC02 - Login dengan username invalid & password valid', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('invalid_user')
    cy.get('[id="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.url().should('not.include', '/inventory.html')
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('have.text', 'Epic sadface: Username and password do not match any user in this service')
  })

  it('TC03 - Login dengan username invalid & password invalid', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('invalid_user')
    cy.get('[id="password"]').type('secret_password')
    cy.get('[data-test="login-button"]').click()

    cy.url().should('not.include', '/inventory.html')
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('have.text', 'Epic sadface: Username and password do not match any user in this service')
  })

})
