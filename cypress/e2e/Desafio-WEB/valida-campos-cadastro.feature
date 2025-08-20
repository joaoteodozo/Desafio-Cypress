# language: pt
Funcionalidade: Validação de obrigatoriedade no cadastro

  Background:
    Dado que estou na página inicial

  Esquema do Cenário: Campo obrigatório não preenchido
    Quando tento enviar o formulário de criação de conta sem preencher
    Então o campo obrigatório com data-qa "<dataQa>" deve estar inválido

    Exemplos:
      | dataQa        |
      | password      |
      | first_name    |
      | last_name     |
      | address       |
      | state         |
      | city          |
      | zipcode       |
      | mobile_number |
