# AP2 - Aplicações Front-End

## Identificação
Nome: Rodrygo de Souza
Curso: Análise e Desenvolvimento de Sistemas  
Disciplina: Aplicações Front-End  
Instituição: ULBRA  

## Tema do projeto
CRUD de Veículos com Angular e JSON Server.

## Descrição
Este projeto é uma aplicação front-end desenvolvida em Angular para a avaliação da etapa AP2. O objetivo principal é apresentar um sistema completo de CRUD (Create, Read, Update, Delete) para o gerenciamento de Veículos. A aplicação interage com uma API RESTful simulada utilizando a biblioteca JSON Server, garantindo a persistência local e reatividade dos dados.

A entidade **Veículo** gerencia as seguintes propriedades:
- **Marca** (ex: Toyota)
- **Modelo** (ex: Corolla)
- **Ano** (ex: 2022)
- **Preço** (ex: 125000)
- **Disponível** (boolean/status da disponibilidade)

## Tecnologias utilizadas
- Angular
- TypeScript
- HTML
- CSS Puro
- JSON Server
- Git e GitHub
- Concurrently (para execução em paralelo da aplicação e da API)

## Como executar o projeto

1. Clone o repositório:
```bash
git clone https://github.com/rodrygords/CRUD-ap2.git
```

2. Acesse a pasta do projeto no terminal:
```bash
cd CRUD-ap2
```

3. Instale as dependências:
```bash
npm install
```

4. Execute a aplicação (Frontend e API ao mesmo tempo):
```bash
npm run start:all
```

5. Acesse no seu navegador:
- **Aplicação Angular**: [http://localhost:4200](http://localhost:4200)
- **API (JSON Server)**: [http://localhost:3001/veiculos](http://localhost:3001/veiculos)

## Vídeo de Apresentação
[Insira o link do seu vídeo aqui]
