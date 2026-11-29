it('1. TC-LGN-003 - Login dengan username salah', () => {

  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  cy.get('input[name="username"]')
    .type('userxyz')

  cy.get('input[name="password"]')
    .type('admin123')

  cy.get('button[type="submit"]')
    .click()

  cy.contains('Invalid credentials')
    .should('be.visible')

})

it('2. TC-LGN-008 - Forgot Password', () => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
 
  cy.contains('Forgot your password?').click()

  cy.contains('Reset Password').should('be.visible')
})

it('3. TC-LGN-001 - Login dengan username dan password benar', () => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  cy.get('input[name="username"]')
    .type('Admin')

  cy.get('input[name="password"]')
    .type('admin123')

  cy.get('button[type="submit"]')
    .click()

  cy.url().should('include', '/dashboard')

})

it('4. TC-DIR_001 - Akses menu Directory', () => {
    
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()
     cy.contains('Dashboard').should('be.visible')
     cy.contains('.oxd-main-menu-item', 'Directory').click()
      cy.contains('Directory').should('be.visible')
    
})

it('5. TC-DIR_002 - Search Employee', () => {
    
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()
     cy.contains('Dashboard').should('be.visible')
     cy.contains('.oxd-main-menu-item', 'Directory').click()

      cy.get('input[placeholder="Type for hints..."]')
      .first().type('Peter')

      cy.contains('button', 'Search').click() 
    
})

it('6. TC-DIR_004 - Filter berdasarkan job title', () => {
    
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()
     cy.contains('Dashboard').should('be.visible')
     cy.contains('.oxd-main-menu-item', 'Directory').click()
    
      cy.contains('label', 'Job Title')
      .parents('.oxd-input-group')
      .find('.oxd-select-text').click()
      cy.contains('.oxd-select-option', 'QA Engineer').click()
      cy.contains('button', 'Search').click() 
    
})

it('7. TC-DIR-008 - Detail Employee Card', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     cy.contains('.oxd-main-menu-item', 'Directory').click()
    
    cy.get('.orangehrm-directory-card').first().click()

    cy.get('.orangehrm-directory-card').should('be.visible')

})

it('8. TC-REC-001 - Akses menu Recruitment', () => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     
     cy.contains('.oxd-main-menu-item', 'Recruitment').click()

      cy.contains('Recruitment').should('be.visible') 
  
})

it('9. TC-REC-002 - Add Candidate', () => {

   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     
     cy.contains('.oxd-main-menu-item', 'Recruitment').click()

      cy.contains('Recruitment').should('be.visible') 

      cy.contains('button', 'Add').click() 

      cy.get('input[name="firstName"]').type('Monic')
      cy.get('input[name="lastName"]').type('Anggre')

      cy.contains('label', 'Vacancy')
      .parents('.oxd-input-group')
      .find('.oxd-select-text').click()
      cy.contains('.oxd-select-option', 'QA Tester').click()

      cy.contains('label', 'Email')
      .parents('.oxd-input-group')
      .find('input').type('moniqa@test.com')
      
      cy.contains('button', 'Save').click()

      cy.contains('Successfully Saved').should('be.visible') 

})

it('10. TC-REC-008 - Search Candidate', () => {

   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     
     cy.contains('.oxd-main-menu-item', 'Recruitment').click()

      cy.contains('Recruitment').should('be.visible') 
      cy.get('input[placeholder="Type for hints..."]').first().type('Monic')

      cy.contains('button', 'Search').click()
      cy.contains('Monic Anggre').should('be.visible')
}) 

it('11. TC-REC-016 - Reject Candidate', () => {
   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

      cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     
     cy.contains('.oxd-main-menu-item', 'Recruitment').click()

      cy.contains('Recruitment').should('be.visible') 
      cy.get('input[placeholder="Type for hints..."]').first().type('Monic Anggre')
      cy.contains('button', 'Search').click()

      cy.contains('Monic Anggre').should('be.visible')
      
      cy.get("button[type='button']").eq(5).click()
      cy.contains('button', 'Reject').click()
      cy.contains('button', 'Save').click()
      cy.contains('Successfully Updated').should('be.visible')

})

it('12. TC-REC-017 - Delete Candidate', () => {
   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('input[name="username"]')
    .type('Admin')
    
      cy.get('input[name="password"]')
    .type('admin123')
    
      cy.get('button[type="submit"]')
    .click()

     cy.contains('Dashboard').should('be.visible')
     
     cy.contains('.oxd-main-menu-item', 'Recruitment').click()

      cy.contains('Recruitment').should('be.visible') 
      cy.get('input[placeholder="Type for hints..."]').first().type('Monic Anggre')

      cy.contains('button', 'Search').click()
      cy.contains('Monic Anggre').should('be.visible')

      cy.contains('Monic Anggre').click()
      cy.get("button[type='button']").eq(6).click()
      cy.contains('button','Yes, Delete').click()
      cy.contains('Successfully Deleted').should('be.visible')

})
