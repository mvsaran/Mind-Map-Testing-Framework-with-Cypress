import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'

/**
 * Node: Cart -> Large cart / Performance (P2)
 * Add all products to cart and verify count & presence
 */
describe('P2 Extended — Add all products to cart and validate', () => {
  beforeEach(() => cy.fixture('users').as('users'))

  it('adds every product on inventory to cart and verifies count', function() {
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    inventoryPage.assertOnInventory()
    // add all add-to-cart buttons
    cy.get('.inventory_list .inventory_item').each(($el) => {
      cy.wrap($el).find('button').click()
    })
    // count badge should equal number of items found
    cy.get('.inventory_item').then($items => {
      const total = $items.length
      cy.get('.shopping_cart_badge').should('have.text', `${total}`)
    })
  })
})
