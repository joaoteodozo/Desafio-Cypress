# language: pt
Funcionalidade: Consultar ação do Trello

  Cenário: Validar status e exibir list.name
    When eu envio um GET para a ação "592f11060f95a3d3d46a987a"
    Then o status da resposta deve ser 200
    And devo ver o campo "data.list.name" como texto não vazio
    