class RecruitmentAssertion {
  verifyHalamanCandidates(url) {
    cy.url().should('include', url)
  }

  verifyTabTampil(namaTab) {
    cy.contains('.oxd-topbar-body-nav-tab', namaTab).should('be.visible')
  }

  verifyFormFilterTampil() {
    cy.get('.oxd-table-filter').should('be.visible')
  }

  verifyTombolTampil(namaTombol) {
    cy.contains('button', namaTombol).should('be.visible')
  }

  verifyTabelTampil() {
    cy.get('.oxd-table').should('be.visible')
  }

  verifyRecordsFound(text) {
    cy.get('.orangehrm-horizontal-padding .oxd-text--span').should('contain', text)
  }

  verifyDropdownAdaIsinya() {
    cy.get('.oxd-select-option').should('have.length.greaterThan', 1)
  }

  verifyDropdownBerisi(text) {
    cy.get('.oxd-select-dropdown').should('contain', text)
  }

  verifyTabelBerisi(text) {
    cy.get('.oxd-table-card').should('contain', text)
  }

  verifyPesanInvalid(pesan) {
    cy.get('.oxd-input-field-error-message').should('be.visible').and('have.text', pesan)
  }

  verifyHalamanDetailKandidat(url) {
    cy.url().should('include', url)
  }

  verifyPopupHapusTampil(judul) {
    cy.get('.orangehrm-dialog-popup').should('be.visible').and('contain', judul)
  }

  verifyPopupHapusHilang() {
    cy.get('.orangehrm-dialog-popup').should('not.exist')
  }

  verifyTabelMasihAdaData() {
    cy.get('.oxd-table-card').should('have.length.greaterThan', 0)
  }

  verifyUrlRequestMengandung(alias, param) {
    cy.get(alias).its('request.url').should('include', param)
  }
}

export default new RecruitmentAssertion()
