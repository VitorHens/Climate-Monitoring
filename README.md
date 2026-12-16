# Climate Monitoring

Painel de clima em React e TypeScript. O usuário pode consultar o tempo e a previsão, salvar localidades e acessar o histórico associado à conta.

![Painel de clima](images/Home.png)

[Cadastro](images/SignUp.png) · [Login](images/SignIn.png) · [Conta](images/Account.png)

## Como a consulta funciona

A [tela principal](frontend/src/pages/Home.tsx) busca localidades no IBGE e consulta o OpenWeather para obter as condições atuais e a previsão. A [API Express](backend/app.js) recebe as operações de usuários, localidades e alertas. O [controle de localidades](backend/controllers/localidadeController.js) associa cada cidade ao usuário no MongoDB.

## Executar localmente

Use Node.js, npm, MongoDB e uma chave própria do OpenWeather. Abra dois terminais na raiz do repositório.

**1. Servidor** — crie `backend/.env` com uma conexão MongoDB válida. Exemplo local:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/climate_monitoring
PORT=5000
```

```bash
cd backend
npm ci
npm start
```

**2. Interface** — copie [frontend/.env.example](frontend/.env.example) para `frontend/.env`. Preencha `VITE_OPENWEATHER_KEY`. O navegador recebe as variáveis VITE, então use uma chave destinada a esse uso. A URL padrão da API é `http://localhost:5000/api`.

```bash
cd frontend
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173), crie uma conta e pesquise uma cidade. Se mudar o arquivo de ambiente, reinicie o Vite.

[Voltar ao portfólio](https://github.com/VitorHens)
