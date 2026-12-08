---
title: "Como a organização do GitHub aprova um app OAuth"
h1: Faça a sua organização do GitHub aprovar um app OAuth
short: Aprovação de apps OAuth na org
description: "Por que um app OAuth não vê os repositórios privados da sua organização do GitHub, como pedir aprovação, como um owner aprova e o que o app pode ler."
layout: article.njk
order: 5
updated: 2026-11-20
faqItems:
  - ["Por que um app OAuth não vê os repositórios privados da minha organização?", "A organização ativou as restrições de acesso de apps OAuth. Até um owner aprovar o app, ele só vê dados públicos, e o GitHub não informa nenhum erro."]
  - ["Quem pode aprovar um app OAuth em uma organização?", "Os owners da organização. Os membros podem solicitar a aprovação, e os owners recebem uma notificação."]
  - ["Um token de acesso pessoal precisa da mesma aprovação?", "Não. As restrições de apps OAuth não se aplicam a tokens de acesso pessoal. Se a organização usa login único SAML, um token clássico ainda precisa ser autorizado para o SSO."]
  - ["O Whoships pode alterar alguma coisa na minha organização?", "Não. O Whoships só lê. O escopo repo que ele solicita é a única forma de o GitHub dar acesso de leitura a repositórios privados via OAuth, mas o Whoships nunca escreve nada."]
---
<p class="answer">Se um app em que você entrou com o GitHub não mostra nada dos repositórios privados da sua organização, a organização ativou as restrições de acesso de apps OAuth. Um membro solicita acesso para o app, e um owner da organização aprova em Organization settings › Third-party access › OAuth app policy. Até lá, o GitHub esconde os dados privados do app em silêncio, em vez de mostrar um erro.</p>

## Por que o app não vê nada

As organizações podem limitar quais apps OAuth leem seus dados privados. Com as restrições ativadas, um app que você autorizou ainda consegue fazer o seu login, mas o GitHub responde às requisições dele como se os repositórios privados da organização não existissem. O app recebe listas vazias, não um erro. É por isso que um painel mal feito mostra “tudo tranquilo” quando, na verdade, não consegue ver nada.

O Whoships verifica isso antes de começar a acompanhar. Quando a organização o bloqueia, seja pela aprovação de apps OAuth, pelo login único SAML ou por uma lista de IPs permitidos, ele pausa, explica o motivo nos widgets e na barra de menus e não mostra resultados vazios.

## Como solicitar a aprovação (membros)

1. Abra a autorização do app no GitHub: **Settings › Applications › Authorized OAuth Apps** e clique no app. (No Whoships, o botão **Abrir o Whoships no GitHub** da tela de espera leva você até lá.)
2. Em **Organization access**, clique em **Request access** ao lado da sua organização.
3. Explique o motivo a um owner. O botão **Copiar mensagem para um owner** do Whoships copia um texto curto com o link direto para a página de aprovação.

## Como aprovar (owners)

1. Abra a organização no GitHub e vá em **Settings**.
2. Em **Third-party Access**, clique em **OAuth app policy**.
3. Encontre o app na lista de solicitações e clique em **Review** e depois em **Grant access**.

A aprovação vale para todas as pessoas da organização que entram nesse app. Os owners podem negar ou revogar o acesso a qualquer momento na mesma página.

## O que o Whoships solicita

O Whoships entra pelo device flow do GitHub e solicita três escopos:

- `repo`: ler pull requests, reviews, checks, execuções de workflows, branches e alertas de segurança em repositórios privados. O GitHub não tem uma versão somente leitura desse escopo para apps OAuth.
- `read:org`: ler a organização, seus membros e times.
- `read:user`: ler o seu próprio perfil, para saber quais reviews e pull requests são seus.

O Whoships só lê. Ele nunca comenta, aprova, faz merge, faz push nem altera configurações, e o que ele lê fica no seu Mac: não existe servidor do Whoships.

## A alternativa: um token de acesso pessoal

Se a aprovação for demorar muito, o Whoships pode usar um token de acesso pessoal clássico com os mesmos escopos `repo`, `read:org` e `read:user`. As restrições de apps OAuth não se aplicam a tokens. Se a sua organização usa login único SAML, clique em **Configure SSO** ao lado do token no GitHub e autorize a organização.

O Whoships verifica o acesso de novo a cada dois minutos e começa sozinho, com uma notificação, assim que a organização o libera. Mais detalhes em [Suporte](/pt-br/support/).
