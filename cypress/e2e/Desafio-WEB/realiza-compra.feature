# language: pt
Funcionalidade: Realização de compra

  Cenário: Realiza compra estando logado
    Dado que estou logado no sistema
    E que estou na página de produtos
    Quando adiciono ao carrinho o produto de id "1"
    E vou para o carrinho e prossigo para o checkout
    Então devo ver o endereço de entrega contendo:
      | Your delivery address |
      | Mr. João Teodozo      |
      | Rua de Teste, 123     |
      | Apto 456              |
      | Phoenix               |
      | Arizona               |
      | United States         |
    Quando informo a mensagem "Teste de compra"
    E avanço para a tela de pagamento
    E finalizo o pagamento com dados válidos
    Então devo ver a confirmação de pedido realizado
    E clico em Continuar

  Cenário: Tenta realizar compra sem estar logado
    Dado que estou na página de produtos
    Quando adiciono ao carrinho o produto de id "1"
    E vou para o carrinho e prossigo para o checkout
    Então devo ver a mensagem "Register / Login account to proceed on checkout."
