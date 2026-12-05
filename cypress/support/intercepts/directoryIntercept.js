export function interceptListKaryawan() {
  cy.intercept('GET', '**/api/v2/directory/employees?limit=*').as('getEmployees')
}

export function interceptAutocompleteKaryawan() {
  cy.intercept('GET', '**/api/v2/directory/employees?nameOrId=*').as('getHints')
}
