---
titulo: "Auditoria"
ordem: 5
resumo: "Consulte quem entrou no sistema e quem criou, alterou ou excluiu informações."
atualizado: 2026-12-29
versao: "2026.7.8.0"
---

## O que é registrado

Toda vez que alguém **cria, altera ou exclui** um dado no sistema, fica um registro com:

- o usuário;
- a ação;
- a entidade e o ID do registro;
- o endereço IP de onde veio a ação.

Os **acessos** também ficam registrados, com data, hora e endereço de origem:

- **Entrou:** a pessoa fez login.
- **Falha ao entrar:** a tentativa não deu certo, com o motivo (senha incorreta, usuário inativo ou usuário não encontrado).
- **Saiu:** a pessoa saiu do sistema.

Só abrir ou consultar uma tela não gera registro. Senhas, tokens e certificados **nunca** são gravados.

## Consultando

A tela fica em **Configurações → Auditoria** e é somente leitura. Só enxerga quem tem a permissão de visualizar a auditoria.

![Lista de registros da auditoria](/wiki-images/auditoria/auditoria-lista.png)

- **Busca** por usuário e por ação.
- **Filtros** de entidade, ação e período. Para ver só os acessos, escolha no filtro **Ação** uma das opções **Entrou**, **Falha ao entrar** ou **Saiu**.
- **Ver detalhes:** abre uma gaveta mostrando o que mudou.

![Gaveta de filtros da auditoria, com entidade, ação e período](/wiki-images/auditoria/auditoria-filtros.png)

## Histórico de um cadastro

Em **Clientes**, **Fornecedores** e **Empresas**, abra os detalhes de um registro e clique em **Ver histórico**. A Auditoria abre mostrando só o que aconteceu com ele, com uma etiqueta acima da lista (por exemplo, "Cliente nº 1"). Clique no **x** da etiqueta para voltar a ver tudo.

![Auditoria filtrada pelo histórico de um cliente](/wiki-images/auditoria/auditoria-historico.png)

## Lendo os detalhes

- Numa **alteração**, aparecem só os campos que mudaram, com o valor de **antes** e o de **depois**. Em listas, como as permissões de um usuário, aparece o que entrou e o que saiu.
- Numa **criação**, aparece o objeto criado.
- Numa **exclusão**, aparece o objeto excluído.

![Gaveta Detalhes da auditoria, com o que mudou no registro](/wiki-images/auditoria/auditoria-detalhes.png)

> **Atenção:** o que usuários do perfil DEVELOP fazem só aparece para o próprio DEVELOP.
