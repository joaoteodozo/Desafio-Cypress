# language: pt
Funcionalidade: Cadastro de usuário

  Cenário: Realiza cadastro corretamente a partir da página de login
    Dado que estou na página de login
    Quando inicio o cadastro informando o nome e um e-mail válido
    E preencho os dados da conta e endereço
    Então a conta deve ser criada e devo ver a opção de Logout
    