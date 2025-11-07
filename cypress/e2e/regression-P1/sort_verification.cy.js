import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'

/**
 * Node: Products -> Sort & filter (P1)
 */
describe('P1 Regression — Verify sort order changes', () => {
  beforeEach(() => cy.fixture('users').as('users'))

  it('sorts products by price (low to high) and verifies order', function() {
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    inventoryPage.assertOnInventory()
    // select sort dropdown (SauceDemo uses select with class 'product_sort_container')
    cy.get('.product_sort_container').select('Price (low to high)')
    // collect prices and assert ascending
    cy.get('.inventory_item_price').then($prices => {
      const nums = [...$prices].map(el => parseFloat(el.innerText.replace('$','')))
      const sorted = [...nums].sort((a,b) => a-b)
      expect(nums).to.deep.equal(sorted)
    })
  })
})
