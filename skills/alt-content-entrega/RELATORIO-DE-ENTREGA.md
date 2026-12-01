# alt-content · relatório de entrega

Data: 01/12/2026. Base empírica: *Caderno dos 100 carrosséis da Vinci* (recorte de 19/04 a 30/11/2026). Pacote: `skills/alt-content/` e `skills/alt-content.zip`.

## 1. Cobertura e lacunas

| Quantidade | Valor | Procedência |
|---|---:|---|
| Posts identificados | 100 | Caderno |
| Carrosséis confirmados | 100 | Caderno (leitura documentada) |
| Capas descritas | 100 | Caderno |
| Sequências completas descritas | 100 | Caderno |
| Legendas legíveis | não quantificado (7 fichas a citam) | Caderno |
| Telas que **eu** conferi no original | **0** | instagram.com e pov-by-vinci.beehiiv.com estavam bloqueados na rede desta sessão |

- **"Os 100 mais recentes"** vale segundo o caderno: 346 posts na grade, 223 carrosséis, os 100 mais recentes de P001 (30/11) a P100 (19/04). Não verifiquei a ordem de forma independente. Toda observação aparece como **leitura documentada**.
- **O que conferi:** um script recalculou as contagens do caderno, e todas batem. São 761 slides, mediana 7, 70 posts com 7 ou 8 slides, 71 posts e 171 slides com vídeo, última tela 72/11/7/10, 9 de 11 pedidos de palavra-chave entre P004 e P014, 100 permalinks distintos e ordem cronológica sem inversões. Há 8 pares de posts no mesmo dia, sem horário nas fichas. Nenhum afeta a 100ª posição.
- **O que acrescentei:** uma codificação editorial própria dos 100 posts em 13 dimensões, registrada em `referencias/inventario-100.csv` e documentada em `referencias/corpus-e-evidencias.md`. As frequências abaixo vêm dela. Ela foi feita por um único codificador, sobre paráfrases do caderno.
- **Lacunas:** a newsletter (N.E.R.D., atenção → retenção → ação, estratégia de canais) não foi lida, o texto literal das telas não está disponível (a extensão de títulos não é mensurável), não há áudio dos vídeos nem métricas de desempenho.

## 2. Achados dos oito eixos

Detalhes, exemplos por slide e demonstrações originais estão em `referencias/manual-editorial.md`.

1. **Capa.** O padrão é um gancho mais uma linha que dá ao leitor um motivo para ler. 74 capas têm dois ou mais mecanismos, e pelo menos 18 trazem uma linha de apoio que leva o assunto ao negócio de quem lê. Todas as 18 estão em peças que terminam em oferta ou convite. Os mecanismos mais frequentes são tese de tendência (22), cifra (19), pergunta (18), rótulo a reinterpretar (15) e choque de termos (13). O slide 2 **contextualiza** em 37 posts e **revela** em só 7, quase sempre depois de uma capa que omitiu um substantivo (P063, P043, P045, P068). **Decisão:** antes da capa, defina se o leitor vai querer saber *o quê*, *por quê* ou *como*. Cada resposta pede um S02 diferente.
2. **Narrativa.** Dez mapas aparecem no corpus. Dois dominam: caso → mecanismos → transferência (37 posts, mediana 7) e tendência → causa → dado → exemplos → recomendação (28, mediana 8). A demonstração hipotética (P003, P032, P048, P056) tem arquitetura fixa e mediana 10. A série paralela (6 posts, **nenhum com vídeo**) prova por acúmulo ou por variação de uma só coisa. Em 47 posts o miolo ou a síntese é um trio. A extensão parece decorrer do número de provas.
3. **Peças.** As peças recorrentes são manchete com apoio, coluna de texto ao lado do vídeo, tabela-síntese, diagrama de oferta e fonte nomeada na tela. O teste de subtração separa peças que carregam a tese (as matérias datadas de P021, a tabela de P075/S06) de peças que só convertem (P025/S08) e de imagens que parecem prova sem ser (as fotos do time ao lado do NPS em P046).
4. **Visual.** O papel principal da imagem da capa é identificar alguém (33), encenar a tese (17), mostrar evidência (15), localizar (11), ambientar (11), comparar (7) ou criar incongruência (6). Oito peças voltam ao objeto da capa no fim. O manual lista os elementos de identidade da Vinci que **não** devem ser reutilizados e traz um formato de brief executável, com procedência e alternativa.
5. **Escrita.** A entrada é coloquial (oralidade, rótulo, primeira ou segunda pessoa, vocabulário emprestado). O miolo usa substantivos filmáveis e verbos de decisão. A virada para o técnico acontece no meio, como no banco de P043 e na pizzaria de P003. Jargão em inglês aparece sem tradução (quiet luxury, AIDA, NPS). Extensão de títulos: **não verificável**.
6. **Fechos.** Em 77 posts o argumento termina na penúltima tela, e em 10 sobram duas ou três telas depois da conclusão (P025: S07 conclui, S08 pede, S09 assina). A pergunta "quer aplicar no seu negócio?" aparece em 14 posts, **todos entre abril e setembro**. Em outubro e novembro entra a campanha de palavra-chave. Parte da repetição é campanha, não estilo. O manual traz um menu de 14 fechos, dois deles propostos e não observados.
7. **Pesquisa.** 43 fichas receberam ressalva de apuração. Das 19 capas com cifra, 13 têm ressalva: troca de sujeito ou métrica (P089), troca de tempo verbal (P001), autodeclaração (P046, P012), rumor tratado como fato (P015). A cadeia **pergunta → material → alegação → prova visível → limite** e o dossiê ficam em `apuracao.md`.
8. **Título.** São nove famílias reconstruídas, cada uma do fato bruto ao verbo, com fórmulas por função, verificação de tempo verbal, sujeito e unidade, e três manchetes da referência reescritas com a promessa correta.

