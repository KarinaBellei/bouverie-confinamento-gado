# Bouverie – Aplicação Web para o Trabalho Integrador de Programação II

Este projeto apresenta uma aplicação desenvolvida para o Trabalho Integrador da disciplina de Programação II. O sistema foi criado com foco na integração entre frontend, backend e banco de dados. A aplicação oferece recursos de autenticação, controle de acesso, operações CRUD, dashboard dinâmico e funcionalidades essenciais para gestão de informações no contexto proposto.

Este documento orienta o usuário a executar o projeto em outras máquinas.

**Depois de obter o código deste repositório em sua máquina, basta seguir os procedimentos listados a seguir de acordo com o seu sistema operacional.**

# 1. Roteiro para Windows (usando npm)

### Pré-requisitos:
=> Node + npm
        Baixar em: https://nodejs.org
        (versão LTS)
        Instalar → isso já instala também o npm.

=> PostgreSQL com o banco bouverie criado e o script SQL já rodado
        Baixar em: https://www.postgresql.org/download/windows/
        Criar o banco bouverie e rodar o script SQL do projeto.
        Script para criação do banco está no arquivo bouverie.sql
        Em seguida, rodar o script de inserção de dados (dadosParaInserir.sql) para popular as tabelas com os dados iniciais necessários.

## 1.1. Backend
1. Abrir CMD na pasta do projeto (onde tem backend e frontend): cd /caminho/para/seu/projeto
2. Entrar na pasta do backend: cd backend
3. Criar o .env a partir do exemplo: copy .env.example .env
4. Abrir o .env no editor e ajustar se precisar (usuário, senha do Postgres).
5. Instalar as dependências do backend => no CMD (ainda dentro da pasta backend) rodar: npm install
6. Subir o backend: npm start
7. Deixe esse terminal aberto rodando.

## 1.2. Frontend
1. Abrir outro terminal (CMD) na pasta do projeto.
2. Entrar na pasta do frontend: `cd frontend`
3. Instalar as dependências do frontend: `npm install`
4. Instalar a biblioteca de gráficos usada no Dashboard (Recharts): `npm install recharts`
5. Subir o frontend (Vite): `npm run dev`
6. O terminal vai mostrar um endereço, normalmente: `http://localhost:5173`
7. Abrir esse endereço no navegador e usar o sistema.

---

# 2. Roteiro para Ubuntu (usando npm)

### Pré-requisitos já instalados:
=> Node + npm (se já tiver ignore)
    Instalar pelo terminal:
    sudo apt update
    sudo apt install -y nodejs npm
    Conferir se instalou:
    node -v
    npm -v

=> PostgreSQL com o banco bouverie criado e o script SQL já rodado
    Script para criação do banco esta no arquivo bouverie.sql
    Em seguida, rodar o script de inserção de dados (dadosParaInserir.sql) para popular as tabelas com os dados iniciais necessários.

## 2.1. Backend
1. Abrir o terminal na pasta do projeto (onde tem backend e frontend): cd /caminho/para/seu/projeto
2. Entrar na pasta do backend: `cd backend`
3. Criar o .env a partir do exemplo: `cp .env.example .env`
4. Abrir o .env no editor de texto e ajustar se precisar (usuário, senha do Postgres, host, porta): nano .env
5. Instalar as dependências do backend => no terminal (ainda dentro da pasta backend) rodar: `npm install`
6. Subir o backend: `npm start`
7. Deixar esse terminal aberto rodando.

## 2.2. Frontend
1. Abrir outro terminal na pasta do projeto: cd /caminho/para/seu/projeto
2. Entrar na pasta do frontend: `cd frontend`
3. Instalar as dependências do frontend: `npm install`
4. Instalar a biblioteca de gráficos usada no Dashboard (Recharts): `npm install recharts`
5. Subir o frontend (Vite): `npm run dev`
6. O terminal vai mostrar um endereço, normalmente: `http://localhost:5173`
7. Abrir esse endereço no navegador e usar o sistema.

---

# 3. Roteiro para Ubuntu (usando yarn)

### Pré-requisitos já instalados:
=> Node
=> corepack habilitado ou yarn instalado
=> PostgreSQL com o banco bouverie criado e o script SQL já rodado
    Script para criação do banco esta no arquivo bouverie.sql
    Em seguida, rodar o script de inserção de dados (dadosParaInserir.sql) para popular as tabelas com os dados iniciais necessários.


