# Pesquisa de Mercado: Plataforma de Venda de Seguros contra Sinistros/Calamidades

**Data:** 2026-02-13
**Projeto:** Seg360 - Plataforma de Seguros contra Calamidades

---

## 1. O PROBLEMA (e por que a ideia tem fundamento)

Os numeros sao alarmantes e validam a tese:

- **R$ 732 bilhoes** em prejuizos por desastres no Brasil entre 2013 e 2024 ([CNM](https://cnm.org.br/comunicacao/noticias/brasil-registra-mais-de-r-732-bilhoes-em-prejuizos-por-conta-de-desastres-entre-2013-e-2024))
- **US$ 12 bilhoes** de prejuizo so em 2024, com destaque para o RS (US$ 5 bi) e secas (US$ 6 bi) ([Brasil 61](https://brasil61.com/n/desastres-naturais-causam-r-32-bi-em-prejuizos-em-2024-bras2411736))
- **3.620 alertas** do Cemaden em 2024 — recorde historico ([Agencia Gov](https://agenciagov.ebc.com.br/noticias/202501/cemaden-registra-recorde-de-alertas-e-mais-de-1-6-mil-ocorrencias-de-desastre-no-brasil-em-2024))
- Em 2025, ja sao **R$ 28,5 bilhoes** em prejuizos ate abril, afetando 5,9 milhoes de pessoas ([CNM](https://cnm.org.br/comunicacao/noticias/desastres-em-2025-ja-afetam-milhoes-e-expoem-urgencia-de-apoio-aos-municipios-alerta-cnm))

**O gap de cobertura e enorme:**
- Apenas **20%** das residencias brasileiras tem seguro residencial ([Fenacor](https://www.fenacor.org.br/noticias/cobertura-de-alagamento-tem-valores-reduzidos))
- Dessas, **menos de 1%** tem cobertura para alagamento/enchente
- Ou seja: **menos de 0,14%** dos lares brasileiros estao protegidos contra enchentes ([InfoMoney](https://www.infomoney.com.br/minhas-financas/seguro-residencial-tem-que-cobrir-alagamentos-e-inundacoes-veja-mitos-e-verdades/))
- A cobertura de enchente **nao vem no plano basico** — precisa ser contratada a parte, e a maioria das pessoas nem sabe disso

---

## 2. TAMANHO DO MERCADO

| Indicador | Dado |
|---|---|
| Residencias no Brasil | ~90 milhoes |
| Com seguro residencial | ~18 milhoes (20%) |
| Com cobertura de enchente | ~126 mil (0,14%) |
| Mercado potencial nao coberto | **~89,8 milhoes de lares** |
| Crescimento do setor segurador | 8-10% ao ano ([CNseg](https://cnseg.org.br/noticias/setor-segurador-crescera-acima-de-10-em-2025)) |
| Perdas globais com catastrofes (seguradas) | US$ 137-145 bi/ano ([CNseg](https://noticiasdoseguro.org.br/noticias/perdas-seguradas-com-catastrofes-naturais-atingem-us-137-bilhoes-em-2024-projecao-e-ainda-maior-para-2025)) |

O governo brasileiro iniciou um debate (considerado **tardio**) sobre seguro de catastrofe com a Portaria Susep 8.432/2025 ([SEGS](https://www.segs.com.br/seguros/437326-seguro-de-catastrofe-brasil-inicia-debate-considerado-tardio)), o que indica que regulamentacao favoravel esta a caminho.

---

## 3. CONCORRENTES E PLAYERS EXISTENTES

| Player | Modelo | Diferencial |
|---|---|---|
| **ProtectMe** | Plataforma para corretores virarem e-commerce | Cotacao self-service ([site](https://protectme.com.br/corretores.portal)) |
| **SUTHUB (ZeroCode)** | White-label para seguradoras/corretores | Canal de vendas em <10 min ([CQCS](https://cqcs.com.br/noticia/suthub-inova-no-cqcs-insurtech-inovacao-2024-com-solucao-que-agiliza-a-venda-de-seguros/)) |
| **Thinkseg** | Marketplace hub de seguros | Pay-per-use, integrador |
| **MAG Venda Digital** | Plataforma propria da seguradora | 90% das vendas sao digitais |
| **Segfy, Lojacorr** | SaaS para gestao de corretoras | Multicalculo, CRM |

**Nenhum deles tem foco especifico em seguros contra calamidades/desastres naturais.** Este e o diferencial competitivo.

---

## 4. CENARIO REGULATORIO — FAVORAVEL

- **Autorregulacao de corretores**: A SUSEP eliminou a necessidade de habilitacao direta, facilitando a entrada de novos corretores ([SUSEP FAQ](http://www.susep.gov.br/menu/autorregulacao-do-mercado-de-corretores-perguntas-e-respostas))
- **Sandbox Regulatorio**: A SUSEP permite que insurtechs testem modelos inovadores em ambiente controlado ([Insurtech.com](https://www.insurtech.com.br/guia/o-que-e-sandbox-regulatorio-da-susep/))
- **Open Insurance**: APIs padronizadas permitirao compartilhar dados entre seguradoras, bancos e insurtechs — isso viabiliza a plataforma multi-seguradoras ([SUSEP Open Insurance](https://www.gov.br/susep/pt-br/assuntos/open-insurance))
- **COP30 no Brasil**: O mercado de seguros ganha protagonismo na agenda climatica ([SEGS](https://www.segs.com.br/seguros/436973-com-a-cop30-mercado-de-seguros-ganha-protagonismo-na-agenda-climatica-e-acelera-inovacao-no-brasil))

---

## 5. MODELO DE NEGOCIO SUGERIDO

### Estrutura: Marketplace vertical de seguros contra calamidades

```
+---------------------------------------------------+
|              PLATAFORMA SEG360                     |
|                                                    |
|  +------------+  +------------+  +------------+   |
|  | Seguradoras|  | Corretores |  |  Clientes  |   |
|  |  parceiras |  |  afiliados |  |   finais   |   |
|  +-----+------+  +-----+------+  +-----+------+   |
|        |               |               |           |
|        +---------------+---------------+           |
|                        v                           |
|         Motor de Cotacao + Educacao                |
|         + Simulacao de Risco por CEP               |
|         + Comparador de coberturas                 |
+---------------------------------------------------+
```

### Fontes de Receita

| Fonte | Descricao |
|---|---|
| **Comissao por venda** | % sobre cada apolice vendida (padrao mercado: 15-30%) |
| **SaaS para corretores** | Mensalidade para corretores usarem a plataforma |
| **Lead qualificado** | Venda de leads para corretores ([modelo Mercado Lead](https://www.textecnologia.com.br/blog/marketplace-de-seguros)) |
| **White-label** | Licenciamento da plataforma para corretoras |

---

## 6. DIFERENCIAIS COMPETITIVOS SUGERIDOS

1. **Educacao sobre risco**: Simulador visual que mostra o risco de calamidade **por CEP** (usando dados publicos do Cemaden/IBGE)
2. **Comparador de coberturas**: Mostrar claramente o que cada apolice cobre e **o que NAO cobre** (resolver o problema identificado)
3. **Foco vertical**: Especializar em seguros contra calamidade (enchente, deslizamento, vendaval, granizo) — ninguem faz isso hoje
4. **Onboarding de corretores**: Facilitar que corretores tradicionais vendam digitalmente atraves da plataforma
5. **Alertas integrados**: Conectar com dados do Cemaden para notificar clientes em areas de risco (gera urgencia e conversao)

---

## 7. VIABILIDADE — AVALIACAO

| Criterio | Avaliacao | Justificativa |
|---|---|---|
| **Demanda** | Alta | 89M de lares sem cobertura + desastres crescentes |
| **Regulacao** | Favoravel | Open Insurance + Sandbox + desregulacao de corretores |
| **Concorrencia direta** | Baixa | Nenhum player focado neste nicho |
| **Timing** | Excelente | Pos-tragedia RS, COP30, debate de seguro catastrofe |
| **Barreira tecnica** | Media | Integracoes com seguradoras + APIs Open Insurance |
| **Investimento inicial** | Medio | MVP pode comecar com 2-3 seguradoras parceiras |
| **Escalabilidade** | Alta | Marketplace escala com mais corretores e seguradoras |

---

## 8. RISCOS PRINCIPAIS

1. **Seguradoras podem restringir cobertura** em areas de alto risco (ja aconteceu no RS pos-enchente — [Fenacor](https://www.fenacor.org.br/noticias/seguradoras-estao-assustadas-com-a-calamidade))
2. **Dependencia regulatoria** — mudancas na SUSEP podem afetar o modelo
3. **Educacao do consumidor** — convencer pessoas a pagar por algo "que talvez nunca aconteca" e o maior desafio de vendas
4. **Integracao com seguradoras** — cada uma tem sistemas diferentes; o Open Insurance vai ajudar, mas ainda esta em implementacao

---

## 9. POR QUE AS PESSOAS NAO COMPRAM SEGURO (E COMO VENDER MESMO ASSIM)

### 9.1 As Barreiras Psicologicas — O Problema Real

O maior desafio nao e o produto. E o cerebro humano. A economia comportamental explica por que as pessoas resistem a comprar seguros:

| Vies Cognitivo | O que acontece | Impacto na venda |
|---|---|---|
| **Vies do Otimismo** | "Isso nunca vai acontecer comigo" | Pessoa subestima a probabilidade de enchente/desastre na sua regiao |
| **Vies do Presente** | Priorizar o imediato sobre o futuro | Prefere gastar R$50/mes em streaming do que em protecao |
| **Aversao a Perda** | Medo de perder > desejo de ganhar | Pagar seguro "parece jogar dinheiro fora" se nada acontece |
| **Vies do Default** | Ficar na inercia, nao agir | Se nao e obrigatorio, nao contrata |
| **Falta de tangibilidade** | Seguro e "invisivel" | Nao da pra tocar, ver ou sentir o produto |

Fontes: [Axis Capital - Behavioral Economics and Insurance](https://www.axiscapital.com/behavioral-economics-and-insurance-choices), [McKinsey - Nudges in Insurance](https://www.mckinsey.com/industries/financial-services/our-insights/insurance-blog/behavioral-science-in-insurance-nudges-improve-decision-making)

### 9.2 Barreiras Especificas do Mercado Brasileiro

Pesquisa academica e de mercado identifica fatores adicionais no Brasil ([MindMiners](https://mindminers.com/blog/mercado-segurador-e-os-brasileiros/), [InsurTalks](https://www.insurtalks.com.br/posts/se-a-moradia-e-mais-comum-que-o-carro-por-que-o-seguro-residencial-nao-ocupa-o-mesmo-espaco-que-o-seguro-auto)):

1. **Percepcao errada de preco**: Pessoas acham que seguro residencial custa igual ao de carro. Na verdade, custa **R$15 a R$50/mes** para cobertura basica
2. **Falta de educacao financeira**: Nao entendem como funciona, o que cobre, como acionar
3. **Lacuna cultural**: Carro = risco obvio. Casa = "sempre esteve aqui, nao vai acontecer nada"
4. **Burocracia**: Processo de contratacao complexo afasta o consumidor
5. **Comunicacao deficiente**: Seguradoras usam linguagem tecnica e confusa
6. **Renda**: Nem todas as camadas da populacao veem o seguro como acessivel

### 9.3 ESTRATEGIA DE VENDA: Como Quebrar Cada Barreira

A plataforma precisa ser desenhada como uma **maquina de conversao comportamental**, nao apenas um catalogo de seguros.

#### ESTRATEGIA 1: Tornar o Risco Visivel e Pessoal (mata o Vies do Otimismo)

```
+----------------------------------------------------+
|  SIMULADOR DE RISCO POR CEP                        |
|                                                     |
|  Digite seu CEP: [01310-100]                        |
|                                                     |
|  Resultado:                                         |
|  +----------------------------------------------+  |
|  | Seu bairro: Bela Vista, SP                    |  |
|  | Risco de alagamento: ALTO                     |  |
|  | Ocorrencias nos ultimos 12 meses: 7           |  |
|  | Prejuizo medio por ocorrencia: R$ 45.000      |  |
|  |                                                |  |
|  | Voce esta protegido? [Ver opcoes de seguro]   |  |
|  +----------------------------------------------+  |
+----------------------------------------------------+
```

- Usar dados **publicos do Cemaden, IBGE, Defesa Civil** para calcular risco por CEP
- Mostrar **historico real** de desastres naquela regiao
- Mostrar **fotos/videos reais** de sinistros na regiao (impacto emocional)
- "Seu vizinho a 3 quadras perdeu tudo em abril. Voce esta protegido?"

#### ESTRATEGIA 2: Ancoragem pelo Prejuizo, nao pelo Preco (usa a Aversao a Perda a seu favor)

**NAO dizer:** "Seguro residencial por apenas R$35/mes"
**DIZER:** "Uma enchente custa em media R$45.000. Proteja tudo por menos que um cafe por dia"

| Framing Errado | Framing Correto |
|---|---|
| "Contrate nosso seguro" | "Quanto voce perderia se sua casa alagasse amanha?" |
| "Plano a partir de R$29" | "R$45.000 de prejuizo medio vs R$29/mes de protecao" |
| "Cobertura completa" | "Seu seguro atual NAO cobre enchente. Sabia disso?" |

O gatilho mais poderoso para seguros e a **aversao a perda**: as pessoas temem perder mais do que desejam ganhar. A comunicacao da plataforma deve sempre focar no que a pessoa **perde sem seguro**, nao no que ela ganha com ele ([Agger - Gatilhos Mentais para Corretoras](https://www.agger.com.br/blog/7-gatilhos-mentais-mais-poderosos-para-corretoras-de-seguros/)).

#### ESTRATEGIA 3: Prova Social Hiperlocal (mata a Inercia)

- "823 familias no seu bairro ja se protegeram este mes"
- "Depois da enchente de marco, contratacoes na sua regiao aumentaram 340%"
- **Depoimentos em video** de pessoas que acionaram o seguro apos um desastre vs. vizinhos que perderam tudo
- Ranking de bairros mais protegidos vs. mais vulneraveis

#### ESTRATEGIA 4: Eliminar Friccao (mata a Burocracia)

Inspirado no modelo **Lemonade** (caso de sucesso global — [HBS Case Study](https://www.hbs.edu/faculty/Pages/item.aspx?num=56493)):

| Processo Tradicional | Na Plataforma Seg360 |
|---|---|
| Ligar para corretor | Cotacao online em 60 segundos |
| Esperar proposta por email | Resultado instantaneo na tela |
| Ler 20 paginas de contrato | Resumo visual do que cobre/nao cobre |
| Assinar papel | Assinatura digital |
| Esperar dias para ativar | Apolice ativa em minutos |
| Acionar sinistro por telefone | Acionar pelo app com fotos |

A Lemonade prova que isso funciona: **98% das vendas sao automatizadas via IA**, gerando US$ 1 bilhao em premios ([Insurnest](https://insurnest.com/blog/lemonade-insurance-case-study/)).

#### ESTRATEGIA 5: Gatilhos de Urgencia Natural (o clima vende por voce)

A plataforma deve ter um **motor de alertas integrado**:

```
ALERTA: Chuvas fortes previstas para sua regiao nos proximos 3 dias.
Historico: Ultimas chuvas neste nivel causaram alagamentos em 12 bairros.
Voce esta protegido? [Sim, tenho seguro] [Quero me proteger agora]
```

- Integrar com APIs do **Cemaden/INMET** para previsoes
- Enviar push/WhatsApp/SMS antes de eventos climaticos
- **Nao e oportunismo** — e informacao util + opcao de protecao
- Pico de conversao: nos 7 dias APOS um desastre, a busca por seguros dispara. A plataforma precisa estar pronta para captar esse momento

#### ESTRATEGIA 6: Micro-Seguros e Entrada Facilitada (mata a barreira de renda)

- Oferecer **planos a partir de R$9,90/mes** com cobertura basica
- Modelo de **assinatura mensal** sem fidelidade (como streaming)
- Pagamento via **Pix** (sem necessidade de cartao de credito)
- Upgrade gradual: comeca com basico, plataforma sugere melhorias ao longo do tempo

### 9.4 FUNIL DE CONVERSAO PROPOSTO

```
TOPO (Consciencia)
  |  Conteudo educativo sobre desastres na regiao
  |  Simulador de risco por CEP (viral/compartilhavel)
  |  Alertas climaticos (utilidade real)
  v
MEIO (Consideracao)
  |  Comparador mostrando que seguro atual NAO cobre calamidade
  |  Calculadora de prejuizo vs custo do seguro
  |  Depoimentos de pessoas que acionaram
  v
FUNDO (Conversao)
  |  Cotacao em 60 segundos
  |  Planos a partir de R$9,90
  |  Contratacao 100% digital
  v
POS-VENDA (Retencao + Indicacao)
     Alertas climaticos continuos (valor real)
     Desconto por indicacao
     Dashboard mostrando "voce esta protegido"
```

---

## 10. POR QUE CORRETORES USARIAM SUA PLATAFORMA (Visao Estrategica B2B)

### 10.1 As Dores Reais do Corretor Hoje

Para entender por que viriam, e preciso entender o que **doi** hoje ([InfoMoney](https://www.infomoney.com.br/minhas-financas/corretor-de-seguros-ganha-ate-r-100-mil-mas-ja-se-ve-engolido-pela-tecnologia-qual-e-o-futuro-da-profissao/)):

| Dor | Detalhe |
|---|---|
| **Prospeccao dificil** | Sobrevivencia de 1 a 3 anos ate ter carteira solida. Maioria desiste antes |
| **Dependencia de indicacao** | Sem marketing digital, depende de boca a boca |
| **Operacao manual** | Planilhas, WhatsApp, email — sem sistema integrado |
| **Sem leads** | Nao tem como gerar demanda, espera o cliente chegar |
| **Comissao concentrada em auto** | 70% da receita vem de auto, que tem comissao baixa (10-25%) |
| **Sem autoridade/marca** | Corretor pequeno nao tem presenca digital |
| **Tecnologia cara** | Plataformas como Segfy/Agger custam e tem curva de aprendizado |

### 10.2 O que a Seg360 Oferece ao Corretor (Proposta de Valor B2B)

| O que o corretor ganha | Como a plataforma entrega |
|---|---|
| **Leads quentes** | Plataforma gera demanda (SEO, alertas, simulador) e distribui leads por regiao |
| **Nicho lucrativo** | Seguro residencial paga comissao de **30-40%** vs 10-25% do auto ([Carteira Segura](https://carteirasegura.com.br/corretor-de-seguros/quanto-ganha-um-corretor-de-seguros/)) |
| **Ferramenta gratis para comecar** | Freemium — usa a plataforma de graca, paga % quando vende |
| **Autoridade no nicho** | Perfil do corretor na plataforma como "especialista em protecao contra calamidades" |
| **Conteudo pronto** | Materiais de venda, posts para redes sociais, simulador para usar com clientes |
| **Menos burocracia** | Cotacao, proposta e contratacao tudo dentro da plataforma |
| **Carteira diversificada** | Adiciona produto novo (calamidade) sem custo de aquisicao |

### 10.3 Modelo de Atracao de Corretores (Estrategia de Rede)

#### Fase 1: Os Primeiros 50 Corretores (Tracao)

```
Estrategia: "Founding Brokers Program"

- Selecionar 50 corretores em regioes de alto risco (RS, RJ, SP litoral, BA)
- Oferecer: Plataforma 100% gratuita por 12 meses
- Oferecer: Leads exclusivos da regiao
- Oferecer: Comissao cheia (sem take rate da plataforma no 1o ano)
- Em troca: Feedback constante + depoimentos + co-criacao do produto
```

#### Fase 2: Crescimento Organico (Escala)

```
Estrategia: "Corretor indica Corretor"

- Cada corretor que indicar outro ganha bonus de R$100
  por venda do indicado (nos primeiros 3 meses)
- Ranking de corretores com mais vendas (gamificacao)
- Certificacao "Especialista Seg360 em Protecao Climatica"
```

#### Fase 3: Assessorias e Redes (Aceleracao)

```
Estrategia: Parcerias com assessorias de seguros

- Assessorias (como Lojacorr, Rede Agger) ja agregam centenas de corretores
- Oferecer integracao white-label para assessorias
- A assessoria ganha overriding sobre vendas dos seus corretores na plataforma
```

### 10.4 Modelo de Receita com Corretores

```
+------------------------------------------------------------------+
|  PLANO GRATUITO (Atracao)                                         |
|  - Acesso ao simulador de risco                                   |
|  - Ate 5 cotacoes/mes                                             |
|  - Take rate: 30% da comissao do corretor                         |
+------------------------------------------------------------------+
|  PLANO PRO - R$99/mes (Retencao)                                  |
|  - Cotacoes ilimitadas                                            |
|  - Leads da regiao                                                |
|  - Materiais de marketing personalizados                          |
|  - Take rate: 15% da comissao                                     |
+------------------------------------------------------------------+
|  PLANO ENTERPRISE (Assessorias)                                   |
|  - White-label                                                    |
|  - API de integracao                                              |
|  - Dashboard de gestao de equipe                                  |
|  - Negociacao customizada                                         |
+------------------------------------------------------------------+
```

### 10.5 O Efeito de Rede (Por que o Marketplace Vence)

```
Mais corretores → Mais cobertura geografica → Mais confianca do consumidor
       ↑                                              |
       |                                              v
Melhor reputacao ← Mais vendas ← Mais leads ← Mais usuarios
```

O marketplace cria um **ciclo virtuoso**:
- Quanto mais corretores, mais regioes cobertas
- Quanto mais regioes, mais consumidores encontram a plataforma
- Quanto mais consumidores, mais leads para corretores
- Quanto mais leads, mais corretores querem entrar

Esse e o mesmo efeito que tornou iFood, Uber e Airbnb dominantes: **quem cria a rede primeiro, vence**.

---

## 11. CASO DE REFERENCIA: LEMONADE

A Lemonade Insurance e a principal referencia global para este modelo ([London Business School](https://www.london.edu/think/how-lemonade-tore-up-the-insurance-rulebook)):

| Metrica | Lemonade | Aplicacao na Seg360 |
|---|---|---|
| Vendas automatizadas | 98% via IA | Cotacao em 60s, sem ligacao |
| Crescimento de premios | +26% ao ano | Mercado BR cresce 8-10% |
| Sinistro pago em | 3 segundos (recorde) | Processo digital com fotos |
| Modelo de receita | Taxa fixa + devolve sobra | Transparencia gera confianca |
| Estrategia de expansao | Produto a produto, pais a pais | Regiao a regiao no Brasil |

---

## 12. CONCLUSAO GERAL

### A ideia e viavel. O timing e excelente. O mercado esta aberto.

**Do lado do consumidor:**
- O problema nao e falta de necessidade — e falta de consciencia e friccao no processo
- A plataforma resolve isso com: educacao visual (simulador de risco), comunicacao baseada em aversao a perda, processo sem burocracia e micro-seguros acessiveis
- Eventos climaticos crescentes criam "momentos de conversao" naturais

**Do lado do corretor:**
- Corretores buscam leads, nicho lucrativo e ferramentas digitais
- A plataforma oferece os tres, com modelo freemium que elimina risco de entrada
- Seguro residencial/calamidade paga comissao de 30-40% (mais que auto)
- O efeito de rede do marketplace cria barreira competitiva

**Riscos mitigaveis:**
- Educacao do consumidor → resolvido pelo simulador de risco e alertas
- Resistencia de corretores → resolvida pelo modelo gratuito + leads
- Integracao com seguradoras → comeca com 2-3 parceiras, escala com Open Insurance

### Proximos Passos Sugeridos

- [ ] Estruturar um PRD (Product Requirements Document) para a plataforma
- [ ] Definir a arquitetura tecnica do sistema
- [ ] Criar um modelo financeiro basico (projecao de receita)
- [ ] Planejar o MVP (escopo minimo para lancar)
- [ ] Identificar seguradoras parceiras potenciais
- [ ] Validar modelo com corretores (entrevistas)
- [ ] Prototipar o simulador de risco por CEP (feature viral)
- [ ] Mapear APIs publicas do Cemaden/INMET para alertas

---

## 13. COMO VENDER PELA PLATAFORMA — MODELOS JURIDICOS

### 13.1 Os 5 Caminhos Legais para Vender Seguros no Brasil

#### Modelo 1: Corretora de Seguros Digital (mais direto)

```
Seg360 (CNPJ como Corretora) <--> Seguradoras parceiras
         |
         v
    Plataforma Seg360
         |
         v
    Cliente final
```

- Registrar CNPJ como corretora de seguros na SUSEP
- A plataforma e o canal de venda digital
- Comissao direta das seguradoras (15-40%)
- Pode ter corretores associados que vendem pela plataforma

**Pros:** Controle total, comissao cheia, pode operar imediatamente
**Contras:** Precisa de registro na SUSEP, responsabilidade regulatoria

#### Modelo 2: Plataforma de Tecnologia (SaaS) — sem vender seguro diretamente

```
Seguradoras <--> Corretores (registrados na SUSEP)
                    |
                    v
              Plataforma Seg360 (ferramenta)
                    |
                    v
              Cliente final
```

- A Seg360 nao vende seguro — fornece a tecnologia
- Corretores registrados usam a plataforma para cotar/vender
- Seguradoras integram seus produtos via API
- Receita vem de SaaS (mensalidade) + % sobre vendas realizadas

**Pros:** Sem regulacao SUSEP para a plataforma, escala rapido, menor risco juridico
**Contras:** Depende de atrair corretores, menos controle sobre a venda

#### Modelo 3: Representante de Seguros (parceria com seguradora)

```
Seguradora parceira
      |
      v
Seg360 (Representante de Seguros) --> contrato formal
      |
      v
Plataforma Seg360
      |
      v
Cliente final
```

- Contrato como representante de 1 ou mais seguradoras
- Regulamentado pela Resolucao CNSP 408/2021
- Pode vender seguros em nome da seguradora por meios remotos/digitais
- Nao precisa de registro como corretor na SUSEP
- Qualquer organizacao varejista pode ser representante

**Pros:** Mais simples de comecar, sem registro SUSEP, legal desde 2021
**Contras:** Vinculado a seguradora, menos independencia, nao pode fazer corretagem

Fonte: [Resolucao CNSP 408/2021](https://www.demarest.com.br/resolucao-cnsp-no-408-2021-consolidacao-das-normas-para-a-utilizacao-de-meios-remotos-nas-operacoes-de-seguro-previdencia-complementar-aberta-e-capitalizacao/)

#### Modelo 4: Embedded Insurance via API (o mais moderno)

```
Insurtech parceira (88i, Simple2u, etc)
      |  <-- API white-label
      v
Plataforma Seg360 (distribui com sua marca)
      |
      v
Cliente final
```

- Integracao via API com insurtech ja autorizada pela SUSEP
- A insurtech cuida de toda a parte regulatoria/atuarial
- O seguro e oferecido dentro da jornada do cliente com a marca Seg360
- Exemplos reais: Simple2u (white-label via API), 88i (micro-seguros embarcados)

**Pros:** Zero burocracia regulatoria, lanca rapido, produto pronto, escala facil
**Contras:** Margem menor (insurtech fica com parte), depende do parceiro

Fontes: [Simple2u White Label](https://blog.simple2u.com.br/white-label-o-que-e-e-como-vender-seguros-com-sua-marca/), [88i Seguradora](https://www.88iseguradora.digital/)

#### Modelo 5: Virar Seguradora (Sandbox SUSEP) — longo prazo

```
Seg360 (Sociedade Seguradora S4)
      |
      v
Plataforma Seg360 (produto proprio)
      |
      v
Corretores + Cliente direto
```

- Entrar no Sandbox Regulatorio da SUSEP para testar modelo inovador
- Apos validacao, obter autorizacao como seguradora
- Casos de sucesso: Pier, 88i, Simple2u, Justos, Darwin, IZA, Split Risk
- Criar produtos proprios de seguro contra calamidades

**Pros:** Margem maxima, controle total, barreira competitiva enorme
**Contras:** Capital minimo exigido, processo de 2-3 anos, complexidade alta

Fonte: [88i autorizacao SUSEP](https://www.insurtech.com.br/seguros/88i-recebe-autorizacao-definitiva-da-susep-e-estima-fechar-2025-com-o-dobro-do-tamanho/)

### 13.2 Estrategia Recomendada: Evolucao em Fases

```
FASE 1 (MVP - meses 1-6)
|  Modelo 4: Embedded Insurance
|  -> Integrar com Simple2u ou 88i via API
|  -> Zero burocracia, lanca rapido
|  -> Foco em validar demanda e produto
|
FASE 2 (Crescimento - meses 6-18)
|  Modelo 2 + 1: SaaS + Corretora propria
|  -> Registrar CNPJ como corretora na SUSEP
|  -> Atrair corretores externos para o marketplace
|  -> Multiplas seguradoras = mais opcoes = mais vendas
|
FASE 3 (Escala - ano 2+)
   Modelo 5: Sandbox SUSEP
   -> Criar produto proprio de seguro calamidade
   -> Distribuir via plataforma + corretores + embedded em apps de banco/imobiliaria
```

| Fase | Risco | Investimento | Receita | Aprendizado |
|---|---|---|---|---|
| 1 - API/Embedded | Baixo | ~R$50-100k | Comissao menor mas rapida | Valida demanda |
| 2 - Marketplace | Medio | ~R$200-500k | Comissao + SaaS | Escala rede |
| 3 - Seguradora | Alto | ~R$2-5M | Margem maxima | Domina mercado |
