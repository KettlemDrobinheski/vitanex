# VITANEX

**Tecnologia que conecta. Saúde que acolhe.**

Apresentação oral de Kettlem Drobinheski Bernardo para o 1º Hackathon Tech Girls · 21 de dezembro de 2026

Duração sugerida de 1min35s, acompanhando o [vídeo sem áudio](VITANEX-demo.mp4). Também pode ser apresentada ao vivo com a opção **Experimentar demonstração**.

## 0–10 s · O problema

Uma pessoa cancela uma consulta. Outra espera pelo mesmo atendimento. Como aproveitar esse horário e mostrar à pessoa que está na fila o que mudou?

## 10–15 s · O portal

Eu sou a Kettlem e criei o VITANEX para organizar o cuidado do cidadão.

## 15–35 s · A fila em movimento

Aqui, o visitante ocupa a segunda posição. Uma vaga aparece e atende quem estava à frente. Agora o visitante é o primeiro. Com a próxima liberação, o sistema verifica se ele pode ocupar o horário, cria o agendamento e envia uma notificação interna. Cada mudança fica no histórico.

## 35–50 s · Da consulta à unidade

Na agenda, o cidadão pode confirmar a presença ou cancelar. Também consegue pesquisar uma unidade por especialidade e consultar a disponibilidade simulada de medicamentos antes de planejar o deslocamento.

## 50–65 s · A rotina da família

Posso escolher um perfil fictício para organizar lembretes. O calendário reúne esses cuidados, as vacinas e os compromissos da agenda. A faixa etária que escolho também define o guia exibido no painel.

## 65–90 s · Prevenção e privacidade

O portal tem cinco carteiras de vacinação e guias sobre saúde sexual, inclusão e saúde mental. As informações educativas indicam as fontes oficiais. Os registros de vacinação ficam no navegador. A API usa a sessão de cada pessoa para consultar sua agenda no PostgreSQL. O projeto está validado em ambiente local.

## 90–95 s · Encerramento

O VITANEX é uma demonstração independente, com dados fictícios e sem vínculo oficial com o SUS.

## Apoio para perguntas da banca

**Como a aplicação evita que a mesma vaga seja usada duas vezes?**

A API processa a mudança na agenda em uma transação. O PostgreSQL restringe a ocupação simultânea de uma vaga. Na demonstração, a ordem considera a entrada na fila e as condições de elegibilidade cadastradas. A simulação não define prioridade clínica real.

**O que acontece ao sair?**

O servidor revoga a sessão. O visitante temporário perde acesso à agenda. Os lembretes manuais da aba são limpos na saída. As carteiras locais exigem exclusão no navegador.

**O que está pronto para demonstrar?**

A interface React e a API Node.js funcionam com PostgreSQL local. A publicação em Neon, Vercel e HostGator foi autorizada e aguarda acesso e validação externa. Para apresentar sem conexão, use o MP4 local.
