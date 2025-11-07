import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'
import { checkoutPage } from '../../support/pages/checkoutPage'

/**
 * Mind-map mapping (keep for traceability):
 * Node: Login (P0) -> Products (P0) -> Cart (P0) -> Checkout happy path (P0)
 * File: smoke_checkout.cy.js
 * CI: PR -> smoke
 */

describe('P0 Smoke — Add to cart and checkout (SauceDemo)', () => {
  beforeEach(() => {
    cy.fixture('users').as('users')
  })

  it('logs in, adds product, completes checkout', function() {
    // Login node
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    // Inventory node
    inventoryPage.assertOnInventory()
    inventoryPage.addProductToCart('sauce-labs-backpack') // stable selector pattern
    inventoryPage.openCart()
    // Cart node
    cartPage.assertItemInCart('Sauce Labs Backpack')
    cartPage.proceedToCheckout()
    // Checkout node
    checkoutPage.assertOnCheckoutStepOne()
    checkoutPage.fillInfo('Test','User','560001')
    checkoutPage.finish()
    checkoutPage.assertComplete()
  })
})
