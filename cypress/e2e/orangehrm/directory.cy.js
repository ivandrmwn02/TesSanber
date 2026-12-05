import directoryAction from '../../support/actions/directoryAction'
import directoryAssertion from '../../support/assertions/directoryAssertion'
import { interceptListKaryawan, interceptAutocompleteKaryawan } from '../../support/intercepts/directoryIntercept'
import directoryData from '../../support/data/directoryData'

describe('Fitur Directory', () => {
  beforeEach(() => {
    cy.login()
    interceptListKaryawan()
    interceptAutocompleteKaryawan()
    directoryAction.openDirectory()
    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
  })

  it('TC-DIR-01 - Membuka menu Directory', () => {
    directoryAssertion.verifyHalamanDirectory(directoryData.urlDirectory)
    directoryAssertion.verifyFilterTampil(directoryData.labelEmployeeName)
    directoryAssertion.verifyFilterTampil(directoryData.labelJobTitle)
    directoryAssertion.verifyFilterTampil(directoryData.labelLocation)
    directoryAssertion.verifyRecordsFound(directoryData.textRecords)
  })

  it('TC-DIR-02 - Mencari karyawan valid lewat autocomplete', () => {
    directoryAction.inputEmployeeName(directoryData.namaKaryawan)
    cy.wait('@getHints').its('response.statusCode').should('eq', 200)
    directoryAction.pilihNamaDariDropdown(directoryData.namaKaryawan)
    directoryAction.clickSearch()

    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyKartuBerisi(directoryData.namaKaryawan)
    directoryAssertion.verifyRecordsFound(directoryData.textRecords)
  })

  it('TC-DIR-03 - Autocomplete menampilkan hint nama', () => {
    directoryAction.inputEmployeeName(directoryData.namaKaryawan)

    cy.wait('@getHints').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyDropdownBerisi(directoryData.namaKaryawan)
  })

  it('TC-DIR-04 - Mencari nama karyawan yang tidak ada', () => {
    directoryAction.inputEmployeeName(directoryData.namaTidakAda)

    cy.wait('@getHints').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyDropdownBerisi(directoryData.textNoRecords)
  })

  it('TC-DIR-05 - Mencari dengan karakter spesial', () => {
    directoryAction.inputEmployeeName(directoryData.karakterSpesial)

    cy.wait('@getHints').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyDropdownBerisi(directoryData.textNoRecords)
  })

  it('TC-DIR-07 - Tombol Reset mengosongkan filter', () => {
    directoryAction.inputEmployeeName(directoryData.namaKaryawan)
    cy.wait('@getHints').its('response.statusCode').should('eq', 200)
    directoryAction.pilihNamaDariDropdown(directoryData.namaKaryawan)
    directoryAction.clickSearch()
    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
    directoryAction.clickReset()

    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyEmployeeNameKosong()
    directoryAssertion.verifyRecordsFound(directoryData.textRecords)
  })

  it('TC-DIR-08 - Filter berdasarkan Job Title', () => {
    directoryAction.pilihJobTitle(directoryData.jobTitle)
    directoryAction.clickSearch()

    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyUrlRequestMengandung('@getEmployees', directoryData.paramJobTitle)
    directoryAssertion.verifyKartuBerisi(directoryData.jobTitle)
  })

  it('TC-DIR-11 - Filter berdasarkan Location', () => {
    directoryAction.pilihLocation(directoryData.location)
    directoryAction.clickSearch()

    cy.wait('@getEmployees').its('response.statusCode').should('eq', 200)
    directoryAssertion.verifyUrlRequestMengandung('@getEmployees', directoryData.paramLocation)
    directoryAssertion.verifyRecordsFound(directoryData.textRecords)
  })
})
