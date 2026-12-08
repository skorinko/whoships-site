---
title: "Fazer a organização do GitHub aprovar uma app OAuth"
h1: Consiga que a sua organização do GitHub aprove uma app OAuth
short: Aprovação de apps OAuth
description: "Porque é que uma app OAuth não vê os repos privados da sua organização do GitHub, como pedir a aprovação, como um proprietário a aprova e o que a app lê."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Porque é que uma app OAuth não vê os repositórios privados da minha organização?", "A organização tem as restrições de acesso de apps OAuth ativadas. Até um proprietário aprovar a app, esta só vê dados públicos, e o GitHub não indica nenhum erro."]
  - ["Quem pode aprovar uma app OAuth numa organização?", "Os proprietários da organização. Os membros podem pedir a aprovação, e os proprietários recebem uma notificação."]
  - ["Um token de acesso pessoal precisa da mesma aprovação?", "Não. As restrições de apps OAuth não se aplicam a tokens de acesso pessoal. Se a organização usar início de sessão único SAML, um token clássico continua a precisar de ser autorizado para SSO."]
  - ["O Whoships pode alterar alguma coisa na minha organização?", "Não. O Whoships só lê. O âmbito repo que pede é a única forma de o GitHub conceder acesso de leitura a repositórios privados através de OAuth, mas o Whoships nunca escreve."]
---
<p class="answer">Se uma app em que iniciou sessão com o GitHub não mostra nada dos repositórios privados da sua organização, a organização tem as restrições de acesso de apps OAuth ativadas. Um membro pede acesso para a app, e um proprietário da organização aprova-a em Organization settings › Third-party access › OAuth app policy. Até lá, o GitHub esconde discretamente os dados privados da app em vez de mostrar um erro.</p>

## Porque é que a app não vê nada

As organizações podem limitar que apps OAuth leem os seus dados privados. Com as restrições ativas, uma app que autorizou continua a conseguir iniciar a sua sessão, mas o GitHub responde aos pedidos dela como se os repositórios privados da organização não existissem. A app recebe listas vazias, não um erro. É por isso que um painel mal feito mostra “tudo calmo” quando, na verdade, não consegue ver nada.

O Whoships verifica isto antes de começar a acompanhar. Quando a organização o bloqueia, através da aprovação de apps OAuth, do início de sessão único SAML ou de uma lista de IP permitidos, faz uma pausa, explica o motivo nos widgets e na barra de menus e não mostra resultados vazios.

## Como pedir a aprovação (membros)

1. Abra a autorização da app no GitHub: **Settings › Applications › Authorized OAuth Apps** e clique na app. (No Whoships, o botão **Abrir o Whoships no GitHub** do ecrã de espera leva-o até lá.)
2. Em **Organization access**, clique em **Request access** junto à sua organização.
3. Explique o motivo a um proprietário. O botão **Copiar mensagem para um proprietário** do Whoships copia uma nota curta com a ligação direta para a página de aprovação.

## Como aprovar (proprietários)

1. Abra a organização no GitHub e vá a **Settings**.
2. Em **Third-party Access**, clique em **OAuth app policy**.
3. Encontre a app na lista de pedidos e clique em **Review** e depois em **Grant access**.

A aprovação abrange todas as pessoas da organização que iniciem sessão nessa app. Os proprietários podem recusá-la ou revogá-la a qualquer momento na mesma página.

## O que o Whoships pede

O Whoships inicia sessão com o device flow do GitHub e pede três âmbitos:

- `repo`: ler pull requests, revisões, verificações, execuções de workflows, ramos e alertas de segurança em repositórios privados. O GitHub não tem uma versão só de leitura deste âmbito para apps OAuth.
- `read:org`: ler a organização, os seus membros e equipas.
- `read:user`: ler o seu próprio perfil, para saber que revisões e pull requests são seus.

O Whoships só lê. Nunca comenta, aprova, faz merge, faz push nem altera definições, e o que lê fica no seu Mac: não existe nenhum servidor do Whoships.

## A alternativa: um token de acesso pessoal

Se a aprovação demorar demasiado, o Whoships pode usar um token de acesso pessoal clássico com os mesmos âmbitos `repo`, `read:org` e `read:user`. As restrições de apps OAuth não se aplicam a tokens. Se a sua organização usar início de sessão único SAML, clique em **Configure SSO** junto ao token no GitHub e autorize a organização.

O Whoships volta a verificar o acesso a cada dois minutos e começa sozinho, com uma notificação, assim que a organização o deixar entrar. Mais informações no [Suporte](/pt-pt/support/).
