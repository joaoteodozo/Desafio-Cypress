import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página inicial', () => {
  cy.visit('https://www.automationexercise.com')
})

When('faço login com email {string} e senha {string}', (email, senha) => {
  cy.get('input[data-qa="login-email"]').clear().type(email, { log: false })
  cy.get('input[data-qa="login-password"]').clear().type(senha, { log: false })
  cy.get('button[data-qa="login-button"]').click()
})

Then('devo ver a opção de Logout', () => {
  cy.contains('a', 'Logout').should('be.visible')
})

Then('devo ver a mensagem de erro {string}', (mensagem) => {
  cy.contains('p', mensagem).should('be.visible')
})
