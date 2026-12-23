---
titulo: "Usuários, perfis e permissões"
ordem: 3
resumo: "Cadastrar usuários, enviar convites e controlar o que cada pessoa pode fazer."
atualizado: 2026-12-23
versao: "2026.5.6.0"
---

## Cadastrar um usuário

1. Abra a lista de **Usuários** e clique no botão de criar.
2. Preencha o **Nome completo**. O sistema sugere o **Usuário** a partir do nome (primeiro e último nome, sem acento). Se você já digitou um usuário, a sugestão não o sobrescreve.
3. Informe o e-mail, o perfil e a empresa.
4. Escolha como o usuário vai receber o acesso (veja abaixo).
5. Salve.

![Cadastro de um novo usuário, com o convite por e-mail ligado](/wiki-images/usuarios-e-perfis/usuario-novo.png)

### Convite por e-mail

A chave **Enviar convite por e-mail** vem ligada. O usuário recebe um link, válido por **7 dias**, para criar a própria senha. Na lista de Usuários existe a ação **Reenviar convite**, com confirmação. Ela só aparece enquanto o usuário ainda não entrou no sistema, e o link anterior deixa de valer.

### Senha inicial

Com a chave desligada, você informa a **senha inicial**. O usuário recebe por e-mail o login, a senha provisória e o botão de acesso. A opção **Exigir troca no primeiro acesso** obriga o usuário a definir uma senha nova antes de usar o sistema.

> **Atenção:** se o e-mail não puder ser enviado, o usuário é criado do mesmo jeito e a tela avisa. Confira a configuração de e-mail (módulo Empresas e e-mail) e reenvie o convite.

## Perfis e permissões

Cada usuário tem um **perfil**, e o perfil reúne um conjunto de permissões. Em **Perfis e Permissões** você vê os perfis, o catálogo de permissões e filtra por módulo.

![Lista de perfis em Perfis e Permissões](/wiki-images/usuarios-e-perfis/perfis-lista.png)

As permissões seguem sempre a ordem **ver, criar, editar, excluir** e aparecem com a descrição completa (por exemplo, "Excluir empresas"). Na edição do usuário, o painel de permissões mostra o que ele pode fazer, e é possível dar permissões individuais além das do perfil.

![Aba Permissões do cadastro de usuário](/wiki-images/usuarios-e-perfis/usuario-permissoes.png)

O perfil **ADMIN** tem acesso a tudo, exceto às telas exclusivas de desenvolvimento.

## Ações nas listas

![Lista de usuários do sistema, com as ações em cada linha](/wiki-images/usuarios-e-perfis/usuarios-lista.png)

- As ações ficam na própria linha (no celular, no menu do cartão). Em **Usuários**, são ver detalhes e editar; em **Perfis**, editar e excluir.
- As ações com confirmação, como Excluir e Reenviar convite, mostram o nome do registro ao passar o mouse.
- A coluna **ID** aparece em Usuários, Perfis e Empresas.
