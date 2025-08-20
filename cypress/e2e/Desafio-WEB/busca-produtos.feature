# language: pt
Funcionalidade: Busca e filtros de produtos

  Background:
    Dado que estou na página de produtos

  Cenário: Buscar produto pela barra de pesquisa
    Quando eu pesquiso por "Men TShirt" na barra de busca
    Então devo ver o produto "Men Tshirt" listado

  Cenário: Filtrar por Category (Men > Jeans)
    Quando eu filtro pela categoria "Men" e subcategoria "Jeans"
    Então devo ver os produtos:
      | Soft Stretch Jeans               |
      | Regular Fit Straight Jeans       |
      | Grunt Blue Slim Fit Jeans        |

  Cenário: Filtrar por Brands (Polo) e navegar para "Jeans"
    Quando eu filtro pela marca "Polo"
    E clico no link "Jeans"
    Então devo ver os produtos:
      | Blue Top                          |
      | Fancy Green Top                   |
      | Green Side Placket Detail T-Shirt |
      | Premium Polo T-Shirts             |
      | Soft Stretch Jeans                |
      | Grunt Blue Slim Fit Jeans         |
