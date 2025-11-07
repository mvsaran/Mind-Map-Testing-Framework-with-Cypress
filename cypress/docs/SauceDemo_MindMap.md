# SauceDemo - Mind Map Testing

## P0 - Smoke Tests (Critical)
### Login -> Valid
- Automation: Yes
- Priority: P0
- Test File: cypress/e2e/smoke/smoke_checkout.cy.js
- CI Stage: PR-Smoke

### Checkout -> Happy Path
- Automation: Yes
- Priority: P0
- Test File: cypress/e2e/smoke/smoke_checkout.cy.js
- CI Stage: PR-Smoke

## P1 - Regression Tests (Important)
### Login -> Invalid
- Automation: Yes
- Priority: P1
- Test File: cypress/e2e/regression/invalid_login.cy.js
- CI Stage: Nightly

### Cart -> Add/Remove
- Automation: Yes
- Priority: P1
- Test File: cypress/e2e/regression/remove_item.cy.js
- CI Stage: Nightly

### Products -> Sort & Filter
- Automation: Yes
- Priority: P1
- Test File: cypress/e2e/regression/sort_verification.cy.js
- CI Stage: Nightly

## P2 - Exploratory Tests (Edge/Performance)
### Checkout -> Back Navigation
- Automation: Yes
- Priority: P2
- Test File: cypress/e2e/exploratory/checkout_back_nav.cy.js
- CI Stage: Exploratory

### Cart -> Add All Products
- Automation: Yes
- Priority: P2
- Test File: cypress/e2e/exploratory/add_all_products.cy.js
- CI Stage: Exploratory

### UI -> Mobile Responsiveness
- Automation: Yes
- Priority: P2
- Test File: cypress/e2e/exploratory/mobile_responsiveness.cy.js
- CI Stage: Exploratory