import loginAction from '../../support/actions/loginAction'
import loginAssertion from '../../support/assertions/loginAssertion'
import { interceptLogin, interceptDashboard } from '../../support/intercepts/loginIntercept'
import loginData from '../../support/data/loginData'

describe('Fitur Login', () => {
  beforeEach(() => {
    interceptLogin()
    interceptDashboard()
    loginAction.visit()
  })

  it('TC-LOG-01 - Login dengan username dan password valid', () => {
    loginAction.inputUsername(loginData.usernameValid)
    loginAction.inputPassword(loginData.passwordValid)
    loginAction.clickLogin()

    cy.wait('@validate').its('response.statusCode').should('eq', 302)
    cy.wait('@actionSummary').its('response.statusCode').should('eq', 200)
    loginAssertion.verifyDashboardDisplayed(loginData.urlDashboard, loginData.judulDashboard)
  })

  it('TC-LOG-02 - Login dengan username salah', () => {
    loginAction.inputUsername(loginData.usernameSalah)
    loginAction.inputPassword(loginData.passwordValid)
    loginAction.clickLogin()

    cy.wait('@validate').its('response.statusCode').should('eq', 302)
    loginAssertion.verifyInvalidCredentialsMessage(loginData.pesanInvalid)
    loginAssertion.verifyMasihDiHalamanLogin(loginData.urlLogin)
  })

  it('TC-LOG-03 - Login dengan password salah', () => {
    loginAction.inputUsername(loginData.usernameValid)
    loginAction.inputPassword(loginData.passwordSalah)
    loginAction.clickLogin()

    cy.wait('@validate').its('response.statusCode').should('eq', 302)
    loginAssertion.verifyInvalidCredentialsMessage(loginData.pesanInvalid)
    loginAssertion.verifyMasihDiHalamanLogin(loginData.urlLogin)
  })

  it('TC-LOG-04 - Login dengan password huruf kapital (case sensitive)', () => {
    loginAction.inputUsername(loginData.usernameValid)
    loginAction.inputPassword(loginData.passwordKapital)
    loginAction.clickLogin()

    cy.wait('@validate').its('response.statusCode').should('eq', 302)
    loginAssertion.verifyInvalidCredentialsMessage(loginData.pesanInvalid)
    loginAssertion.verifyMasihDiHalamanLogin(loginData.urlLogin)
  })

  it('TC-LOG-05 - Login dengan username kosong', () => {
    loginAction.inputPassword(loginData.passwordValid)
    loginAction.clickLogin()

    loginAssertion.verifyRequiredMessage(loginData.pesanRequired)
    loginAssertion.verifyJumlahRequired(1)
    loginAssertion.verifyRequestTidakTerkirim('@validate')
  })

  it('TC-LOG-06 - Login dengan username dan password kosong', () => {
    loginAction.clickLogin()

    loginAssertion.verifyRequiredMessage(loginData.pesanRequired)
    loginAssertion.verifyJumlahRequired(2)
    loginAssertion.verifyRequestTidakTerkirim('@validate')
  })

  it('TC-LOG-07 - Login dengan menekan tombol Enter', () => {
    loginAction.inputUsername(loginData.usernameValid)
    loginAction.inputPasswordLaluEnter(loginData.passwordValid)

    cy.wait('@validate').its('response.statusCode').should('eq', 302)
    cy.wait('@actionSummary').its('response.statusCode').should('eq', 200)
    loginAssertion.verifyDashboardDisplayed(loginData.urlDashboard, loginData.judulDashboard)
  })

  it('TC-LOG-08 - Membuka halaman Forgot Password', () => {
    loginAction.clickForgotPassword()

    loginAssertion.verifyResetPasswordPage(loginData.urlResetPassword, loginData.judulResetPassword)
  })
})
