# 🚀 NASA Explorer

Um explorador interativo de imagens, vídeos e áudio da NASA utilizando a NASA Images API.

## 📋 Descrição

NASA Explorer permite você buscar e visualizar conteúdo de alta qualidade da NASA em diferentes formatos:
- 🖼️ **Imagens** - Fotografias e ilustrações
- 🎬 **Vídeos** - Clipes e documentários
- 🎙️ **Áudio** - Podcasts e gravações

## ✨ Funcionalidades

- ✅ Busca por palavras-chave
- ✅ Filtro por tipo de mídia (Imagem, Vídeo, Áudio)
- ✅ Visualização em modal
- ✅ Reprodução de vídeos com controles completos
- ✅ Paginação de resultados
- ✅ Interface responsiva e moderna
- ✅ Design tema escuro

## 🛠️ Tecnologias

- **HTML5** - Estrutura
- **CSS3** - Estilo e responsividade
- **JavaScript (Vanilla)** - Lógica da aplicação
- **NASA Images API** - Fonte de dados

## 📁 Estrutura do Projeto

```
NASA/
├── index.html          # Página principal
├── CSS/
│   ├── style.css       # Estilos CSS
│   └── js/
│       ├── app.js      # Lógica principal
│       ├── config.js   # Configurações
│       ├── nasaService.js  # Serviço da API
│       └── ui.js       # Funções de interface
└── README.md           # Este arquivo
```

## 🚀 Como Usar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/nasa-explorer.git
cd nasa-explorer
```

2. Abra `index.html` no navegador (ou use um servidor local)

3. Digite uma palavra-chave na busca (ex: "Moon", "Earth", "Rocket")

4. Selecione o tipo de mídia desejado

5. Clique em "Buscar"

6. Clique nos resultados para visualizar em tamanho maior

## 🌐 API

Este projeto utiliza a [NASA Images API](https://images-api.nasa.gov/):
- Base URL: `https://images-api.nasa.gov`
- Endpoint: `/search`
- Sem autenticação necessária

### Parâmetros
- `q` - Termo de busca
- `media_type` - Tipo: `image`, `video`, `audio`
- `page` - Número da página

## 🎨 Paleta de Cores

- **Background**: `#0f172a` (azul escuro)
- **Cards**: `#1e293b` (azul escuro claro)
- **Botões**: `#334155` (cinza azulado)
- **Texto**: `#ffffff` (branco)

## 📱 Responsividade

Funciona perfeitamente em:
- 💻 Desktop
- 📱 Tablets
- 📲 Smartphones

## 🐛 Contribuições

Sinta-se livre para fazer fork, abrir issues e enviar pull requests!

## 📄 Licença

Este projeto utiliza dados públicos da NASA.

## 👨‍💻 Autor

Criado com ❤️

---

**Divirta-se explorando o universo! 🌌**
