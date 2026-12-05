import directoryData from '../data/directoryData'

class DirectoryAction {
  get menuDirectory() {
    return cy.contains('.oxd-main-menu-item', directoryData.menu)
  }

  get employeeNameInput() {
    return cy.get('input[placeholder="Type for hints..."]')
  }

  get jobTitleDropdown() {
    return cy.get('.oxd-select-text').eq(0)
  }

  get locationDropdown() {
    return cy.get('.oxd-select-text').eq(1)
  }

  get searchButton() {
    return cy.get('button[type="submit"]')
  }

  get resetButton() {
    return cy.get('button[type="reset"]')
  }

  openDirectory() {
    cy.visit(directoryData.urlDashboard)
    this.menuDirectory.click()
  }

  inputEmployeeName(nama) {
    this.employeeNameInput.type(nama)
  }

  pilihNamaDariDropdown(nama) {
    cy.contains('.oxd-autocomplete-option', nama).click()
  }

  pilihJobTitle(jobTitle) {
    this.jobTitleDropdown.click()
    cy.contains('.oxd-select-option', jobTitle).click()
  }

  pilihLocation(location) {
    this.locationDropdown.click()
    cy.contains('.oxd-select-option', location).click()
  }

  clickSearch() {
    this.searchButton.click()
  }

  clickReset() {
    this.resetButton.click()
  }
}

export default new DirectoryAction()
