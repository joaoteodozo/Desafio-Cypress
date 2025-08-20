# language: pt
Funcionalidade: Login de usuário

  Background:
    Dado que estou na página de login

  Cenário: Login bem-sucedido
    Quando faço login com email "joaoteodozo@teste.com" e senha "teste123"
    Então devo ver a opção de Logout

  Cenário: Login mal-sucedido
    Quando faço login com email "teste@teste.com" e senha "teste"
    Então devo ver a mensagem de erro "Your email or password is incorrect!"
