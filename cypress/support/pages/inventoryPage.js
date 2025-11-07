class InventoryPage {
  addProductToCart(productId) {
    cy.get(`#add-to-cart-${productId}`).click()
  }
  openCart(){ cy.get('.shopping_cart_link').click() }
  assertProductVisible(name) {
    cy.contains('.inventory_item_name', name).should('be.visible')
  }
  assertOnInventory() {
    cy.url().should('include', '/inventory.html')
  }
}
export const inventoryPage = new InventoryPage()
