import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'

/**
 * Node: Performance / Non-functional -> Mobile responsiveness (P2)
 * Basic check: inventory list visible on mobile viewport and menu accessible
 */
describe('P2 Extended — Mobile responsiveness basic check', () => {
  beforeEach(() => cy.fixture('users').as('users'))

  it('loads inventory on mobile viewport and menu can open', function() {
    // simulate small mobile
    cy.viewport('iphone-6')
    loginPage.visit()
    loginPage.login(this.users.standard_user.username, this.users.standard_user.password)
    // inventory list visible
    cy.get('.inventory_list').should('be.visible')
    // hamburger/menu on SauceDemo is the sidebar burger - open and assert items visible
    cy.get('#react-burger-menu-btn').should('be.visible').click()
    cy.get('#logout_sidebar_link').should('be.visible')
    // close menu and continue
    cy.get('#react-burger-cross-btn').click()
    cy.get('.inventory_list').should('be.visible')
  })
})
