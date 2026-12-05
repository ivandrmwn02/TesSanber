import recruitmentData from '../data/recruitmentData'

class RecruitmentAction {
  get menuRecruitment() {
    return cy.contains('.oxd-main-menu-item', recruitmentData.menu)
  }

  get jobTitleDropdown() {
    return cy.get('.oxd-select-text').eq(0)
  }

  get statusDropdown() {
    return cy.get('.oxd-select-text').eq(3)
  }

  get candidateNameInput() {
    return cy.get('input[placeholder="Type for hints..."]')
  }

  get searchButton() {
    return cy.get('button[type="submit"]')
  }

  get barisPertama() {
    return cy.get('.oxd-table-card').first()
  }

  openRecruitment() {
    cy.visit(recruitmentData.urlDashboard)
    this.menuRecruitment.click()
  }

  clickJobTitleDropdown() {
    this.jobTitleDropdown.click()
  }

  clickStatusDropdown() {
    this.statusDropdown.click()
  }

  pilihJobTitle(jobTitle) {
    this.jobTitleDropdown.click()
    cy.contains('.oxd-select-option', jobTitle).click()
  }

  inputCandidateName(nama) {
    this.candidateNameInput.type(nama)
  }

  pilihNamaDariDropdown(nama) {
    cy.contains('.oxd-autocomplete-option', nama).click()
  }

  clickSearch() {
    this.searchButton.click()
  }

  clickIkonMata() {
    this.barisPertama.find('.bi-eye-fill').click()
  }

  clickIkonSampah() {
    this.barisPertama.find('.bi-trash').click()
  }

  clickNoCancel() {
    cy.contains('button', recruitmentData.tombolCancel).click()
  }
}

export default new RecruitmentAction()
