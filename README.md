# Moodboard App

Um mural pessoal de inspiração visual, feito para reunir e organizar referências em um só lugar. Cada pessoa tem o próprio espaço, protegido por login, onde pode adicionar imagens, reordená-las arrastando e editar ou excluir o que quiser.

🇧🇷 **Português** | 🇺🇸 [English](README.en.md)

## 🔗 Acesse o projeto

- **Aplicação online:** [moodboard-app-mu.vercel.app](https://moodboard-app-mu.vercel.app)
- Cada usuário só enxerga o próprio mural, então crie uma conta para testar. Basta um e-mail e uma senha de, no mínimo, 8 caracteres.

## ✨ Funcionalidades

- Cadastro, login e logout com e-mail e senha.
- Mural individual: cada usuário acessa apenas as próprias imagens.
- Upload de imagens com título.
- Grade uniforme e responsiva, que se adapta à largura da tela e mostra cada imagem inteira.
- Reordenação por arrastar e soltar, com a ordem mantida ao recarregar.
- Edição do título e exclusão de itens.
- Interface responsiva, com suporte a toque em dispositivos móveis.

## 🚀 Tecnologias

- **React + Vite:** interface e build.
- **CSS Modules:** estilos isolados por componente.
- **Firebase:** autenticação e banco de dados em tempo real (Firestore).
- **Cloudinary:** upload e hospedagem das imagens.
- **dnd-kit:** arrastar e soltar, com suporte a toque.
- **React Hot Toast:** notificações de sucesso e erro.
- **Cypress e Postman:** testes de ponta a ponta e de integração com a API.
- **Vercel:** hospedagem.

## 🧠 Decisões técnicas

- **Lógica de dados separada da interface:** a escuta em tempo real do Firestore, a exclusão e a reordenação ficam no hook customizado `useMoodboard`, deixando os componentes focados em exibir a tela.
- **Isolamento por usuário no servidor:** cada documento guarda o `userId` do dono, e as regras de segurança do Firestore só permitem ler, editar ou apagar quando ele é o usuário logado. A proteção dos dados não depende só do código do front-end.
- **Cloudinary no lugar do Firebase Storage:** o Firebase Storage exige um plano pago. O upload direto do navegador para o Cloudinary mantém o projeto em um plano gratuito.
- **Escrita em lote (`writeBatch`):** ao reordenar, as novas posições de todos os cards são salvas em uma única operação atômica.
- **Arrastar e soltar no celular:** `MouseSensor` para desktop e `TouchSensor` com atraso para toque, evitando que rolar a tela arraste um card sem querer.
- **Interface em português, código em inglês:** os textos exibidos são em português, por causa do público-alvo, e o código e os commits seguem em inglês, com [Conventional Commits](https://www.conventionalcommits.org/).
- **Grade uniforme em vez de masonry:** o masonry em colunas CSS é incompatível com a ordenação por arrastar do dnd-kit (a ordem visual e a ordem da lista não coincidem). A grade uniforme deixa o arrastar fluido, e o object-fit: contain preserva a imagem inteira.
- **Imagens otimizadas na entrega:** o arquivo original fica intacto no Cloudinary, e o app pede uma versão reduzida pela própria URL (largura máxima de 800 px, com formato e qualidade automáticos). As imagens também carregam sob demanda (`loading="lazy"`). Isso diminui o peso baixado sem alterar os dados salvos.

## 🔒 Segurança

- Cada usuário só acessa os próprios dados, garantido pelas regras do Firestore no servidor.
- Upload restrito a imagens, com validação de tipo e de tamanho (até 10 MB) antes do envio e limite de formatos aceitos no Cloudinary.
- Cabeçalhos HTTP de segurança configurados na hospedagem.
- Dependências atualizadas e auditadas com `npm audit`, sem vulnerabilidades conhecidas.
- Credenciais fora do repositório, em variáveis de ambiente.
- Senha com no mínimo 8 caracteres.

## 🧪 Garantia de Qualidade (QA) e testes

Além da aplicação, o repositório reúne documentação de testes e automações em diferentes camadas:

- **Plano de testes:** cenários no formato Dado/Quando/Então (BDD), com caminhos felizes e testes negativos ([ver casos de teste](./docs-qa/casos-de-teste-auth.md)).
- **Gestão de defeitos:** relatórios de bugs encontrados em testes exploratórios, com severidade, prioridade, passos para reproduzir e evidências. Os bugs registrados foram corrigidos e validados em reteste ([ver relatórios](./docs-qa/bug-reports.md)).
- **Testes de API:** collection do Postman que valida a integração com o Cloudinary, com asserções para sucesso (`200 OK`) e falha (`400 Bad Request`) ([ver collection](./docs-qa/postman)).
- **Testes E2E:** testes em Cypress que validam regras de login diretamente no ambiente publicado ([ver testes](./cypress/e2e/auth.cy.js)).

Para rodar os testes automatizados:

```bash
npx cypress open   # interface interativa
npx cypress run    # modo headless
```

## 🎨 Créditos

- Fotos das telas de login e cadastro por [Miriam Przybylo](https://unsplash.com/@miriamprzybylo), [Tracy Anderson](https://unsplash.com/@tracyface3) e [Jack Hamilton](https://unsplash.com/@jacc), via [Unsplash](https://unsplash.com).
- Visual baseado em um protótipo gerado no Lovable, adaptado para JavaScript e CSS Modules com apoio de IA.

## 👩‍💻 Autora

**Ranyanna Ayala**, estudante de Engenharia de Software.
[GitHub](https://github.com/ranyanna)