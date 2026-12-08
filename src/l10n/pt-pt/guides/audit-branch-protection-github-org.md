---
title: "Auditar a proteção de ramos numa org do GitHub"
h1: Audite a proteção de ramos em toda a sua organização do GitHub
short: Auditar a proteção de ramos
description: "Como ver que repositórios de uma organização do GitHub deixam a main desprotegida: regras de proteção, rulesets, o que cada plano suporta e as APIs."
updated: 2026-12-08
order: 14
faqItems:
  - ["Qual é a diferença entre regras de proteção de ramos e rulesets?", "Ambos protegem ramos. Vários rulesets podem aplicar-se ao mesmo ramo em simultâneo e podem ser desativados sem os apagar; só uma regra de proteção de ramos se aplica a cada ramo. Quando ambos se aplicam, prevalece a definição mais restritiva."]
  - ["Posso proteger todos os repositórios de uma só vez?", "Sim, com rulesets da organização, disponíveis no GitHub Team desde junho de 2025 e no Enterprise. Um ruleset pode abranger o ramo predefinido de muitos repositórios."]
  - ["De que plano preciso para proteger repositórios privados?", "A proteção de ramos e os rulesets em repositórios privados exigem o GitHub Pro, Team ou Enterprise. O GitHub Free abrange os repositórios públicos."]
---
<p class="answer">Para auditar a proteção de ramos numa organização do GitHub, verifique se o ramo predefinido de cada repositório tem um ruleset ativo ou uma regra de proteção de ramos que exija uma revisão do pull request e verificações de estado, e que bloqueie force pushes e a eliminação. O GitHub não tem nenhuma página que liste os ramos desprotegidos de toda a organização, por isso consulte a API repositório a repositório ou use uma ferramenta que o faça por si.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs e no changelog do GitHub a 8 de dezembro de 2026.</p>

## O que deve significar “protegido”

<div class="table">

| Definição | Porquê |
|---|---|
| Exigir um pull request com pelo menos uma aprovação | Nenhum código sem revisão na `main` |
| Exigir que as verificações de estado passem | Nenhuma build a vermelho com merge |
| Bloquear force pushes | O histórico não pode ser reescrito |
| Bloquear a eliminação | O ramo não pode desaparecer |
| Aplicar também aos administradores | Sem exceções silenciosas |

</div>

## Rulesets ou proteção de ramos?

- As **regras de proteção de ramos** são definidas por repositório; só uma regra se aplica a cada ramo.
- Os **rulesets de repositório** podem acumular-se, podem ser desativados sem serem apagados, e qualquer pessoa com acesso de leitura os pode ver.
- Os **rulesets da organização** abrangem muitos repositórios de uma vez. Existem no GitHub Team (desde junho de 2025) e no Enterprise, por isso pode proteger todos os ramos predefinidos com um único ruleset.
- Quando se aplicam um ruleset e uma regra de proteção de ramos, o GitHub combina-os e prevalece a definição mais restritiva.
- O **Rule insights** (Settings › Rules, disponível para todos desde agosto de 2026) mostra como as regras foram avaliadas e que repositórios mais as contornam.

## Verificar com a API

- `GET /orgs/{org}/rulesets` lista os rulesets da organização.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` devolve todas as regras que se aplicam a um ramo, de qualquer ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` devolve uma regra de proteção de ramos clássica.

Não existe uma chamada única para toda a organização: liste os repositórios e verifique o ramo predefinido de cada um.

## Mantenha as lacunas à vista

O [monitor Segurança](/pt-pt/watchers/security-alerts/) do Whoships verifica a cada hora o ramo predefinido de cada repositório acompanhado, tanto as regras clássicas como os rulesets. Lista os ramos predefinidos desprotegidos e os protegidos com lacunas: nenhuma revisão obrigatória, nenhuma verificação obrigatória, force pushes permitidos, eliminação permitida ou administradores isentos. Também lista os pull requests com merge sem aprovação e os novos colaboradores externos. Se a sua conta não conseguir ler as regras de um repositório, o cartão indica-o.
