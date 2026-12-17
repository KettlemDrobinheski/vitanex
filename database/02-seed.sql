-- Executar uma vez em uma base demonstrativa recém-criada.
BEGIN;
INSERT INTO perfis (nome,tipo) VALUES
  ('Pessoa fictícia A','cidadao'), ('Pessoa fictícia B','cidadao'), ('Admin fictício','administrador');
INSERT INTO unidades (nome,municipio,tipo) VALUES
  ('UBS Aurora','Vila Exemplo','UBS'), ('CAPS Horizonte','Vila Exemplo','CAPS'),
  ('UPA Estrela','Cidade Modelo','UPA'), ('Hospital Demo','Cidade Modelo','Hospital');
INSERT INTO especialidades (nome) VALUES ('Clínica geral'), ('Psicologia'), ('Radiologia');
INSERT INTO servicos (unidade_id,especialidade_id) VALUES (1,1),(2,2),(3,1),(4,3);
INSERT INTO medicamentos (nome) VALUES ('Medicamento fictício A'),('Medicamento fictício B');
INSERT INTO estoque (unidade_id,medicamento_id,quantidade) VALUES (1,1,12),(1,2,0);
INSERT INTO agendamentos (perfil_id,servico_id,tipo,inicio,status) VALUES
  (1,1,'consulta',now()+interval '7 days','agendado'),
  (2,4,'exame',now()-interval '1 day','realizado');
INSERT INTO filas (perfil_id,servico_id) VALUES (1,4),(2,4);
INSERT INTO movimentacoes (fila_id,descricao) VALUES (1,'Entrada na fila'),(2,'Entrada na fila');
INSERT INTO notificacoes (perfil_id,mensagem) VALUES (1,'Agendamento de demonstração disponível.');
INSERT INTO diario (perfil_id,emocao,dia) VALUES (1,'Alegria',CURRENT_DATE);
INSERT INTO conteudos (categoria,titulo,texto) VALUES
  ('saude-mental','Rede de apoio','Exemplo fictício de acolhimento.'),
  ('diversidade','Inclusão','Exemplo fictício de atendimento inclusivo.');
COMMIT;
