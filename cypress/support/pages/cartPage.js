class CartPage {
  visit(){ cy.get('.shopping_cart_link').click() }
  proceedToCheckout(){ cy.get('[data-test="checkout"]').click() }
  removeItem(productId){ cy.get(`#remove-${productId}`).click() }
  assertCartCount(count){ cy.get('.shopping_cart_badge').should('have.text', `${count}`) }
  assertItemInCart(name) { cy.contains('.cart_item', name).should('be.visible') }
}
export const cartPage = new CartPage()
