# Corpus, evidências e limites

Este é o registro auditável por trás da skill. Mostra de onde vem cada regra, o que foi medido, o que foi inferido e o que continua em aberto.

## 1. Cobertura

| Quantidade | Valor | Procedência |
|---|---:|---|
| Posts identificados no recorte | 100 | Caderno dos 100 carrosséis (P001–P100) |
| Carrosséis confirmados (álbuns com ≥ 2 itens) | 100 | Caderno, que declara ter percorrido a grade e lido as 100 publicações |
| Capas descritas | 100 | Caderno, campo "Capa" de cada ficha |
| Sequências completas descritas | 100 | Caderno, campo "Sequência" (slide a slide) |
| Últimas telas classificadas | 100 | Caderno, campo "Última tela" (categorias exclusivas) |
| Legendas legíveis | **não quantificado** | O caderno diz ter lido as "legendas disponíveis" sem contá-las. Sete fichas citam a legenda: P015, P020, P021, P025, P054, P060 e P070. |
| Vídeos | 71 posts, 171 slides | Caderno. A leitura cobre enquadramento, texto legível e função. **Não cobre** fala, trilha nem timing dos cortes. |
| Telas conferidas no original por esta skill | **0** | Nesta sessão, a rede bloqueou o acesso a instagram.com e à newsletter. Ver seção 9. |

**Dá para chamá-los de "os 100 mais recentes"?** Segundo o caderno, sim. Em 01/12/2026, a grade exibia 346 posts. O caderno identificou 223 carrosséis e selecionou os 100 mais recentes, de 19/04/2026 (P100) a 30/11/2026 (P001), em ordem por data e horário originais, no fuso de Brasília. **Esta skill não verificou essa ordem de forma independente.** Leia todas as observações como **leitura documentada**, nunca como "conferi no original".

## 2. Recorte e ordem

- **Ordem:** decrescente por data. A verificação automática confirmou que as datas das fichas não crescem em nenhum ponto da sequência.
- **Empates de data:** há 8 pares publicados no mesmo dia (P001/P002, P003/P004, P008/P009, P024/P025, P042/P043, P045/P046, P073/P074 e P076/P077). As fichas não registram o horário. Mantivemos a ordem do caderno, que diz seguir data **e horário**. Nenhum empate afeta a centésima posição, já que P100 está sozinha em 19/04.
- **Colaborações:** o caderno cita P015 e P094 como colaborações que aparecem no endereço de outro autor. Para os demais posts, a coluna `colaboracao` do inventário registra "nao_informado".
- **Fixados e exclusões:** o caderno não detalha posts fixados nem lista reels e fotos excluídos, exceto pela diferença entre 346 posts e 223 carrosséis. Isso fica registrado como lacuna.
- **Duplicatas:** os 100 permalinks são distintos, conforme a verificação automática.

## 3. Verificações aritméticas feitas sobre o caderno

Um script leu as 100 fichas e recalculou:

| Medida | Declarado no caderno | Recalculado |
|---|---|---|
| Total de slides | 761 | 761 ✔ |
| Mediana de slides | 7 | 7 ✔ |
| Distribuição (5/6/7/8/9/10/11/12 slides) | 1/11/41/29/12/4/1/1 | igual ✔ |
| Posts com 7 ou 8 slides | 70 | 70 ✔ |
| Posts com ≥ 1 vídeo / slides em vídeo | 71 / 171 | 71 / 171 ✔ |
| Última tela: oferta / convite / participação / sem pedido | 72 / 11 / 7 / 10 | igual ✔ |
| Pedidos de palavra-chave em P004–P014 | 9 de 11 | 9 de 11 ✔ (P004, P006–P013) |

## 4. Codificação própria: o que é e como ler

Sobre as fichas, aplicamos uma codificação editorial própria, registrada nas colunas do `inventario-100.csv`. Ela foi feita por um único codificador, a partir de **paráfrases** do caderno. Casos de fronteira podem ser lidos de outro jeito. Use as contagens como ordem de grandeza e confira os IDs antes de citar um caso.

