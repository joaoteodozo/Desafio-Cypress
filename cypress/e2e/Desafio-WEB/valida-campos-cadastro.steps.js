import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página inicial', () => {
  cy.visit('https://www.automationexercise.com')
})

When('tento enviar o formulário de criação de conta sem preencher', () => {
  cy.get('button[data-qa="create-account"]').click()
})

Then('o campo obrigatório com data-qa {string} deve estar inválido', (dataQa) => {
  cy.get(`input[data-qa="${dataQa}"]`).then(($input) => {
    const el = $input[0]
    expect(el.checkValidity(), `validade de ${dataQa}`).to.be.false
  })
})
