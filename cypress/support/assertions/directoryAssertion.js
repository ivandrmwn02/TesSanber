class DirectoryAssertion {
  verifyHalamanDirectory(url) {
    cy.url().should('include', url)
  }

  verifyFilterTampil(label) {
    cy.contains('.oxd-label', label).should('be.visible')
  }

  verifyRecordsFound(text) {
    cy.get('.orangehrm-horizontal-padding .oxd-text--span').should('contain', text)
  }

  verifyDropdownBerisi(text) {
    cy.get('.oxd-autocomplete-dropdown').should('be.visible').and('contain', text)
  }

  verifyKartuBerisi(text) {
    cy.get('.orangehrm-directory-card').should('be.visible').and('contain', text)
  }

  verifyEmployeeNameKosong() {
    cy.get('input[placeholder="Type for hints..."]').should('have.value', '')
  }

  verifyUrlRequestMengandung(alias, param) {
    cy.get(alias).its('request.url').should('include', param)
  }
}

export default new DirectoryAssertion()
