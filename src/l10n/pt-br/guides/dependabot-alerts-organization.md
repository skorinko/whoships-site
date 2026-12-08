---
title: "Alertas do Dependabot de toda a organização do GitHub"
h1: Alertas do Dependabot de uma organização inteira
short: Alertas do Dependabot da organização
description: "Onde ver os alertas do Dependabot de todos os repositórios de uma organização do GitHub: a visão geral de segurança, filtros, quem pode vê-los e a API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Quem pode ver os alertas do Dependabot da organização inteira?", "Os owners da organização e os security managers veem os alertas de todos os repositórios. Os outros membros só veem os alertas dos repositórios em que têm acesso aos alertas de segurança."]
  - ["Existe uma API para os alertas do Dependabot da organização?", "Sim: <code>GET /orgs/{org}/dependabot/alerts</code>. Quem chama precisa ser owner ou security manager, e um token clássico precisa do escopo <code>security_events</code>."]
  - ["Por que o Whoships diz que alguns alertas não puderam ser lidos?", "O GitHub só retorna os alertas que a conta conectada pode ver, e só onde o Dependabot está ativado. O Whoships lista nas notas do card Segurança os repositórios que não conseguiu ler."]
---
<p class="answer">Para ver os alertas do Dependabot de todos os repositórios de uma organização do GitHub, abra a aba <strong>Security</strong> da organização: a visão geral de segurança lista os alertas de todos os repositórios, com filtros por gravidade, ecossistema, pacote e repositório. Owners e security managers veem tudo. Para manter os críticos à vista sem abrir o GitHub, o monitor Segurança do Whoships os mostra na mesa do seu Mac.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs em 8 de dezembro de 2026.</p>

## Onde encontrá-los no GitHub

1. Abra a sua organização no github.com e clique na aba **Security** (que aparece como Security and quality em contas mais novas).
2. Escolha **Dependabot** para listar os alertas de todos os repositórios.
3. Filtre, por exemplo com `severity:critical,high is:open has:patch`, para ver os alertas graves que já têm correção.

A seção Insights também tem um **Dependabot dashboard** com um funil de priorização de alertas que, por padrão, reduz a lista aos alertas com correção, gravidade crítica ou alta e pontuação EPSS de 1% ou mais.

## Filtros úteis

<div class="table">

| Filtro | Mostra |
|---|---|
| `severity:critical,high` | Os graves |
| `has:patch` | Alertas que uma atualização de versão resolve |
| `ecosystem:npm` | Um ecossistema de pacotes |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Um repositório, time ou tópico |
| `scope:runtime` | Sem as dependências de desenvolvimento |

</div>

## Quem vê o quê

- **Owners e security managers:** todos os repositórios.
- **Membros:** só os repositórios em que podem ver alertas de segurança, geralmente como admins desses repositórios.

As visões mais detalhadas da visão geral de segurança vêm com os produtos de segurança pagos do GitHub para os planos Team e Enterprise.

## Pela API

`GET /orgs/{org}/dependabot/alerts` retorna os alertas da organização, com filtros por `state`, `severity`, `ecosystem`, `package` e `scope`, até 100 por página. Quem chama precisa ser owner ou security manager; um token clássico precisa de `security_events`.

## Mantenha os alertas críticos na sua mesa

O [monitor Segurança](/pt-br/watchers/security-alerts/) do Whoships se atualiza a cada hora e mostra os alertas altos e críticos do Dependabot, de code scanning e de secret scanning, junto com lacunas de proteção de branch, merges sem aprovação e novos colaboradores externos. Ele lê o que a sua conta pode ver e indica o que não conseguiu ler. Veja também [como auditar a proteção de branch em uma organização](/pt-br/guides/audit-branch-protection-github-org/).
