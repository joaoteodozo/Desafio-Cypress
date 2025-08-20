import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { gerarNumeroCartao } from '../../functions'
import { gerarCVC } from '../../functions'

const visitarProdutos = () => cy.visit('https://www.automationexercise.com/products')

const nomeCartao = 'João Teodozo'
const mesExp = '12'
const anoExp = '2028'


Given('que estou logado no sistema', () => {
  cy.visit('https://www.automationexercise.com')
  cy.login()
})

Given('que estou na página de produtos', () => {
  visitarProdutos()
})

When('adiciono ao carrinho o produto de id {string}', (id) => {
  cy.get(`a[data-product-id="${id}"]`).click()
})

When('vou para o carrinho e prossigo para o checkout', () => {
  cy.get('a[href="/view_cart"]').click()
  cy.contains('a', 'Proceed To Checkout').click()
})

Then('devo ver o endereço de entrega contendo:', (dataTable) => {
  const textos = dataTable.rawTable.map(r => r[0])
  cy.get('ul#address_delivery').should('be.visible')
  textos.forEach((t) => {
    cy.get('ul#address_delivery').should('contain.text', t)
  })
})

When('informo a mensagem {string}', (mensagem) => {
  cy.get('textarea[id="message"]').type(mensagem)
})

When('avanço para a tela de pagamento', () => {
  cy.get('a[href="/payment"]').click()
})

When('finalizo o pagamento com dados válidos', () => {
  const numeroCartao = gerarNumeroCartao()
  const cvc = gerarCVC()

  cy.get('input[data-qa="name_on_card"]').type(nomeCartao)
  cy.get('input[data-qa="card_number"]').type(numeroCartao)
  cy.get('input[data-qa="cvc"]').type(cvc)
  cy.get('input[data-qa="expiry-month"]').type(mesExp)
  cy.get('input[data-qa="expiry-year"]').type(anoExp)
  cy.get('button[data-qa="pay-button"]').click()
})

Then('devo ver a confirmação de pedido realizado', () => {
  cy.get('h2[data-qa="order-placed"]')
    .should('be.visible')
    .and('contain.text', 'Order placed successfully!')
  cy.get('p[data-qa="order-id"]')
    .should('be.visible')
    .and('contain.text', 'Your order has been placed successfully!')
})

Then('clico em Continuar', () => {
  cy.get('a[data-qa="continue-button"]').click()
})

Then('devo ver a mensagem {string}', (mensagem) => {
  cy.contains('p', mensagem).should('be.visible')
})
