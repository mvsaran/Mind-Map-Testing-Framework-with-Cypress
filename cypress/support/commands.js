import './pages/loginPage'
import './pages/inventoryPage'
import './pages/cartPage'
import './pages/checkoutPage'

// Optional custom command: quick login by fixture key
Cypress.Commands.add('loginAs', (userKey) => {
  cy.fixture('users').then(users => {
    const u = users[userKey]
    cy.visit('/')
    cy.get('#user-name').clear().type(u.username)
    cy.get('#password').clear().type(u.password)
    cy.get('#login-button').click()
  })
})
