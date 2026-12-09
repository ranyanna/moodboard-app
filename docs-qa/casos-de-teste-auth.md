# Plano de Testes - Módulo de Autenticação (Moodboard)

**Ambiente de Teste:** Produção / Homologação (Vercel)
**Responsável:** Ranyanna Ayala

---

## CT01 - Login com sucesso (Caminho Feliz)
* **Objetivo:** Validar se um usuário previamente cadastrado consegue acessar o mural.
* **Pré-condição:** Ter uma conta ativa cadastrada no Firebase Auth.
* **Cenário:**
  * **Dado que** estou na tela de Login do Moodboard
  * **Quando** preencho o campo "Email" com um e-mail válido
  * **E** preencho o campo "Senha" com a senha correta
  * **E** clico no botão "Entrar no Moodboard"
  * **Então** o sistema deve autenticar o usuário e exibir a tela "Mural de referências".

## CT02 - Tentativa de login com campos vazios (Teste Negativo)
* **Objetivo:** Validar se o sistema impede o envio do formulário sem preenchimento.
* **Cenário:**
  * **Dado que** estou na tela de Login do Moodboard
  * **Quando** deixo os campos "Email" e "Senha" em branco
  * **E** clico no botão "Entrar no Moodboard"
  * **Então** o sistema deve bloquear o acesso e exibir a mensagem de alerta "Preencha os campos".

## CT03 - Tentativa de login com credenciais inválidas (Teste Negativo)
* **Objetivo:** Validar o comportamento do sistema ao inserir senha incorreta.
* **Cenário:**
  * **Dado que** estou na tela de Login do Moodboard
  * **Quando** preencho o campo "Email" com um e-mail válido
  * **E** preencho o campo "Senha" com uma senha incorreta
  * **E** clico no botão "Entrar no Moodboard"
  * **Então** o sistema não deve autenticar e deve exibir a mensagem "Email ou senha incorretos.".

## CT04 - Cadastro com senhas divergentes (Teste Negativo)
* **Objetivo:** Validar a regra de confirmação de senha na tela de cadastro.
* **Cenário:**
  * **Dado que** estou na tela "Crie seu Moodboard"
  * **Quando** preencho Nome, Email e Senha corretamente
  * **E** preencho o campo "Confirmar senha" com um valor diferente da Senha
  * **E** clico no botão "Cadastrar"
  * **Então** o sistema deve barrar o cadastro e exibir a mensagem "As senhas não coincidem".

  ## CT05 - Adicionar uma nova imagem ao mural com sucesso (Caminho Feliz)
* **Objetivo:** Validar se o usuário consegue fazer upload de uma imagem válida e visualizá-la no mural.
* **Pré-condição:** Usuário autenticado na tela "Mural de referências" e possuir um arquivo de imagem (.jpg ou .png) no dispositivo.
* **Cenário:**
  * **Dado que** estou na tela "Mural de referências"
  * **Quando** preencho o campo "Título da imagem" com "Referência Nana"
  * **E** seleciono um arquivo de imagem válido no campo "Escolher imagem do dispositivo"
  * **E** clico no botão "Adicionar ao mural"
  * **Então** o sistema deve exibir a mensagem de sucesso "Imagem adicionada ao mural!"
  * **E** o novo card deve aparecer exibido na grade do mural.

## CT06 - Tentativa de adicionar item com campos obrigatórios vazios (Teste Negativo)
* **Objetivo:** Validar se o sistema impede o envio quando o título ou a imagem não são preenchidos.
* **Pré-condição:** Usuário autenticado na tela "Mural de referências".
* **Cenário:**
  * **Dado que** estou na tela "Mural de referências"
  * **Quando** deixo o campo "Título da imagem" em branco
  * **E** não seleciono nenhum arquivo
  * **E** clico no botão "Adicionar ao mural"
  * **Então** o sistema não deve realizar o upload
  * **E** deve exibir o alerta de erro "Preencha o título e escolha uma imagem antes de adicionar".

## CT07 - Tentativa de upload de arquivo em formato inválido (Teste Negativo)
* **Objetivo:** Validar se o sistema bloqueia arquivos que não sejam imagens (ex: PDF, TXT).
* **Pré-condição:** Usuário autenticado na tela "Mural de referências".
* **Cenário:**
  * **Dado que** estou na tela "Mural de referências"
  * **Quando** preencho o campo "Título da imagem" com "Teste PDF"
  * **E** seleciono um arquivo `.pdf` no campo "Escolher imagem do dispositivo"
  * **E** clico no botão "Adicionar ao mural"
  * **Então** o sistema deve bloquear o arquivo inválido antes do envio.
