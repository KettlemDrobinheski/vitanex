BEGIN;
DO $check$
BEGIN
  IF current_database() <> 'vitanex' THEN RAISE EXCEPTION 'Banco incorreto'; END IF;
END $check$;

-- Os conteúdos anteriores continuam disponíveis sem atribuição de fonte externa.
ALTER TABLE conteudos ADD COLUMN IF NOT EXISTS fonte text;
INSERT INTO conteudos (categoria,titulo,texto,fonte)
SELECT 'saude-mental', artigo.* FROM (VALUES
  ('Ansiedade', 'Sentir ansiedade diante de uma mudança é comum. Quando a preocupação ocupa grande parte do dia e dificulta atividades, conversar com a equipe de saúde pode ajudar a entender o que acontece.', 'https://bvsms.saude.gov.br/ansiedade/'),
  ('Depressão', 'A depressão pode afetar o interesse pelas atividades e a disposição. Acolher a pessoa sem cobranças e facilitar o acesso a profissionais são formas de oferecer apoio.', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/depressao'),
  ('Estresse', 'O corpo reage a situações de pressão. Demandas prolongadas podem afetar o descanso e a concentração. Reconhecer as fontes de pressão abre espaço para conversar sobre mudanças e apoio.', 'https://bvsms.saude.gov.br/estresse/'),
  ('Esgotamento emocional', 'A sobrecarga pode trazer cansaço emocional. No trabalho, o esgotamento profissional é conhecido como burnout. Compreender o contexto e avaliar o que está acontecendo exige escuta profissional.', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sindrome-de-burnout'),
  ('Qualidade do sono', 'O sono participa da memória e da recuperação do corpo. Horários regulares e um ambiente tranquilo podem favorecer o descanso. Dificuldades persistentes merecem atenção na unidade de saúde.', 'https://www.gov.br/ebserh/pt-br/comunicacao/noticias/dormir-bem-influencia-na-producao-hormonal-e-fortalece-a-imunidade-e-a-cognicao'),
  ('Autocuidado', 'O cuidado cotidiano pode incluir tempo para descansar, cultivar vínculos e encontrar atividades prazerosas. Cada pessoa tem recursos e limites diferentes. Pedir ajuda também é uma forma de cuidado.', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental'),
  ('Construindo uma rede de apoio', 'Uma rede pode incluir pessoas de confiança, grupos da comunidade e serviços de saúde. Escutar sem julgar e oferecer companhia para procurar atendimento são formas concretas de apoio.', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental'),
  ('Prevenção e promoção da saúde mental', 'Vínculos sociais, ambientes seguros e acesso ao cuidado contribuem para o bem-estar. Evitar rótulos e respeitar quem procura ajuda reduz barreiras criadas pelo preconceito.', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental')
) AS artigo(titulo,texto,fonte)
WHERE NOT EXISTS (SELECT FROM conteudos c WHERE c.categoria='saude-mental' AND c.titulo=artigo.titulo);

GRANT INSERT (perfil_id,dia,emocao), UPDATE (emocao), DELETE ON diario TO vitanex_app;
COMMIT;