**Comparações entre grupos** (`corpus-e-evidencias.md`, seção 6):
- As peças editoriais (17) usam série, debate, curadoria e álbum, têm menos vídeo (7 de 17) e nunca trazem ponte para o negócio na capa.
- A tendência cai de 23 posts (abril a setembro) para 4 (outubro e novembro).

**Declarado × observado:** as cinco entradas de pauta de P097 cobrem 86 posts. A "dor do público" é a principal em só 6, e o que fica de fora é sobretudo reforço da própria agência (propostas, equipe, método). O repertório de curiosidade, conflito e inversão declarado em P049 corresponde ao observado nas capas.

## 3. Calibração: os oito casos do prompt e outro mecanismo para cada decisão

| Caso | Decisão editorial | Mecanismo do caso | Outro post, outro mecanismo |
|---|---|---|---|
| 1. Café nas raves (P063) | O que fazer depois de responder à pergunta da capa | S02 revela e a segunda pergunta passa a ser por que importa ao negócio | **P085** segura a pergunta até o S05 com três telas de contexto. **P068** revela o autor no S02 e, na mesma tela, abre o paradoxo entre recepção e bilheteria. |
| 2. Pizzaria, Natura, Friboi (P003, P032, P048) | Demonstrar antes de nomear | Formatos completos antes do método. Ao trocar de setor, mudam cena, personagem e papel do produto | **P031** nomeia antes (seis perguntas) e preenche depois com a própria agência como exemplo. **P006** mostra três exemplos e nomeia no S05. Regra que serve à ALT: premissa filmável, personagem recorrente, função do produto e o nome do método depois do primeiro formato completo. |
| 3. Sacola (P025) | A imagem como demonstração | Objeto constante, contexto variável | **P019** faz o inverso: o pedestal fica e o objeto muda. **P054** acumula pares de produtos até o leitor poder julgar. |
| 4. Banco e polimatia (P043, P002/P065) | Onde muda o registro | Pergunta cotidiana que leva a vocabulário de campanha. Frase repetida sobre retratos diferentes | **P003**: o condicional dá lugar a substantivos filmáveis. **P078/S04**: o rodapé troca o sujeito da geração para a empresa. |
| 5. Sacola, política, evento, curadoria | Separar conclusão, pedido e assinatura | S07, S08 e S09 em P025. Pergunta devolvida em P021. Foto de palco em P077. Pintura e piada em P035 | **P075/S06**: tabela-síntese paga a promessa antes da oferta. **P078**: o raciocínio fecha no S06 e o S07 só apresenta a equipe. **P046**: a informação comercial vai no miolo e o fim pede uma escolha entre programas. |
| 6. A Vinci explica (P097, P049, canais) | Método declarado | Cinco entradas, quatro camadas, atenção → retenção → virada | Confronto no manual (seção final). **P064** declara rapidez, profundidade e ângulo. **P006** explica o gancho com exemplos. A newsletter de canais ficou pendente. |
| 7. Manchetes que erram (P089, P001, P015) | Promessa honesta | Troca de sujeito ou métrica, de tempo verbal e de certeza | Reescritas no eixo 8 do manual. Contraexemplo completo de P015 em `pecas-anotadas.md`. **P075/S02** separa o realizado do projetado no próprio texto, o acerto equivalente. |
| 8. Os três ganchos do noivo (P006) | A pergunta em palavras de leitor | Exemplos, depois nome, distinção entre parar e ficar, filtro de relevância | Virou a regra 3 do `SKILL.md` e um campo obrigatório do modelo de capa. Anotado slide a slide em `pecas-anotadas.md`. |

