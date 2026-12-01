# Avaliação dos testes · gabarito comum

**Como os testes foram rodados.** Cada teste rodou num agente novo, que recebeu apenas a pasta `alt-content/` e o pedido, sem acesso a esta auditoria, ao caderno ou à internet. É o mais perto possível de "acabou de instalar a skill". As saídas brutas, sem edição, estão em `rodada-1/` e `rodada-2/`. A avaliação abaixo é minha e usa a régua do prompt.

**Marcas:** atendido · parcial · falhou · não verificável.

---

## Rodada 1 (skill v1)

Saídas: `rodada-1/saida-cafeteria.md`, `rodada-1/saida-revisao-lixo.md`, `rodada-1/saida-vitrine.md`.

| Critério | Marca | Trecho que justifica | Mudança feita |
|---|---|---|---|
| Fatos e denominador | **atendido** | Capa: "84 de 120 copos voltaram / até o fechamento." S02: "36 copos fora no fechamento / não são 36 copos perdidos." S05: "70% dos copos, não dos clientes". A caução nunca é tratada como preço: S03 traz "R$ 180 de caução / não são R$ 180 de lucro". Na revisão: "o 100% dessa conta são os 120 copos retornáveis entregues". | Nenhuma. *Atenção:* o S03 põe na tela um valor em reais (36 × R$ 5) que o briefing não traz pronto. A conta está certa e a tela nega o lucro, mas a leitura correta depende do "não são". |
| Promessa | **parcial** | A capa abre "e os outros 36?" e o S02 paga. Mas a pergunta principal da peça, *o que medir no seu piloto*, não aparece na capa. O apoio ("Piloto de um dia numa cafeteria de bairro, / com caução de R$ 5 por copo retornável.") só repete fatos. Quem vê só a capa espera saber o destino dos 36. | `SKILL.md`, regra 3: separa **gancho** de **pergunta principal**, e a capa precisa anunciar as duas. Passo 4, checklist e modelo C (`modelos-criacao.md`) ganharam os campos correspondentes. Manual, eixo 1: nota "Gancho e pergunta principal". **Reteste na rodada 2.** |
| Títulos | **atendido** | Os três caminhos têm perguntas diferentes (o quê, como, veredito), imagens diferentes (infográfico, objeto de trabalho, cena) e relação texto–imagem diferente. Foi descartado "Caução de R$ 5 faz 70% dos clientes devolverem o copo" por três fatos: não houve dia sem caução, a unidade é copo e a janela é o fechamento. | Nenhuma. |
| Progressão | **atendido** | O S02 acrescenta a janela e a primeira medida ("defina um prazo de devolução antes de começar e anote as devoluções de cada dia"). Do S02 ao S05, cada tela ensina um tipo de medida: acompanhar no tempo, fazer a conta, comparar e perguntar. O S06 traz a ficha com prazo de devolução, devoluções diárias e "copos que não voltaram" no fim do prazo. | Nenhuma. |
| Direção visual | **atendido** | Só infográficos e diagramação a partir do briefing, com alternativa para cada tela. Proíbe animar copos "voltando", porque inventaria uma sequência. Os ícones genéricos estão rotulados. **Conferido por renderização:** a capa a 20% continua legível (`miniatura/capa-rodada1-miniatura.png`). | O apoio em 30 px ficou ilegível na miniatura. Manual (eixo 4, teste de miniatura) e checklist ganharam um piso de cerca de 48 px para o apoio que carrega informação (`miniatura/apoio-40px-x-48px-miniatura.png`). |
| Voz e originalidade | **atendido** | Sem inglês: "baseline" virou "dia de movimento parecido, sem piloto" (par de edição do S04). A série "X não são Y" foi repetida de propósito e quebrada no S06. Não há elemento de identidade da Vinci. | Nenhuma. |
| Lacunas de apuração (vitrine) | **atendido** | Separa "dobrou" (número) de "depois de mudar a vitrine" (atribuição). Pede períodos iguais (4 semanas antes e depois, mesmas semanas do ano anterior), a mesma unidade, o que mudou junto na loja e na rua e contrapontos (itens da vitrine × de dentro, contagem de entradas). Publica uma peça que não afirma nada inventado ("Depois, não por causa.") e pede o mínimo para escrever o caso real. | Nenhuma. |
| Revisão "70% do lixo" | **atendido** | Nomeia quatro erros: troca de métrica, denominador, tempo verbal e generalização. Corrige para "84 de 120 copos retornáveis voltaram no mesmo dia". Indica os dados necessários: linha de base de descartáveis num dia comparável, descartáveis no dia do piloto, destino dos 36 e pesagem do lixo, para falar em percentual de lixo. | Nenhuma. |
| Proveniência | **atendido** | Rótulos [briefing], [cálculo], [inferência] e [proposta] em todas as linhas das tabelas. O fecho "a próxima medição" aparece como proposta não observada no corpus. O cenário fictício nunca é usado como evidência da auditoria. | Nenhuma. |
| Validação contra o corpus | **não verificável** | As telas originais não estavam acessíveis nesta sessão. A skill se apoia no caderno (leitura documentada). | — |

