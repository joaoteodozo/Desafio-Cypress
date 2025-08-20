import { When, Then } from '@badeball/cypress-cucumber-preprocessor'

When('eu envio um GET para a ação {string}', (id) => {
  cy.request({
    method: 'GET',
    url: `https://api.trello.com/1/actions/${id}`,
    failOnStatusCode: false,
  }).as('resp')
})

Then('o status da resposta deve ser {int}', (status) => {
  cy.get('@resp').its('status').should('eq', status)
})

Then('devo ver o campo {string} como texto não vazio', (path) => {
  cy.get('@resp').its('body').then((body) => {
    const value = path.split('.').reduce((acc, key) => acc?.[key], body)
    expect(value, `valor de ${path}`).to.be.a('string').and.not.be.empty
  })
})
