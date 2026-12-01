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

*(em andamento)*
