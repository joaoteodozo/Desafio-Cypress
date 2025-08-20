import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página de produtos', () => {
  cy.visit('https://www.automationexercise.com/products')
})

When('eu pesquiso por {string} na barra de busca', (termo) => {
  cy.get('input[id="search_product"]').clear().type(termo)
  cy.get('button[id="submit_search"]').click()
})

Then('devo ver o produto {string} listado', (nomeProduto) => {
  cy.contains('p', nomeProduto).should('be.visible')
})

When('eu filtro pela categoria {string} e subcategoria {string}', (categoria, subcategoria) => {
  cy.contains('a', categoria).click()
  cy.contains('a', subcategoria).click()
})

When('eu filtro pela marca {string}', (marca) => {
  cy.get(`a[href="/brand_products/${marca}"]`).click({ force: true })
})

When('clico no link {string}', (textoLink) => {
  cy.contains('a', textoLink).click()
})

Then('devo ver os produtos:', (dataTable) => {
  const produtos = dataTable.rawTable.map(r => r[0])
  produtos.forEach((p) => {
    cy.contains('p', p).should('be.visible')
  })
})