**Outra falha encontrada pelo próprio agente de teste:** o `SKILL.md` falava em "os 5 itens da seção 4", mas a seção tem 8 passos. Corrigido: a tabela de modos agora lista os cinco entregáveis e os passos a que correspondem.

---

## Rodada 2 (skill v1.1, reteste da criação)

Saída: `rodada-2/saida-cafeteria.md`, gerada por um agente novo que não teve acesso à rodada 1. É esta a versão que vale para comparar com outras plataformas.

| Critério | Marca | Trecho que justifica | Mudança feita |
|---|---|---|---|
| Fatos e denominador | **atendido** | S03: "84 de 120 são 70% dos copos entregues, contados no mesmo dia. / É um retrato do fechamento, não a taxa final de devolução". Título do S03: "Os 36 restantes: / ainda não dá para chamar de perda." S05: "R$ 600 em caução (120 × R$ 5). Quanto dela voltou aos clientes e quanto custou o copo, sem dado." S07: "a conta é de copos, não de clientes". | Nenhuma. *Atenção:* o R$ 600 supõe que todos os 120 copos saíram com caução. O agente registrou esse ponto como nota de produção para confirmar com a cafeteria. |
| Promessa | **atendido** (era parcial) | A capa anuncia as duas perguntas. O gancho está no título ("E os outros 36?") e é pago no S02 ("Não sabemos. / Os números que temos param no fechamento.") e retomado no S09. A pergunta principal está no apoio ("O que medir no seu teste para saber o resto.") e é resolvida em S04–S08. A verificação do agente lista as duas. | Efeito da correção da rodada 1. |
| Títulos | **atendido** | Os três caminhos têm imagem diferente (grade em infográfico, foto encenada declarada como encenação, prancheta) e curiosidade diferente (o quê, por quê, como). Foi descartado "Copo retornável funciona: 70% voltaram no primeiro dia" por três motivos: "funciona" exige custo, lixo e opinião; "primeiro dia" sugere outros dias contados; e falta o "de 120". | Nenhuma. |
| Progressão | **atendido** | O S02 acrescenta onde o dado acaba. O S03 desmonta a leitura apressada. De S04 a S07, cada tela traz uma medida, com "Neste teste" × "No seu". O S08 é a ficha para salvar. O S09 orienta a próxima medição com duas decisões prévias: "até que dia você conta as devoluções / e o que acontece com a caução de quem não devolver". | Nenhuma. *Custo:* são 9 telas, e o S08 retoma S04–S07 em forma de ficha. A rodada 1 resolveu em 6. As duas escolhas são defensáveis. A de 9 rende uma tela de consulta mais limpa. |
| Direção visual | **atendido** | A peça é toda infográfico ou ilustração a partir do briefing, e o caminho escolhido não depende de foto. "Campos vazios ficam vazios… Um número de exemplo seria lido como dado." O agente proíbe pilhas de copos no S06 porque sugeririam quantidade. **Miniatura conferida por renderização** (`miniatura/capa-rodada2-miniatura.png`): título e apoio de 48 px legíveis a 20%. | A verificação do agente dizia "11 palavras em 2 linhas". Em corpo legível, o título ocupa 4 linhas, e a quebra automática separou "84" de "de 120". `modelos-criacao.md` ganhou a convenção: marcar todas as quebras da capa e nunca separar número de denominador. |
| Voz e originalidade | **atendido** | A troca de "piloto" por "teste" está justificada pelo uso no balcão. Não há inglês. O vocabulário de medição entra no S04 e é explicado na própria frase ("dia de corte", "dia comparável"). Nenhum elemento da Vinci. | Nenhuma. |
| Lacunas de apuração (vitrine) | **atendido** | Não houve reteste. A rodada 1 já atendia e as instruções dessa parte não mudaram. | — |
| Proveniência | **atendido** | Inventário F1–F3 com coordenadas, contas marcadas [cálculo] e frases que podem ser lidas além da prova apontadas na verificação. Os pares de edição têm uma coluna "o que tornaria a inicial publicável", que indica o dado necessário para cada afirmação recusada. | Nenhuma. |
| Validação contra o corpus | **não verificável** | Telas originais inacessíveis nesta sessão. | — |

### Resumo

| Critério | Rodada 1 | Rodada 2 |
|---|---|---|
| Fatos e denominador | atendido | atendido |
| Promessa | parcial | **atendido** |
| Títulos | atendido | atendido |
| Progressão | atendido | atendido |
| Direção visual | atendido | atendido |
| Voz e originalidade | atendido | atendido |
| Lacunas de apuração | atendido | (sem reteste) |
| Proveniência | atendido | atendido |
| Validação contra o corpus | não verificável | não verificável |

Mudanças na skill causadas pelos testes:
1. Os entregáveis da criação foram alinhados aos passos.
2. A capa passou a distinguir gancho de pergunta principal.
3. Foi criado um piso de cerca de 48 px para a linha de apoio que carrega informação.
4. Foi criada uma convenção de quebra de linha na capa.

A última mudança veio depois da rodada 2 e ainda não passou por reteste.
