INSERT INTO cliente (id_cliente, nome, telefone, localidade) VALUES
(1, 'Fazenda Bela Vista', '46999990001', 'Pato Branco - PR'),
(2, 'Agropecuaria Grama Verde', '54999990002', 'Passo Fundo - RS'),
(3, 'Frigorifico ABC', '54999990003', 'Nao-Me-Toque - RS'),
(4, 'Fazenda Sorriso', '66999990004', 'Sorriso - MT'),
(5, 'Fazenda Rio Claro', '11999990005', 'Rio Claro - SP'),
(6, 'Sitio Santa Luzia', '46999990006', 'Cascavel - PR'),
(7, 'Agropecuaria Bom Gado', '48999990007', 'Chapeco - SC'),
(8, 'Cooperativa Vale Verde', '46999990008', 'Londrina - PR');

INSERT INTO fornecedor (id_fornecedor, nome, telefone, localidade) VALUES
(1, 'Ciclano de Tal', '54999980001', 'Marau - RS'),
(2, 'Fazenda XYZ', '54999980002', 'Carazinho - RS'),
(3, 'Fulano de Tal', '54999980003', 'Soledade - RS'),
(4, 'Fornecedor Sorriso Agro', '66999980004', 'Sorriso - MT'),
(5, 'Agroinsumos Sul', '54999980005', 'Caxias do Sul - RS'),
(6, 'Fazenda Boa Esperanca', '46999980006', 'Guarapuava - PR'),
(7, 'Nutri Pecuaria', '46999980007', 'Curitiba - PR');

INSERT INTO lote (id_lote, nome, tipo, status_lote, data_criacao, descricao) VALUES
(1, 'Femeas ate 24 meses de idade', 'Baia',  'Ativo', '2025-01-10', 'Lote de recria em baias'),
(2, 'Machos ate 20 meses de idade', 'Pasto', 'Ativo', '2025-02-05', 'Lote de recria a pasto'),
(3, 'Novilhos 18 meses', 'Pasto', 'Ativo', '2025-03-12', 'Animais em pasto rotacionado'),
(4, 'Lote misto', 'Baia', 'Encerrado', '2024-08-01', 'Lote de teste'),
(5, 'Lote de descarte', 'Baia',  'Encerrado', '2024-11-20', 'Animais vendidos ou abatidos');

INSERT INTO compra (id_compra, data_compra, id_fornecedor) VALUES
(1, '2025-03-01', 1),   
(2, '2025-03-15', 1),   
(3, '2025-04-10', 2),
(4, '2025-04-25', 5),
(5, '2025-05-03', 6); 

INSERT INTO venda (id_venda, data_venda, id_cliente) VALUES
(1, '2025-05-20', 1),  
(2, '2025-06-05', 2),
(3, '2025-06-18', 3),
(4, '2025-07-02', 5);  

INSERT INTO animal (brinco, idade_meses, sexo, raca, peso_kg, status_animal, data_ultima_pesagem, valor_venda_animal, valor_compra_animal, id_lote, id_compra, id_venda) VALUES
(123, 24, 'Macho', 'Angus',  450.000, 'Vendido', '2025-05-20', 4800.00, 3500.00, 4, 1, 1),
(124, 18, 'Femea', 'Brangus', 380.500, 'Confinado', '2025-05-10', NULL, 3200.00, 1, 1, NULL),
(125, 30, 'Macho', 'Hereford', 500.250, 'Morto', '2025-04-15', NULL, 3000.00, 5, 2, NULL),
(126, 12, 'Macho', 'Angus', 320.750, 'Confinado', '2025-04-20', NULL, 2800.00, 2, 3, NULL),
(127, 18, 'Macho', 'Angus', 410.000, 'Confinado', '2025-05-25', NULL, 3300.00, 3, 4, NULL),
(128, 16, 'Femea', 'Braford', 350.000, 'Confinado', '2025-05-28', NULL, 6000.00, 4, 4, NULL),
(129, 28, 'Macho', 'Nelore', 470.000, 'Vendido', '2025-06-18', 9000.00, 8000.00, 4, 5, 3),
(130, 22, 'Femea', 'Angus', 390.000, 'Vendido', '2025-07-02', 4600.00, 5400.00, 5, 5, 4);

INSERT INTO pesagem (data_pesagem, peso_kg, brinco_animal) VALUES
('2025-03-05', 410.000, 123),
('2025-04-10', 430.000, 123),
('2025-05-20', 450.000, 123),
('2025-04-01', 360.000, 124),
('2025-05-10', 380.500, 124),
('2025-03-20', 480.000, 125),
('2025-04-15', 500.250, 125),
('2025-02-10', 300.000, 126),
('2025-04-20', 320.750, 126),
('2025-05-15', 400.000, 127),
('2025-06-10', 410.000, 127),
('2025-05-05', 340.000, 128),
('2025-06-01', 350.000, 128),
('2025-05-30', 470.000, 129),
('2025-06-18', 470.000, 129),
('2025-06-10', 385.000, 130),
('2025-07-02', 390.000, 130);

INSERT INTO medicacao (nome, dose_ml, motivo, data_aplicacao, brinco_animal) VALUES
('Vermifugo X', 10.0, 'Vermifugacao de rotina', '2025-03-06', 123),
('Antibiotico Y', 5.0, 'Tratamento de infeccao', '2025-04-11', 123),
('Vitaminas Z', 8.0, 'Suplementacao', '2025-04-02', 124),
('Anti inflamatorio K', 4.0, 'Controle de dor', '2025-03-15', 123),
('Antibiotico Z', 6.0, 'Tratamento de casco', '2025-05-01', 124),
('Vermifugo Plus', 9.0, 'Controle de parasitas', '2025-05-10', 125),
('Vitaminas Mix', 7.5, 'Reforco nutricional', '2025-05-20', 127);

INSERT INTO usuarios_do_sistema (id_usuario, nome_usuario, login_usuario, senha_hash, tipo_usuario) VALUES
(1, 'Karina Bellei', 'karina', 'senha_karina', 'Administrador'),
(2, 'Guilherme Dal Bianco','guilherme', 'senha_guilherme','Administrador'),
(3, 'Giancarlo Salton', 'gian', 'senha_gian', 'Administrador'),
(4, 'Fulano de Tal', 'fulano', 'senha_fulano', 'Funcionario');
