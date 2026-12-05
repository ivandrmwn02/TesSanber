export function interceptListKandidat() {
  cy.intercept('GET', '**/api/v2/recruitment/candidates?limit=*').as('getCandidates')
}

export function interceptAutocompleteKandidat() {
  cy.intercept('GET', '**/api/v2/recruitment/candidates?candidateName=*').as('getCandidateHints')
}

export function interceptJobTitle() {
  cy.intercept('GET', '**/api/v2/admin/job-titles*').as('getJobTitles')
}

export function interceptVacancy() {
  cy.intercept('GET', '**/api/v2/recruitment/vacancies*').as('getVacancies')
}

export function interceptStatus() {
  cy.intercept('GET', '**/api/v2/recruitment/candidates/statuses').as('getStatuses')
}

export function interceptDetailKandidat() {
  cy.intercept('GET', '**/api/v2/recruitment/candidates/*').as('getCandidateDetail')
}
