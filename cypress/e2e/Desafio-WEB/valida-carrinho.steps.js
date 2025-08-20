import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou logado no sistema', () => {
  cy.visit('https://www.automationexercise.com')
  cy.login()
})

Given('que estou na página de produtos', () => {
  cy.visit('https://www.automationexercise.com/products')
})

Given('que estou na página do carrinho', () => {
  cy.visit('https://www.automationexercise.com/view_cart')
})

When('adiciono ao carrinho o produto de id {string}', (id) => {
  cy.get(`a[data-product-id="${id}"]`).click()
})

When('vou para o carrinho', () => {
  cy.get('a[href="/view_cart"]').click()
})

When('prossigo para o checkout', () => {
  cy.contains('a', 'Proceed To Checkout').click()
})

Then('devo ver o item {string} no carrinho', (rowId) => {
  cy.get('table#cart_info_table')
    .find(`tr#${rowId}`)
    .should('exist')
    .and('be.visible')
})

Then('o total do carrinho deve conter {string}', (valor) => {
  cy.get('p.cart_total_price').should('contain.text', valor)
})

Then('devo ver o item {string} no checkout', (rowId) => {
  cy.get('table#cart_info_table')
    .find(`tr#${rowId}`)
    .should('exist')
    .and('be.visible')
})

Then('devo ver a mensagem {string}', (mensagem) => {
  cy.contains('p', mensagem).should('be.visible')
})
