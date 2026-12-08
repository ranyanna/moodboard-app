# Moodboard App

Um mural pessoal de inspiração visual, desenvolvido para reunir, organizar e personalizar referências em um só lugar. Cada usuário pode criar seu próprio espaço, adicionar imagens e organizar suas ideias de forma intuitiva.

🇧🇷 **Português** | 🇺🇸 [English](README.en.md)

## 🔗 Acesse o projeto

- **Aplicação online:** [Moodboard App](https://moodboard-app-mu.vercel.app)

## 🚀 Tecnologias utilizadas

- **React + Vite:** construção da interface e gerenciamento de estado.
- **Firebase:** autenticação e armazenamento de dados com Firestore.
- **Cloudinary:** upload e hospedagem de imagens.
- **Dnd-kit:** implementação do recurso de arrastar e soltar.
- **React Hot Toast:** notificações e feedback visual.

## ✨ Funcionalidades

- Cadastro e login de usuários.
- Espaço individual para organizar referências visuais.
- Upload de imagens com título.
- Organização das imagens em um grid dinâmico estilo masonry.
- Reordenação dos itens com Drag and Drop.
- Edição e exclusão de imagens.
- Interface responsiva com suporte a dispositivos móveis.

## 🧠 Decisões técnicas

Algumas soluções implementadas durante o desenvolvimento:

1. **Separação de responsabilidades:** a lógica de manipulação dos dados e a escuta das alterações no Firestore foram organizadas em um hook customizado (`useMoodboard`), mantendo os componentes visuais mais enxutos.

2. **Escritas em lote (`writeBatch`):** a reordenação das imagens utiliza o recurso de escrita em lote do Firebase, permitindo salvar as novas posições em uma única operação atômica.

3. **Drag and Drop para dispositivos móveis:** foram utilizados sensores específicos para desktop (`MouseSensor`) e dispositivos com toque (`TouchSensor` com delay), reduzindo o risco de arrastes acidentais durante a navegação.

4. **Variáveis de ambiente:** as configurações de acesso do Firebase e do Cloudinary são armazenadas em variáveis de ambiente (`.env`).