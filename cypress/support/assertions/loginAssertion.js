class LoginAssertion {
  verifyDashboardDisplayed(url, judul) {
    cy.url().should('include', url)
    cy.get('.oxd-topbar-header-breadcrumb h6').should('have.text', judul)
  }

  verifyInvalidCredentialsMessage(pesan) {
    cy.get('.oxd-alert-content-text').should('be.visible').and('have.text', pesan)
  }

  verifyMasihDiHalamanLogin(url) {
    cy.url().should('include', url)
  }

  verifyRequiredMessage(pesan) {
    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain', pesan)
  }

  verifyJumlahRequired(jumlah) {
    cy.get('.oxd-input-field-error-message').should('have.length', jumlah)
  }

  verifyResetPasswordPage(url, judul) {
    cy.url().should('include', url)
    cy.get('.orangehrm-forgot-password-title').should('have.text', judul)
  }

  verifyRequestTidakTerkirim(alias) {
    cy.get(alias + '.all').should('have.length', 0)
  }
}

export default new LoginAssertion()
