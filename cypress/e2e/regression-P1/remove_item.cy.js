import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'

/**
 * Node: Cart -> Add/Remove (P1)
 */
describe('P1 Regression — Add and remove item from cart', () => {
  beforeEach(() => cy.fixture('users').as('users'))

  it('adds and removes product and validates cart count', function() {
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    inventoryPage.addProductToCart('sauce-labs-backpack')
    // assert cart badge = 1
    cy.get('.shopping_cart_badge').should('have.text', '1')
    inventoryPage.openCart()
    cartPage.assertItemInCart('Sauce Labs Backpack')
    // remove and assert badge removed
    cartPage.removeItem('sauce-labs-backpack')
    cy.get('.shopping_cart_badge').should('not.exist')
    cy.contains('Your Cart').should('be.visible') // cart page still visible with 0 items
  })
})
