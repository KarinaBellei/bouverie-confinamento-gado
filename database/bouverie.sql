CREATE DATABASE bouverie;

CREATE TABLE cliente (
    id_cliente        SERIAL PRIMARY KEY,
    nome              VARCHAR(100)    NOT NULL,
    telefone          VARCHAR(20),
    localidade        VARCHAR(120)
);

CREATE TABLE fornecedor (
    id_fornecedor     SERIAL PRIMARY KEY,
    nome              VARCHAR(100)    NOT NULL,
    telefone          VARCHAR(25),
    localidade        VARCHAR(120)
);

CREATE TABLE venda (
    id_venda      SERIAL PRIMARY KEY,
    data_venda    DATE    NOT NULL,
    id_cliente    INTEGER NOT NULL      
);

CREATE TABLE compra (
    id_compra       SERIAL PRIMARY KEY,
    data_compra     DATE    NOT NULL,
    id_fornecedor   INTEGER NOT NULL   
);

CREATE TABLE lote (
    id_lote        SERIAL PRIMARY KEY,
    nome           VARCHAR(120) NOT NULL,
    tipo           VARCHAR(10)  NOT NULL CHECK (tipo IN ('Pasto','Baia')),
    status_lote    VARCHAR(20)  NOT NULL DEFAULT 'Ativo' CHECK (status_lote IN ('Ativo','Encerrado')),
    data_criacao   DATE         NOT NULL,
    descricao      VARCHAR(255)
);

CREATE TABLE animal (
    brinco              INTEGER PRIMARY KEY,
    idade_meses         INTEGER,
    sexo                VARCHAR(10),
    raca                VARCHAR(30),
    peso_kg             NUMERIC(8,3) NOT NULL
                        CHECK (peso_kg > 0),
    status_animal       VARCHAR(10) NOT NULL
                                 DEFAULT 'Confinado'
                                 CHECK (status_animal IN ('Confinado','Vendido','Morto')),
    data_ultima_pesagem DATE,
    valor_venda_animal  NUMERIC(10,2)
                        CHECK (valor_venda_animal IS NULL OR valor_venda_animal > 0),
    valor_compra_animal NUMERIC(10,2) NOT NULL
                        CHECK (valor_compra_animal > 0),
    id_lote             INTEGER NOT NULL,
    id_compra           INTEGER NOT NULL,
    id_venda            INTEGER
);

CREATE TABLE pesagem (
    id_pesagem        SERIAL PRIMARY KEY,
    data_pesagem      DATE            NOT NULL,
    peso_kg           NUMERIC(8,3)    NOT NULL CHECK (peso_kg > 0),
    brinco_animal     INTEGER         NOT NULL     
);

CREATE TABLE medicacao (
    id_medicacao      SERIAL PRIMARY KEY,
    nome              VARCHAR(120)    NOT NULL,
    dose_ml           NUMERIC(8,2)    CHECK (dose_ml IS NULL OR dose_ml > 0),                
    motivo            VARCHAR(200),
    data_aplicacao    DATE            NOT NULL,
    brinco_animal     INTEGER         NOT NULL     
);

CREATE TABLE usuarios_do_sistema (
    id_usuario    SERIAL PRIMARY KEY,
    nome_usuario  VARCHAR(100) NOT NULL,
    login_usuario VARCHAR(50)  NOT NULL UNIQUE,
    senha_hash    VARCHAR(255) NOT NULL,
    tipo_usuario  VARCHAR(20)  NOT NULL
                CHECK (tipo_usuario IN ('Administrador','Funcionario'))
);


ALTER TABLE venda
ADD CONSTRAINT fk_venda__cliente
FOREIGN KEY (id_cliente)
REFERENCES cliente (id_cliente)
ON UPDATE CASCADE
ON DELETE RESTRICT;

ALTER TABLE compra
ADD CONSTRAINT fk_compra__fornecedor
FOREIGN KEY (id_fornecedor)
REFERENCES fornecedor (id_fornecedor)
ON UPDATE CASCADE
ON DELETE RESTRICT;

ALTER TABLE animal
ADD CONSTRAINT fk_animal__lote
FOREIGN KEY (id_lote)
REFERENCES lote (id_lote)
ON UPDATE CASCADE
ON DELETE RESTRICT; 

ALTER TABLE animal
ADD CONSTRAINT fk_animal__compra
FOREIGN KEY (id_compra)
REFERENCES compra (id_compra)
ON UPDATE CASCADE
ON DELETE RESTRICT;

ALTER TABLE animal
ADD CONSTRAINT fk_animal__venda
FOREIGN KEY (id_venda)
REFERENCES venda (id_venda)
ON UPDATE CASCADE
ON DELETE RESTRICT;

ALTER TABLE pesagem
ADD CONSTRAINT fk_pesagem__animal
FOREIGN KEY (brinco_animal)
REFERENCES animal (brinco)
ON UPDATE CASCADE
ON DELETE CASCADE;

ALTER TABLE medicacao
ADD CONSTRAINT fk_medicacao__animal
FOREIGN KEY (brinco_animal)
REFERENCES animal (brinco)
ON UPDATE CASCADE
ON DELETE CASCADE;

ALTER TABLE animal
  ADD CONSTRAINT chk_venda_status
  CHECK (
    (id_venda IS NULL AND status_animal <> 'Vendido')
    OR
    (id_venda IS NOT NULL AND status_animal = 'Vendido')
  );