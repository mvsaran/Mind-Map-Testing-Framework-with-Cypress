class CheckoutPage {
  fillInfo(first, last, postal) {
    cy.get('#first-name').type(first)
    cy.get('#last-name').type(last)
    cy.get('#postal-code').type(postal)
    cy.get('#continue').click()
  }
  finish() { cy.get('#finish').click() }
  assertComplete() { cy.get('.complete-header').should('contain.text', 'THANK YOU') }
  assertOnCheckoutStepOne(){ cy.url().should('include', 'checkout-step-one.html') }
}
export const checkoutPage = new CheckoutPage()
