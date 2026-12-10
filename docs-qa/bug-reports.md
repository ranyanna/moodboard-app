# Relatório de Bugs - Moodboard

## BUG-01: Modal "Ajustar item" permite salvar referência com Título ou URL vazios
* **Severidade:** Média (Não trava o sistema, mas corrompe a exibição visual dos dados)
* **Prioridade:** Média
* **Ambiente:** Produção (Vercel) - Navegador Edge
* **Pré-condição:** Ter pelo menos uma imagem cadastrada no mural.

### Passos para Reproduzir:
1. Acessar o Moodboard e realizar login.
2. No mural, clicar no ícone de lápis (`✎`) de qualquer card para abrir o modal "Ajustar item".
3. Apagar completamente o conteúdo do campo "TÍTULO".
4. Apagar completamente o conteúdo do campo "URL DA IMAGEM".
5. Clicar no botão "Salvar alterações".

### Resultado Atual:
O sistema exibe a mensagem "Referência atualizada com sucesso!" e salva o card sem título.

### Resultado Esperado:
O sistema deveria bloquear o envio e exibir uma mensagem de validação exigindo que Título e URL estejam preenchidos (semelhante à regra da criação de item).

## BUG-02: O input de arquivo permite enviar todo tipo de arquivo
* **Severidade:** Média (Não trava o sistema, mas corrompe a exibição visual dos dados)
* **Prioridade:** Alta
* **Ambiente:** Produção (Vercel) - Navegador Edge

### Passos para Reproduzir:
1. Acessar o Moodboard e realizar login
2. No formulario, acima do mural, preencher o título
3. Clicar no botão "Escolher imagem do dispositivo" para abrir o Explorador de Arquivos
4. Selecionar um arquivo inválido (ex: arquivo.pdf)
5. Clicar no botão "Adicionar ao mural"

### Resultado Atual:
O sistema aceita o arquivo sem bloqueio, exibe a mensagem de sucesso e cria um card com icone de imagem quebrada no mural.

### Resultado esperado:
O sistema deveria bloquear o envio de qualquer arquivo que não seja uma imagem.

### Evidência:
![Evidência do BUG-01 mostrando card com título vazio](./evidencias/bug-01-edicao-vazia.png)

![Evidência do BUG-02 mostrando card com PDF quebrado](./evidencias/bug-02-upload-pdf-invalido.png)

* Status: Resolvido (Validado em Reteste)