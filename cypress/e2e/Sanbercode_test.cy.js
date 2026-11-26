describe ("Verifikasi fungsi Login" , () => { 
    it ("TC-01 Login dengan username dan password yang valid", () => {
        cy.visit("https://www.saucedemo.com/")
        cy.get('[data-test="username"]').type("standard_user")
        cy.get("#password").type("secret_sauce")
       cy.get('[data-test="login-button"]').click()
       cy.url().should("include", "inventory")
    })
    it ("TC-02 Login dengan username dan password yang tidak valid", () => {
        cy.visit("https://www.saucedemo.com/")
        cy.get('[data-test="username"]').type("stanwdard_user")
        cy.get("#password").type("secret_sauce")
       cy.get('[data-test="login-button"]').click()
       cy.get('[data-test="error"]').should('include.text' ,'Epic sadface')
       //cy.url().should("not.include", "inventory")
       //hai
    })
})

