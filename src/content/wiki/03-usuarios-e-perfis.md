---
titulo: "Usuários, perfis e permissões"
ordem: 3
resumo: "Cadastrar usuários, enviar convites e controlar o que cada pessoa pode fazer."
atualizado: 2026-12-29
versao: "2026.7.8.0"
---

## Cadastrar um usuário

1. Abra a lista de **Usuários** e clique no botão de criar.
2. Preencha o **Nome completo**. O sistema sugere o **Usuário** a partir do nome (primeiro e último nome, sem acento). Se você já digitou um usuário, a sugestão não o sobrescreve. Ao salvar, o nome fica com as iniciais maiúsculas: "paulo pereira" vira "Paulo Pereira".
3. Informe o e-mail, o perfil e a empresa.
4. Escolha como o usuário vai receber o acesso (veja abaixo).
5. Salve.

![Cadastro de um novo usuário, com o convite por e-mail ligado](/wiki-images/usuarios-e-perfis/usuario-novo.png)

### Convite por e-mail

A chave **Enviar convite por e-mail** vem ligada. O usuário recebe um link, válido por **7 dias**, para criar a própria senha. Na lista de Usuários existe a ação **Reenviar convite**, com confirmação. Ela só aparece enquanto o usuário ainda não entrou no sistema, e o link anterior deixa de valer.

### Senha inicial

Com a chave desligada, você informa a **senha inicial**. O usuário recebe por e-mail o login, a senha provisória e o botão de acesso. A opção **Exigir troca no primeiro acesso** obriga o usuário a definir uma senha nova antes de usar o sistema.

> **Atenção:** o cadastro é salvo na hora, e o e-mail sai em seguida. Se ele não puder ser enviado, o usuário continua criado, e você recebe um aviso no **sininho** do cabeçalho. Confira a configuração de e-mail (módulo Empresas e e-mail) e reenvie o convite.

## Corrigir ou excluir um cadastro novo

Errou algo no cadastro? Enquanto a pessoa **não fizer o primeiro acesso**, dá para:

- **Corrigir o nome de usuário:** na edição, o campo **Usuário** fica liberado.
- **Excluir o cadastro:** use a lixeira na lista e confirme. O link do convite deixa de funcionar, e o nome de usuário e o e-mail ficam livres para outro cadastro.

![Edição de um usuário que ainda não entrou, com o campo Usuário liberado](/wiki-images/usuarios-e-perfis/usuario-corrigir.png)

![Confirmação para excluir um usuário que ainda não entrou](/wiki-images/usuarios-e-perfis/usuario-excluir.png)

Depois do primeiro acesso, o nome de usuário não muda mais e a exclusão deixa de aparecer. Para tirar o acesso da pessoa, edite o cadastro e desligue a chave **Ativo**.

## Perfis e permissões

Cada usuário tem um **perfil**, e o perfil reúne um conjunto de permissões. Em **Perfis e Permissões** você vê os perfis, o catálogo de permissões e filtra por módulo.

![Lista de perfis em Perfis e Permissões](/wiki-images/usuarios-e-perfis/perfis-lista.png)

As permissões seguem sempre a ordem **ver, criar, editar, excluir** e aparecem com a descrição completa (por exemplo, "Excluir empresas"). Na edição do usuário, o painel de permissões mostra o que ele pode fazer, e é possível dar permissões individuais além das do perfil.

![Aba Permissões do cadastro de usuário](/wiki-images/usuarios-e-perfis/usuario-permissoes.png)

O perfil **ADMIN** tem acesso a tudo, exceto às telas exclusivas de desenvolvimento.

## Ações nas listas

![Lista de usuários do sistema, com as ações em cada linha](/wiki-images/usuarios-e-perfis/usuarios-lista.png)

- As ações ficam na própria linha (no celular, no menu do cartão). Em **Usuários**, são ver detalhes e editar e, para quem ainda não entrou no sistema, também reenviar convite e excluir; em **Perfis**, editar e excluir.
- As ações com confirmação, como Excluir e Reenviar convite, mostram o nome do registro ao passar o mouse.
- A coluna **ID** aparece em Usuários, Perfis e Empresas.
