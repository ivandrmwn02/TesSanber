import recruitmentAction from '../../support/actions/recruitmentAction'
import recruitmentAssertion from '../../support/assertions/recruitmentAssertion'
import {
  interceptListKandidat,
  interceptAutocompleteKandidat,
  interceptJobTitle,
  interceptVacancy,
  interceptStatus,
  interceptDetailKandidat,
} from '../../support/intercepts/recruitmentIntercept'
import recruitmentData from '../../support/data/recruitmentData'

describe('Fitur Recruitment', () => {
  beforeEach(() => {
    cy.login()
    interceptListKandidat()
    interceptAutocompleteKandidat()
    interceptJobTitle()
    interceptVacancy()
    interceptStatus()
    recruitmentAction.openRecruitment()
    cy.wait('@getCandidates').its('response.statusCode').should('eq', 200)
  })

  it('TC-REC-001 - Membuka menu Recruitment', () => {
    cy.wait('@getJobTitles').its('response.statusCode').should('eq', 200)
    cy.wait('@getVacancies').its('response.statusCode').should('eq', 200)

    recruitmentAssertion.verifyHalamanCandidates(recruitmentData.urlCandidates)
    recruitmentAssertion.verifyTabTampil(recruitmentData.tabCandidates)
    recruitmentAssertion.verifyTabTampil(recruitmentData.tabVacancies)
    recruitmentAssertion.verifyFormFilterTampil()
    recruitmentAssertion.verifyTombolTampil(recruitmentData.tombolAdd)
    recruitmentAssertion.verifyTabelTampil()
    recruitmentAssertion.verifyRecordsFound(recruitmentData.textRecords)
  })

  it('TC-REC-002 - Filter berdasarkan Job Title', () => {
    cy.wait('@getJobTitles').its('response.statusCode').should('eq', 200)
    recruitmentAction.pilihJobTitle(recruitmentData.jobTitle)
    recruitmentAction.clickSearch()

    cy.wait('@getCandidates').its('response.statusCode').should('eq', 200)
    recruitmentAssertion.verifyUrlRequestMengandung('@getCandidates', recruitmentData.paramJobTitle)
    recruitmentAssertion.verifyRecordsFound(recruitmentData.textRecords)
  })

  it('TC-REC-003 - Dropdown Job Title menampilkan daftar', () => {
    cy.wait('@getJobTitles').its('response.statusCode').should('eq', 200)
    recruitmentAction.clickJobTitleDropdown()

    recruitmentAssertion.verifyDropdownAdaIsinya()
  })

  it('TC-REC-005 - Dropdown Status menampilkan daftar status', () => {
    cy.wait('@getStatuses').its('response.statusCode').should('eq', 200)
    recruitmentAction.clickStatusDropdown()

    recruitmentData.daftarStatus.forEach((status) => {
      recruitmentAssertion.verifyDropdownBerisi(status)
    })
  })

  it('TC-REC-007 - Mencari Candidate Name valid lewat autocomplete', () => {
    recruitmentAction.inputCandidateName(recruitmentData.namaKandidat)
    cy.wait('@getCandidateHints').its('response.statusCode').should('eq', 200)
    recruitmentAction.pilihNamaDariDropdown(recruitmentData.namaKandidat)
    recruitmentAction.clickSearch()

    cy.wait('@getCandidates').its('response.statusCode').should('eq', 200)
    recruitmentAssertion.verifyTabelBerisi(recruitmentData.namaKandidat)
  })

  it('TC-REC-008 - Candidate Name tidak valid tanpa memilih dropdown', () => {
    recruitmentAction.inputCandidateName(recruitmentData.namaKandidatSalah)
    cy.wait('@getCandidateHints').its('response.statusCode').should('eq', 200)
    recruitmentAction.clickSearch()

    recruitmentAssertion.verifyPesanInvalid(recruitmentData.pesanInvalid)
  })

  it('TC-REC-009 - Klik ikon mata membuka detail kandidat', () => {
    interceptDetailKandidat()
    recruitmentAction.clickIkonMata()

    cy.wait('@getCandidateDetail').its('response.statusCode').should('eq', 200)
    recruitmentAssertion.verifyHalamanDetailKandidat(recruitmentData.urlDetailKandidat)
  })

  it('TC-REC-011 - Klik ikon sampah lalu batal (No, Cancel)', () => {
    recruitmentAction.clickIkonSampah()
    recruitmentAssertion.verifyPopupHapusTampil(recruitmentData.judulPopupHapus)

    recruitmentAction.clickNoCancel()

    recruitmentAssertion.verifyPopupHapusHilang()
    recruitmentAssertion.verifyTabelMasihAdaData()
  })
})