| Coluna | Tipo | Códigos |
|---|---|---|
| `familia` | 1 por post | `caso_marca`, `caso_pessoa`, `tendencia`, `proposta` (diagnóstico hipotético), `metodo` (a conta ensina seu procedimento), `institucional` (equipe, resultados próprios, evento), `debate`, `curadoria` |
| `capa_mecanismos` | múltiplo | `omissao`, `rotulo`, `cifra`, `tese_tendencia`, `pergunta`, `identificacao`, `choque`, `duplo_sentido`, `contra_crenca`, `hipotese`, `comparacao`, `incongruencia`, `metafora_visual`, `primeira_pessoa`, `promessa_utilidade`, `acontecimento`, `emprestimo` (vocabulário de outro domínio), `perifrase` (título descreve, imagem nomeia), `objeto_adiado`, `acesso` (promessa de bastidor), `ponte_negocio` (apoio que leva ao negócio do leitor) |
| `imagem_capa` | 1 por post | `identifica`, `encena`, `evidencia`, `localiza`, `ambienta`, `comparacao`, `incongruencia` |
| `funcao_s2` | 1 por post | `contextualiza`, `identifica`, `demonstra`, `revela`, `anuncia`, `evidencia`, `dramatiza`, `qualifica`, `inverte`, `redefine`, `questiona` |
| `mapa_narrativo` | 1 por post | `caso_mecanismos`, `tendencia_oportunidade`, `proposta_hipotetica`, `serie_paralela`, `lista_didatica`, `exemplos_antes_do_nome`, `investigacao_virada`, `debate`, `curadoria`, `album` |
| `trio` | sim/não | Miolo ou síntese organizados em três itens |
| `pergunta_de_aplicacao` | sim/não | Pergunta do tipo "como aplicar no seu negócio?" antes do pedido |
| `slide_conclusao` / `telas_apos_conclusao` | número | Última tela que resolve o argumento, segundo nossa leitura da ficha |
| `retorno_a_capa` | sim/não | O fim recupera a imagem ou o objeto da capa |
| `canal_do_pedido` | 1 por post | `bio`, `comentario`, `candidatura` (sem canal impresso), `legenda`, `nenhum` |
| `nerd_codificado` | múltiplo | N = ancorado em acontecimento ou tendência recente; E = entrega procedimento, critério ou lições aplicáveis; R = reforça a autoridade da própria agência; D = humor ou jogo como função de ao menos uma tela. **Definições operacionais nossas**, a confirmar com a newsletter. |
| `entrada_de_pauta` | múltiplo | As cinco entradas declaradas em P097 (`zeitgeist`, `caso`, `personagem`, `oposicao`, `dor`) ou `fora` |
| `ressalva_de_apuracao` | texto | Alegação, projeção, hipótese, troca de sujeito ou métrica, causalidade não demonstrada, promessa não paga |

**Por que algumas porcentagens passam de 100%:** nas colunas múltiplas, um post recebe mais de um código.

## 5. Frequências (base = 100 posts ou 100 capas descritas)

- **Família:** tendência 27, caso de marca 25, caso de pessoa 17, método 10, institucional 7, proposta hipotética 6, debate 6, curadoria 2.
- **Mecanismos de capa:** tese de tendência 22, cifra 19, pergunta 18, ponte para o negócio 18 (piso), rótulo 15, choque de termos 13, contra-crença 11, omissão 8, promessa de utilidade 8, comparação 7, acontecimento 7, identificação 7, duplo sentido 6, incongruência 6, hipótese 6, primeira pessoa 6, vocabulário emprestado 6, perífrase 4, objeto adiado 3, metáfora visual 2, bastidor 1. Por capa: 26 têm um código, 59 têm dois e 15 têm três ou quatro.
- **Imagem da capa:** identifica 33, encena 17, evidencia 15, localiza 11, ambienta 11, comparação 7, incongruência 6.
- **Função do S02:** contextualiza 37, identifica 21, demonstra 17, revela 7, anuncia 4, evidencia 4, dramatiza 4, qualifica 2, inverte 2, redefine 1, questiona 1.
- **Mapa narrativo:** caso → mecanismos 37, tendência → oportunidade 28, lista didática 9, série paralela 6, proposta hipotética 6, investigação com virada 5, debate 4, curadoria 2, álbum 2, exemplos antes do nome 1.
- **Trios:** 47 posts.
- **Distância entre conclusão e última tela:** 0 telas em 13 posts, 1 em 77, 2 em 8, 3 em 2.
- **Pergunta de aplicação antes do pedido:** 14 posts.
- **Retorno à imagem da capa:** 8 posts.
- **Canal do pedido:** bio 65, nenhum 16, comentário 10, candidatura sem canal 8, legenda 1.
- **N.E.R.D. (codificação operacional):** E 87, N 40, R 21, D 13.
- **Entradas de pauta:** zeitgeist 44, caso 26, personagem 18, oposição 16, dor 6, fora das cinco 14.
- **Ressalvas de apuração:** 43 posts. Das 19 capas com cifra, 13 têm ressalva.

## 6. Comparações entre grupos

Os grupos são pequenos e a codificação tem um só autor. Leia as diferenças como pistas, não como leis.

**Peças comerciais × editoriais**, separadas pela última tela. Comerciais: oferta ou convite, 83 posts. Editoriais: participação ou sem pedido, 17 posts.

