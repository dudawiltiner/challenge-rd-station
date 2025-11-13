# Recomendador de Produtos RD Station - Frontend

Este é o frontend da aplicação Recomendador de Produtos RD Station, desenvolvido com React.js.

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- **Node.js**: Versão 18.3 ou superior
- **Yarn**: Gerenciador de pacotes

### Instalação

```bash
# Instalar dependências
yarn install
```

### Configuração de Variáveis de Ambiente

Crie um arquivo `.env.local` na pasta `frontend` com a URL da API:

```env
REACT_APP_API_BASE_URL=http://localhost:3001
```

**Nota**: Se não criar o arquivo `.env.local`, a aplicação usará `http://localhost:3001` como padrão.

### Execução

**Importante**: O backend (json-server) deve estar rodando antes de iniciar o frontend.

1. **Inicie o backend** (em outro terminal):

   ```bash
   cd ../backend
   yarn start
   # Servidor rodando em http://localhost:3001
   ```

2. **Inicie o frontend**:
   ```bash
   yarn start
   # Aplicação rodando em http://localhost:3000
   ```

### Scripts Disponíveis

- `yarn start`: Inicia a aplicação em modo de desenvolvimento
- `yarn test`: Executa os testes unitários
- `yarn build`: Cria build de produção
- `yarn lint`: Executa o linter
- `yarn lint:fix`: Corrige problemas do linter automaticamente

## 📚 Documentação Completa

Para informações detalhadas sobre:

- Arquitetura da solução
- Decisões técnicas
- Fluxo de dados
- Performance e complexidade
- Testes

Consulte o arquivo **[DOCUMENTACAO.md](./DOCUMENTACAO.md)**

## 🛠️ Tecnologias Utilizadas

- **React.js 18.2.0**: Framework front-end
- **React Query (@tanstack/react-query)**: Gerenciamento de estado servidor e cache
- **Axios**: Cliente HTTP para requisições à API
- **Tailwind CSS**: Framework CSS utilitário

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Form/          # Formulário de seleção
│   ├── RecommendationList/  # Lista de recomendações
│   └── shared/        # Componentes compartilhados
├── hooks/             # Hooks customizados
├── services/          # Serviços e lógica de negócios
├── mocks/             # Dados mockados para testes
├── App.js             # Componente principal
└── index.js           # Entry point
```

## 🧪 Testes

Execute os testes com:

```bash
yarn test
```

Os testes cobrem:

- Lógica de recomendação (SingleProduct e MultipleProducts)
- Casos de borda
- Validações de entrada

## 📝 Notas

- Este código foi desenvolvido com assistência de IA e supervisionado e melhorado pelo desenvolvedor. Todas as decisões de como desenvolver e quais ferramentas se utilizar foi do desenvolvedor.
- Consulte [DOCUMENTACAO.md](./DOCUMENTACAO.md) para informações detalhadas sobre a implementação
