---
title: "Alertas do Dependabot de toda a organização do GitHub"
h1: Alertas do Dependabot de uma organização inteira
short: Alertas do Dependabot da organização
description: "Onde ver os alertas do Dependabot de todos os repositórios de uma organização do GitHub: a security overview, os filtros, quem os pode ver e a API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Quem pode ver os alertas do Dependabot de toda a organização?", "Os proprietários da organização e os gestores de segurança veem os alertas de todos os repositórios. Os outros membros só veem os alertas dos repositórios em que têm acesso aos alertas de segurança."]
  - ["Existe uma API para os alertas do Dependabot da organização?", "Sim: <code>GET /orgs/{org}/dependabot/alerts</code>. Quem faz a chamada tem de ser proprietário ou gestor de segurança, e um token clássico precisa do âmbito <code>security_events</code>."]
  - ["Porque é que o Whoships diz que alguns alertas não puderam ser lidos?", "O GitHub só devolve os alertas que a conta com sessão iniciada pode ver, e só onde o Dependabot está ativado. O Whoships lista os repositórios que não conseguiu ler nas notas do cartão Segurança."]
---
<p class="answer">Para ver os alertas do Dependabot de todos os repositórios de uma organização do GitHub, abra o separador <strong>Security</strong> da organização: a security overview lista os alertas de todos os repositórios, com filtros por gravidade, ecossistema, pacote e repositório. Os proprietários da organização e os gestores de segurança veem tudo. Para manter os críticos à vista sem abrir o GitHub, o monitor Segurança do Whoships mostra-os na secretária do seu Mac.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs a 8 de dezembro de 2026.</p>

## Onde os encontrar no GitHub

1. Abra a sua organização em github.com e clique no separador **Security** (que aparece como Security and quality nas contas mais recentes).
2. Escolha **Dependabot** para listar os alertas de todos os repositórios.
3. Filtre, por exemplo, com `severity:critical,high is:open has:patch` para ver os alertas graves que já têm correção.

A secção Insights também tem um **Dependabot dashboard** com um funil de priorização de alertas que, por omissão, reduz os alertas aos que têm correção, gravidade crítica ou alta e uma pontuação EPSS de 1% ou mais.

## Filtros úteis

<div class="table">

| Filtro | Mostra |
|---|---|
| `severity:critical,high` | Os graves |
| `has:patch` | Alertas que uma atualização de versão corrige |
| `ecosystem:npm` | Um ecossistema de pacotes |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Um repositório, equipa ou tópico |
| `scope:runtime` | Exclui as dependências de desenvolvimento |

</div>

## Quem pode ver o quê

- **Proprietários e gestores de segurança:** todos os repositórios.
- **Membros:** só os repositórios em que podem ver alertas de segurança, normalmente como administradores desses repositórios.

As vistas mais detalhadas da security overview vêm com os produtos de segurança pagos do GitHub para os planos Team e Enterprise.

## Com a API

`GET /orgs/{org}/dependabot/alerts` devolve os alertas da organização, filtráveis por `state`, `severity`, `ecosystem`, `package` e `scope`, até 100 por página. Quem faz a chamada tem de ser proprietário ou gestor de segurança; um token clássico precisa de `security_events`.

## Mantenha os alertas críticos na secretária

O [monitor Segurança](/pt-pt/watchers/security-alerts/) do Whoships atualiza-se a cada hora e mostra os alertas altos e críticos do Dependabot, de code scanning e de secret scanning, juntamente com as lacunas na proteção de ramos, os merges sem aprovação e os novos colaboradores externos. Lê o que a sua conta pode ver e indica o que não conseguiu ler. Consulte também [como auditar a proteção de ramos numa organização](/pt-pt/guides/audit-branch-protection-github-org/).
