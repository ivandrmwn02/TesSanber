export function interceptLogin() {
  cy.intercept('POST', '**/auth/validate').as('validate')
}

export function interceptDashboard() {
  cy.intercept('GET', '**/api/v2/dashboard/employees/action-summary').as('actionSummary')
}