## 4. O pacote

```
alt-content/
├── SKILL.md                          fluxo, critérios transversais, checklist, quando consultar o quê
└── referencias/
    ├── manual-editorial.md           os 8 eixos, padrões com contagem, exemplos P###/S##, demonstrações originais
    ├── apuracao.md                   ficha e dossiê, o que cada material comprova, roteiro por tipo de pauta
    ├── modelos-criacao.md            exploração, brief, 3 capas, sequência, fecho, verificação, entrada incompleta
    ├── modelos-revisao.md            protocolo de 6 leituras, catálogo de falhas, formato de revisão, pares de edição
    ├── pecas-anotadas.md             P043, P025, P006 narrados + contraexemplo P015
    ├── corpus-e-evidencias.md        cobertura, verificações, codificação, frequências, comparações, limites, atualização
    └── inventario-100.csv            uma linha por post, com 25 colunas
```

**Para instalar:** no Claude Code, copie a pasta `alt-content/` para `~/.claude/skills/` (uso pessoal) ou para `.claude/skills/` de um projeto. No claude.ai, envie `alt-content.zip` na área de Skills das configurações. A skill não depende de integração, de acesso à internet nem do caderno.

## 5. Testes

Cada teste rodou num agente novo, que recebeu só a pasta da skill e o pedido. As saídas brutas, sem edição, estão em `testes/rodada-1/` e `testes/rodada-2/`. A avaliação completa pelo gabarito está em `testes/AVALIACAO.md`, e as renderizações da capa em `testes/miniatura/`.

- **Rodada 1:** cafeteria, revisão da frase do lixo e vitrine. Oito critérios atendidos. **Promessa parcial**, porque a capa anunciava o gancho ("e os outros 36?") mas não a pergunta principal (o que medir). Validação contra o corpus não verificável.
- **Correções na skill:** gancho × pergunta principal (regra 3, passo 4, checklist, modelo C), piso de cerca de 48 px para o apoio informativo (vindo da renderização em miniatura) e alinhamento dos entregáveis da criação.
- **Rodada 2:** reteste da cafeteria. Todos os critérios verificáveis atendidos. A renderização revelou uma quebra de linha automática que separava "84" de "de 120", e isso virou uma convenção nova em `modelos-criacao.md`, ainda sem reteste.

## 6. O que permanece provisório e o insumo que resolve cada ponto

| Provisório | Insumo que resolve |
|---|---|
| Ordem e completude dos 100 | Exportação do perfil com permalink, data e hora de cada post entre 19/04 e 30/11/2026 |
| Observações sobre telas (todas leitura documentada) | Capturas numeradas por post (`P023/01-capa.png` …) ou o texto transcrito de cada tela |
| Extensão de títulos e de blocos de texto | O mesmo texto transcrito |
| Legendas | `P023/legenda.txt` por post |
| N.E.R.D. e estratégia de canais | Liberar o host pov-by-vinci.beehiiv.com na rede do ambiente ou colar o texto das duas edições |
| Áudio, trilha e timing dos vídeos | Arquivos de vídeo com som |
| Efeito de qualquer técnica sobre o leitor | Métricas por post (alcance, salvamentos, retenção por slide), com a fonte |
| Codificação de um só autor | Uma segunda codificação independente de 20 posts para medir concordância |