## 3.1. Backend
1. No terminal, ir para a pasta do projeto: cd /caminho/para/seu/projeto
2. Entrar no backend: `cd backend`
3. Criar o .env a partir do exemplo: `cp .env.example .env`
4. Editar o .env se precisar (usuário, senha do Postgres).
5. Instalar as dependências: `yarn install`
6. Subir o backend: `yarn start`
7. Deixe esse terminal aberto.

## 3.2. Frontend
1. Abrir outro terminal e ir para a pasta do projeto: `cd /caminho/para/seu/projeto/frontend`
2. Instalar as dependências: `yarn install`
3. Instalar a biblioteca de gráficos usada no Dashboard (Recharts): `yarn add recharts`
4. Subir o frontend: `yarn dev`
5. Ele vai mostrar o endereço (normalmente `http://localhost:5173`). Abra no navegador.

---

# Tecnologias utilizadas no backend

- Node.js  
- npm  
- Express  
- Sequelize  
- PostgreSQL (`pg` e `pg-hstore`)  
- jsonwebtoken  
- cors  
- dotenv  
- cls-hooked  
- Nodemon  

---

# Tecnologias utilizadas no frontend

- React  
- React DOM  
- React Router DOM  
- Vite  
- Material UI (MUI)  
- Emotion (@emotion/react e @emotion/styled)  
- Node.js e npm  

---


# Erros de duplicação de chave primária (PK) ao cadastrar registros

Em alguns momentos, ao tentar cadastrar um novo registro (cliente, fornecedor, lote, etc.), o sistema pode retornar um erro do banco de dados parecido com:

> `duplicate key value violates unique constraint ...`  
> `violação de chave primária`

Esse erro significa que o banco está tentando gravar um registro com um **ID que já existe** naquela tabela.

Na aplicação, os IDs são gerados automaticamente pelo PostgreSQL, então o problema costuma acontecer quando a **sequence interna** do PostgreSQL (responsável pelo `auto increment`) fica com um valor menor do que o maior ID já gravado na tabela.

Quando isso acontecer, faça o seguinte:

---

# 1. Verificar se o registro já existe

1. Abra o banco no pgAdmin, DBeaver ou outro cliente SQL.  
2. Consulte a tabela correspondente (por exemplo, `cliente`, `fornecedor`, `lote` etc.) e veja se o registro que você está tentando cadastrar já está lá.  
3. Se o registro já existir e a intenção for apenas alterar os dados, use a funcionalidade de **edição/atualização**, e não um novo cadastro.

---

# 2. Ajustar a sequence da tabela usando psql

Se os dados da tabela estiverem corretos, mas o erro de PK continuar aparecendo, é provável que a **sequence** esteja “atrasada”.  
Nesse caso, acerte o valor da sequence para que o próximo ID gerado não colida com nenhum ID existente.

Abaixo está um passo a passo usando o `psql` para o banco `bouverie`.

1. Entrar no banco `bouverie` via psql
2. Descobrir o nome da sequence da coluna de ID
   Exemplo para a tabela cliente:
  ` SELECT pg_get_serial_sequence('public.cliente', 'id_cliente'); ` (alterar conforme tabela necessária)

A saída será algo parecido com:

          pg_get_serial_sequence
-----------------------------------------
 public.cliente_id_cliente_seq
(1 row)

Nesse exemplo, o nome completo da sequence é: ` public.cliente_id_cliente_seq `

3. Ajustar a sequence para o próximo ID livre

Ainda usando o exemplo da tabela cliente:

SELECT setval(
  'public.cliente_id_cliente_seq',
  (SELECT COALESCE(MAX(id_cliente), 0) + 1 FROM cliente),
  false
);

O que esse comando faz:
- Busca o maior id_cliente existente na tabela cliente.
- Soma 1 a esse valor.
- Atualiza a sequence para que o próximo INSERT use esse próximo ID disponível.

Depois de ajustar a sequence, os próximos cadastros voltam a funcionar normalmente, pois o banco passa a gerar novos IDs, sem colidir com os registros que já existem na tabela.