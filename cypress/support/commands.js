import {gerarCEP} from "./functions";
import { gerarCelular } from "./functions";

Cypress.Commands.add('cadastro', () => {
    cy.get('input[id="signup-name"]').type('João Teodozo');
    cy.get('input[id="signup-email"]').type(('joaoteodozo@teste.com'), {log: false});
    cy.get('button[data-qa="signup-button"]').click();
    cy.get('div[data-qa="title"]').click();
    cy.get('input[data-qa="password"]').type(('teste123'), {log: false});
    cy.get('select[data-qa="days"]').select('20');
    cy.get('select[data-qa="months"]').select('April');
    cy.get('select[data-qa="years"]').select('2003');
    cy.get('input[data-qa="first_name"]').type('João');
    cy.get('input[data-qa="last_name"]').type('Teodozo');
    cy.get('input[data-qa="company"]').type('Empresa de Teste');
    cy.get('input[data-qa="address"]').type('Rua de Teste, 123');
    cy.get('input[data-qa="address2"]').type('Apto 456');
    cy.get('select[data-qa="country"]').select('United States');
    cy.get('input[data-qa="state"]').type('Arizona');
    cy.get('input[data-qa="city"]').type('Phoenix');
    cy.get('input[data-qa="zipcode"]').type(gerarCEP);
    cy.get('input[data-qa="mobile_number"]').type(gerarCelular);
    cy.get('button[data-qa="create-account"]').click();
    cy.get('div[data-qa="account-created"]').should('be.visible');
    cy.get('a[data-qa="continue-button"]').click();
})

Cypress.Commands.add('login', () => {
    cy.get('input[data-qa="login-email"]').type(('joaoteodozo@teste.com'), {log: false});
    cy.get('input[data-qa="login-password"]').type(('teste123'), {log: false});
    cy.get('button[data-qa="login-button"]').click();
})