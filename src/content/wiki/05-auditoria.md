---
titulo: "Auditoria"
ordem: 5
resumo: "Consulte quem criou, alterou ou excluiu informações no sistema."
atualizado: 2026-12-23
versao: "2026.5.6.0"
---

## O que é registrado

Toda vez que alguém **cria, altera ou exclui** um dado no sistema, fica um registro com:

- o usuário;
- a ação;
- a entidade e o ID do registro;
- o endereço IP de onde veio a ação.

Consultas, login e sessão não geram registro. Senhas, tokens e certificados **nunca** são gravados.

## Consultando

A tela fica em **Configurações → Auditoria** e é somente leitura. Só enxerga quem tem a permissão de visualizar a auditoria.

![Lista de registros da auditoria](/wiki-images/auditoria/auditoria-lista.png)

- **Busca** por usuário e por ação.
- **Filtros** de entidade, ação e período.
- **Ver detalhes:** abre uma gaveta mostrando o que mudou.

![Gaveta de filtros da auditoria, com entidade, ação e período](/wiki-images/auditoria/auditoria-filtros.png)

## Lendo os detalhes

- Numa **alteração**, aparecem só os campos que mudaram, com o valor de **antes** e o de **depois**. Em listas, como as permissões de um usuário, aparece o que entrou e o que saiu.
- Numa **criação**, aparece o objeto criado.
- Numa **exclusão**, aparece o objeto excluído.

![Gaveta Detalhes da auditoria, com o que mudou no registro](/wiki-images/auditoria/auditoria-detalhes.png)

> **Atenção:** o que usuários do perfil DEVELOP fazem só aparece para o próprio DEVELOP.
