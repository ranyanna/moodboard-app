# Moodboard App

Um mural pessoal de inspiração visual, desenvolvido para reunir, organizar e personalizar referências em um só lugar. Cada usuário pode criar seu próprio espaço, adicionar imagens e organizar suas ideias de forma intuitiva.

🇧🇷 **Português** | 🇺🇸 [English](README.en.md)

## 🔗 Acesse o projeto

- **Aplicação online:** [Moodboard App](https://moodboard-app-mu.vercel.app)

## 🚀 Tecnologias utilizadas
* **React + Vite:** construção da interface e gerenciamento de estado.
* **Firebase:** autenticação e armazenamento de dados com Firestore.
* **Cloudinary:** upload e hospedagem de imagens.
* **Dnd-kit:** implementação do recurso de arrastar e soltar.
* **React Hot Toast:** notificações e feedback visual.
* **Cypress & Postman:** automação de testes Ponta a Ponta (E2E) e testes de integração de API.

## ✨ Funcionalidades
* Cadastro e login de usuários.
* Espaço individual para organizar referências visuais.
* Upload de imagens com título.
* Organização das imagens em um grid dinâmico estilo masonry.
* Reordenação dos itens com Drag and Drop.
* Edição e exclusão de imagens.
* Interface responsiva com suporte a dispositivos móveis.

## 🧠 Decisões técnicas
Algumas soluções implementadas durante o desenvolvimento:

* **Separação de responsabilidades:** a lógica de manipulação dos dados e a escuta das alterações no Firestore foram organizadas em um hook customizado (`useMoodboard`), mantendo os componentes visuais mais enxutos.
* **Escritas em lote (`writeBatch`):** a reordenação das imagens utiliza o recurso de escrita em lote do Firebase, permitindo salvar as novas posições em uma única operação atômica.
* **Drag and Drop para dispositivos móveis:** foram utilizados sensores específicos para desktop (`MouseSensor`) e dispositivos com toque (`TouchSensor` com delay), reduzindo o risco de arrastes acidentais durante a navegação.
* **Variáveis de ambiente:** as configurações de acesso do Firebase e do Cloudinary são armazenadas em variáveis de ambiente (`.env`).

## 🧪 Garantia de Qualidade (QA) & Testes
Além do desenvolvimento da aplicação, o projeto conta com uma suíte completa de Engenharia de Qualidade cobrindo diferentes camadas de validação:

* **Documentação de Testes:** Plano de testes e cenários escritos em BDD/Gherkin cobrindo fluxos de Caminho Feliz e Testes Negativos ([ver casos de teste](./docs-qa/casos-de-teste-auth.md)).
* **Gestão de Defeitos:** Relatórios detalhados de bugs identificados em testes exploratórios com classificação de severidade, prioridade, passos para reprodução e evidências visuais ([ver bug reports](./docs-qa/bug-reports.md)).
* **Testes de API:** Collection do Postman estruturada para validar o contrato de integração com a API do Cloudinary, incluindo asserções automatizadas em JavaScript para cenários de sucesso (`200 OK`) e falha (`400 Bad Request`) ([ver collection](./docs-qa/postman)).
* **Automação E2E:** Suíte de testes automatizados Ponta a Ponta desenvolvida com Cypress para validar regras de autenticação diretamente no ambiente publicado ([ver scripts](./cypress/e2e/auth.cy.js)).

### Como executar os testes automatizados localmente
1. Instale as dependências do projeto:
```bash
npm install
```
2. Para abrir a interface interativa do Cypress:
```bash
npx cypress open
```
3. Para rodar os testes em modo headless:
```bash
npx cypress run
```