| | Comerciais (83) | Editoriais (17) |
|---|---|---|
| Com vídeo | 64 | 7 |
| Mediana de slides | 8 | 7 |
| Mapas predominantes | caso → mecanismos 34, tendência 28, lista didática 9 | série paralela 5, debate 4, caso 3, curadoria 2, álbum 2 |
| Ponte para o negócio na capa | 18 | 0 |
| Função N.E.R.D. dominante | E 81 | R 9, D 7 |
| Famílias | tendência 27, caso de marca 24, caso de pessoa 16 | institucional 6, debate 5 |

[inf] A ponte para o negócio na capa anuncia a oferta do fim. Quando a estrutura não é "caso → lição", a oferta tende a sumir.

**Por período**

| | abr–jun (21) | jul–set (42) | out–nov (37) |
|---|---|---|---|
| Com vídeo | 14 | 29 | 28 |
| Última tela | oferta 20, participação 1 | oferta 31, sem pedido 6, participação 3, convite 2 | oferta 21, convite 9, sem pedido 4, participação 3 |
| Canal | bio 20 | bio 23, nenhum 9, candidatura sem canal 8 | bio 22, comentário 9, nenhum 6 |
| Pergunta de aplicação | 7 | 7 | **0** |
| Tendência como família | 9 | 14 | **4** |
| Método como família | 1 | 3 | 6 |

[inf] Em outubro e novembro, a pergunta-ponte desaparece e surge a campanha de palavra-chave nos comentários (P004–P014). A tendência perde espaço para casos e posts de método. Parte da repetição é efeito de campanha, não de estilo. Separe as duas coisas antes de copiar qualquer encerramento.

**Mecanismo de capa por família:** tendência combina tese e ponte (18 e 15 em 27). Caso de pessoa usa rótulo, cifra e choque (7, 6 e 5 em 17). Caso de marca usa cifra e pergunta (7 e 5 em 25). Método usa contra-crença e promessa de utilidade (5 e 4 em 10). Proposta usa hipótese em todos os 6 e perífrase em 3.

## 7. Declarado pela Vinci × observado

O confronto aparece na última seção do `manual-editorial.md`. Fontes declaradas consideradas: P006 (ganchos), P049 (atenção, retenção e virada), P064 (rapidez, profundidade e ângulo; objetivos por canal) e P097 (diagnóstico em quatro camadas e cinco entradas). A newsletter "POV by Vinci" (26/08/2025, N.E.R.D. e atenção → retenção → ação; e a edição sobre estratégia de canais) **não foi lida**. As referências a ela vêm só da descrição no prompt de origem.

## 8. Limites

- Números de faturamento, crescimento e mercado nas fichas são **o que a Vinci escreveu**. Não houve verificação independente.
- Não há dados de alcance, retenção por slide, salvamentos ou conversão. Nenhuma regra desta skill afirma efeito sobre o leitor. Recorrência não é eficácia.
- Não há texto literal das telas. Extensão de títulos, quebras de linha e vocabulário exato **não são mensuráveis** com este corpus.
- A análise dos vídeos não inclui áudio nem montagem temporal.
- A intenção do autor é sempre inferência.

## 9. Pendências e o insumo que resolve cada uma

| Pendência | Insumo mínimo |
|---|---|
| Confirmar a ordem e a completude dos 100 | Acesso ao perfil, ou uma exportação com permalink, data e hora de cada post do período |
| Conferir telas no original e medir títulos | Capturas numeradas por post (`P023/01-capa.png` … `NN-final.png`) ou o texto transcrito de cada tela |
| Legendas | Arquivo de texto por post (`P023/legenda.txt`) |
| Áudio e timing dos vídeos | Arquivos de vídeo ou gravações de navegação com som |
| N.E.R.D. e estratégia de canais | Acesso a pov-by-vinci.beehiiv.com (bloqueado na rede desta sessão) ou o texto das duas edições colado na conversa |
| Efeito das técnicas | Métricas por post (alcance, salvamentos, retenção por slide), com a fonte |

## 10. Como atualizar o corpus sem recodificar tudo

1. **Preserve os IDs.** Os posts novos recebem IDs novos (P101…) ou, numa nova janela, um prefixo de rodada (`R2-P001`). Registre quais IDs entraram e quais saíram do recorte.
2. **Manifesto mínimo por post:** `id, permalink, data_hora_brasilia, autoria/colaboração, n_slides, slides_com_video, legenda(s/n)`. Telas numeradas de `01-capa` a `NN-final`.
3. **Plataforma sem arquivos:** envie as mesmas informações em mensagens, um post por bloco.
4. **Lotes:** codifique em lotes de 20 e consolide ao fim de cada um. Em caso de limite de contexto, registre o **último ID concluído** e os **intervalos pendentes**.
5. **Recalcule** as frequências da seção 5 com a mesma tabela de códigos da seção 4. Códigos novos entram ao fim da tabela, com a definição.
