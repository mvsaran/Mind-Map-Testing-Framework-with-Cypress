import { loginPage } from '../../support/pages/loginPage'

/**
 * Node: Login -> Invalid login (P1)
 */
describe('P1 Regression — Invalid login shows error', () => {
  it('shows error for wrong credentials', () => {
    loginPage.visit()
    loginPage.login('bad_user', 'bad_pass')
    loginPage.assertError('Username and password do not match any user in this service')
  })
})
