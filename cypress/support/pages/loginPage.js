class LoginPage {
  visit() { cy.visit('/') }
  login(username, password) {
    cy.get('#user-name').clear().type(username)
    cy.get('#password').clear().type(password)
    cy.get('#login-button').click()
  }
  assertError(message) {
    cy.get('[data-test="error"]').should('contain.text', message)
  }
}
export const loginPage = new LoginPage()
