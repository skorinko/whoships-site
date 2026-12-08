---
title: "Auditar a proteção de branch em uma org do GitHub"
h1: Audite a proteção de branch em toda a sua organização do GitHub
short: Auditar a proteção de branch
description: "Como ver quais repositórios de uma org do GitHub deixam a main sem proteção: regras de proteção de branch, rulesets, o que cada plano oferece e as APIs."
updated: 2026-12-08
order: 14
faqItems:
  - ["Qual a diferença entre regras de proteção de branch e rulesets?", "Os dois protegem branches. Vários rulesets podem valer para um mesmo branch ao mesmo tempo e podem ser desativados sem serem apagados; só uma regra de proteção de branch vale por branch. Quando os dois se aplicam, vence a configuração mais restritiva."]
  - ["Dá para proteger todos os repositórios de uma vez?", "Sim, com rulesets da organização, disponíveis no GitHub Team desde junho de 2025 e no Enterprise. Um único ruleset pode valer para o branch padrão de muitos repositórios."]
  - ["De qual plano preciso para proteger repositórios privados?", "A proteção de branch e os rulesets em repositórios privados exigem GitHub Pro, Team ou Enterprise. O GitHub Free cobre os repositórios públicos."]
---
<p class="answer">Para auditar a proteção de branch em uma organização do GitHub, verifique se o branch padrão de cada repositório tem um ruleset ativo ou uma regra de proteção de branch que exija review em pull request e status checks e que bloqueie force pushes e a exclusão do branch. O GitHub não tem uma página única que liste os branches desprotegidos da organização, então consulte a API repositório por repositório ou use uma ferramenta que faça isso por você.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs e no changelog do GitHub em 8 de dezembro de 2026.</p>

## O que “protegido” deveria significar

<div class="table">

| Configuração | Por quê |
|---|---|
| Exigir pull request com pelo menos uma aprovação | Nenhum código sem review na `main` |
| Exigir que os status checks passem | Nenhum build vermelho com merge |
| Bloquear force pushes | O histórico não pode ser reescrito |
| Bloquear a exclusão | O branch não pode sumir |
| Aplicar também aos administradores | Nenhuma exceção silenciosa |

</div>

## Rulesets ou proteção de branch?

- **Regras de proteção de branch** são por repositório; só uma regra vale para cada branch.
- **Rulesets de repositório** podem se somar, podem ser desativados sem serem apagados, e qualquer pessoa com acesso de leitura consegue vê-los.
- **Rulesets da organização** valem para muitos repositórios de uma vez. Estão disponíveis no GitHub Team (desde junho de 2025) e no Enterprise, então dá para proteger todos os branches padrão com um único ruleset.
- Quando um ruleset e uma regra de proteção de branch se aplicam ao mesmo tempo, o GitHub combina os dois e vence a configuração mais restritiva.
- O **Rule insights** (Settings › Rules, disponível para todos desde agosto de 2026) mostra como as regras foram avaliadas e quais repositórios mais as contornam.

## Verifique com a API

- `GET /orgs/{org}/rulesets` lista os rulesets da organização.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` retorna todas as regras que valem para um branch, vindas de qualquer ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` retorna uma regra clássica de proteção de branch.

Não existe uma chamada única para a organização inteira: liste os repositórios e depois verifique cada branch padrão.

## Mantenha as lacunas à vista

O [monitor Segurança](/pt-br/watchers/security-alerts/) do Whoships verifica a cada hora o branch padrão de cada repositório acompanhado, tanto as regras clássicas quanto os rulesets. Ele lista os branches padrão sem proteção e os protegidos com lacunas: review não obrigatório, checks não obrigatórios, force pushes permitidos, exclusão permitida ou admins isentos. Ele também lista os pull requests com merge sem aprovação e os novos colaboradores externos. Se a sua conta não consegue ler as regras de um repositório, o card avisa.
