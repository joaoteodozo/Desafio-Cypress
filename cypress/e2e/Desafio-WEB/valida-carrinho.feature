# language: pt
Funcionalidade: Validação do carrinho de compras

  Background:
    Dado que estou logado no sistema

  Cenário: Produto adicionado aparece no carrinho
    Dado que estou na página de produtos
    Quando adiciono ao carrinho o produto de id "1"
    E vou para o carrinho
    Então devo ver o item "product-1" no carrinho

  Cenário: Total do carrinho é exibido corretamente
    Dado que estou na página de produtos
    Quando adiciono ao carrinho o produto de id "1"
    E vou para o carrinho
    Então o total do carrinho deve conter "Rs. 500"

  Cenário: Produto do carrinho aparece na tela de checkout
    Dado que estou na página de produtos
    Quando adiciono ao carrinho o produto de id "1"
    E vou para o carrinho
    E prossigo para o checkout
    Então devo ver o item "product-1" no checkout

  Cenário: Carrinho vazio
    Dado que estou na página do carrinho
    Então devo ver a mensagem "Cart is empty! Click here to buy products."
