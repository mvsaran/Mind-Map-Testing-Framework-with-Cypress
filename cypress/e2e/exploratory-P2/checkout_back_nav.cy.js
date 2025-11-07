import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'
import { checkoutPage } from '../../support/pages/checkoutPage'

/**
 * Node: Edge cases -> Navigate back during checkout (P2)
 */
describe('P2 Extended — Navigate back during checkout and verify cart persistence', () => {
  beforeEach(() => cy.fixture('users').as('users'))

  it('starts checkout, goes back, and ensures cart still has item', function() {
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    inventoryPage.addProductToCart('sauce-labs-backpack')
    inventoryPage.openCart()
    cartPage.proceedToCheckout()
    // on checkout step one
    checkoutPage.assertOnCheckoutStepOne()
    // simulate user pressing browser back
    cy.go('back')
    // ensure we are back on cart page and item still there
    cy.url().should('include', '/cart.html')
    cartPage.assertItemInCart('Sauce Labs Backpack')
    // go forward to checkout again and finish
    cy.go('forward')
    checkoutPage.fillInfo('Back','Nav','560001')
    checkoutPage.finish()
    checkoutPage.assertComplete()
  })
})
