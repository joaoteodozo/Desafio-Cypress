Desafio Cypress – E-commerce (Cypress + Cucumber)

Automação de testes end-to-end do site de e-commerce usando Cypress com Cucumber (Gherkin).

✅ Pré-requisitos
Node.js LTS 18 ou 20
Verifique: node -v

npm (vem com o Node)

(Opcional) VS Code + extensão Cucumber (Gherkin) Full Support

🚀 Instalação
# 1) Clone o repositório
git clone https://github.com/joaoteodozo/Desafio-Cypress.git
cd Desafio-Cypress

# 2) Instale as dependências
npm install
# (ou, em CI / ambientes limpos)
# npm ci


Caso esteja iniciando do zero, as libs usadas são:
cypress, @badeball/cypress-cucumber-preprocessor, @bahmutov/cypress-esbuild-preprocessor.


⚙️ Configuração do Cypress + Cucumber
cypress.config.js
const { defineConfig } = require('cypress')
const cucumber = require('@badeball/cypress-cucumber-preprocessor')
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild')

module.exports = defineConfig({
  e2e: {
    // Executa arquivos .feature como specs
    specPattern: 'cypress/e2e/**/*.feature',
    baseUrl: 'https://www.automationexercise.com',
    async setupNodeEvents(on, config) {
      await cucumber.addCucumberPreprocessorPlugin(on, config)
      on('file:preprocessor', createBundler({ plugins: [createEsbuildPlugin(config)] }))
      return config
    },
  },
})

(Opcional) Se você separar features e steps

No package.json, indique onde ficam os steps:

{
  "cypress-cucumber-preprocessor": {
    "stepDefinitions": "cypress/e2e/steps"
  }
}

📜 Scripts úteis (package.json)
{
  "scripts": {
    "test:open": "cypress open",
    "test:run": "cypress run",
    "test:run:chrome": "cypress run --browser chrome",
    "test:spec": "cypress run --spec",                 // use: npm run test:spec \"cypress/e2e/login.feature\"
    "test:tags": "cypress run --env TAGS",              // use: npm run test:tags \"@login and not @wip\"
    "cy:verify": "cypress verify"
  }
}

▶️ Como executar os testes
Modo interativo (GUI)
npm run test:open


Selecione E2E Testing, escolha o navegador e clique no arquivo .feature.

Modo headless (CI/terminal)
npm run test:run

Rodar somente um arquivo
npm run test:spec "cypress/e2e/login.feature"

Rodar por tags (Cucumber)

Marque cenários com tags no .feature (ex.: @login, @carrinho) e execute:

npm run test:tags "@login"
# exemplos:
# npm run test:tags "@login and not @wip"



