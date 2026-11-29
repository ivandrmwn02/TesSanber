describe('Verifikasi Fitur Login OrangeHRM', () => {
  it('TC-LOG-001 Login dengan username dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard')
    cy.get('h6').should('have.text', 'Dashboard')
  })

  it('TC-LOG-002 Login dengan username tidak valid dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('ivand')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-alert-content-text').should('have.text', 'Invalid credentials')
  })

  it('TC-LOG-003 Login dengan username valid dan password tidak valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('ivand')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-alert-content-text').should('have.text', 'Invalid credentials')
  })

  it('TC-LOG-004 Login dengan username kapital dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('ADMIN')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard')
    cy.get('h6').should('have.text', 'Dashboard')
  })

  it('TC-LOG-005 Login dengan username valid dan password kapital', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('ADMIN123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-alert-content-text').should('have.text', 'Invalid credentials')
  })

  it('TC-LOG-006 Login dengan username kosong dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-input-field-error-message').should('have.length', 1).and('have.text', 'Required')
  })

  it('TC-LOG-007 Login dengan username valid dan password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-input-field-error-message').should('have.length', 1).and('have.text', 'Required')
  })

  it('TC-LOG-008 Login dengan username dan password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-input-field-error-message').should('have.length', 2)
  })

  it('TC-LOG-009 Login dengan username dan password berisi spasi', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('   ')
    cy.get('input[name="password"]').type('   ')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/login')
    cy.get('.oxd-input-field-error-message').should('have.length', 2)
  })

  it('TC-LOG-010 Login dengan menekan tombol Enter pada keyboard', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123{enter}')
    cy.url().should('include', '/dashboard')
    cy.get('h6').should('have.text', 'Dashboard')
  })

  it('TC-LOG-011 Membuka halaman Forgot Password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-login-forgot-header').click()
    cy.url().should('include', '/auth/requestPasswordResetCode')
    cy.get('h6').should('have.text', 'Reset Password')
  })

  it('TC-LOG-012 Reset Password dengan username kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-login-forgot-header').click()
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/auth/requestPasswordResetCode')
    cy.get('.oxd-input-field-error-message').should('have.text', 'Required')
  })
})
