import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { gerarCEP } from '../../functions'
import { gerarCelular } from '../../functions'

Given('que estou na página de login', () => {
  cy.visit('https://www.automationexercise.com/login')
})

When(
  'inicio o cadastro informando o nome e um e-mail válido',
  () => {
    cy.get('input[id="signup-name"]').type('João Teodozo')
    cy.get('input[id="signup-email"]').type('joaoteodozo@teste.com')
    cy.get('button[data-qa="signup-button"]').click()
  }
)

When('preencho os dados da conta e endereço', () => {
  const cep = gerarCEP()
  const celular = gerarCelular()
  cy.get('div[data-qa="title"]').click()
  cy.get('input[data-qa="password"]').type('teste', { log: false })
  cy.get('select[data-qa="days"]').select('20')
  cy.get('select[data-qa="months"]').select('April')
  cy.get('select[data-qa="years"]').select('2003')
  cy.get('input[data-qa="first_name"]').type('João')
  cy.get('input[data-qa="last_name"]').type('Teodozo')
  cy.get('input[data-qa="company"]').type('Empresa de Teste')
  cy.get('input[data-qa="address"]').type('Rua de Teste, 123')
  cy.get('input[data-qa="address2"]').type('Apto 456')
  cy.get('select[data-qa="country"]').select('United States')
  cy.get('input[data-qa="state"]').type('Arizona')
  cy.get('input[data-qa="city"]').type('Phoenix')
  cy.get('input[data-qa="zipcode"]').type(cep)
  cy.get('input[data-qa="mobile_number"]').type(celular)
  cy.get('button[data-qa="create-account"]').click()
})

Then('a conta deve ser criada e devo ver a opção de Logout', () => {
  cy.get('div[data-qa="account-created"]').should('be.visible')
  cy.get('a[data-qa="continue-button"]').click()
  cy.contains('a', 'Logout').should('be.visible')
  cy.get('a[href="/logout"]').click()
})
