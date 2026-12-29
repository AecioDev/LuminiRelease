---
titulo: "Clientes e fornecedores"
ordem: 6
resumo: "Cadastrar clientes e fornecedores, com contatos, endereços e busca pelo CEP."
atualizado: 2026-12-29
versao: "2026.7.8.0"
---

## Onde ficam

- **Clientes:** em **Vendas → Cadastros → Clientes**.
- **Fornecedores:** em **Compras → Cadastros → Fornecedores**.

As duas telas funcionam do mesmo jeito. Os passos abaixo usam Clientes como exemplo. Os botões de criar, editar e excluir só aparecem para quem tem a permissão.

![Lista de clientes, com tipo, documento, contato principal, cidade e status](/wiki-images/clientes-e-fornecedores/clientes-lista.png)

![Lista de fornecedores](/wiki-images/clientes-e-fornecedores/fornecedores-lista.png)

## Encontrar um cadastro

- **Busca:** um campo só procura por nome, razão social, documento ou contato. CPF, CNPJ e telefone podem ser digitados com ou sem pontuação.
- **Filtros:** por **Tipo de pessoa** (Física ou Jurídica) e **Status** (Ativo ou Inativo).
- **Ver detalhes:** o ícone do olho abre uma gaveta com todos os dados, contatos e endereços, sem sair da lista.

![Gaveta Detalhes do Cliente, com dados, contatos e endereços](/wiki-images/clientes-e-fornecedores/cliente-detalhes.png)

No celular, cada cadastro vira um cartão, com as ações no menu do canto.

![Lista de clientes no celular, em cartões](/wiki-images/clientes-e-fornecedores/clientes-celular.png)

## Cadastrar

1. Na lista, clique em **Novo Cliente** (ou **Novo Fornecedor**).
2. Escolha o **Tipo de pessoa**:
   - **Física:** informe o **Nome completo**. O CPF é opcional.
   - **Jurídica:** informe o **CNPJ** e o **Nome fantasia**. A razão social é opcional.
3. Preencha pelo menos um **contato**.
4. Se quiser, abra a aba **Endereços** e adicione um ou mais.
5. Clique em **Salvar Cliente** (ou **Salvar Fornecedor**).

![Novo Cliente, na aba Dados e contatos, com um CNPJ com letras](/wiki-images/clientes-e-fornecedores/cliente-novo.png)

Se faltar algo, a tela destaca os campos e diz o que corrigir. Todo cadastro novo nasce **ativo**; para desativar, edite e mude a chave **Ativo**.

> **Atenção:** ao trocar o tipo de pessoa, o documento digitado é apagado, porque CPF e CNPJ são diferentes.

### CPF e CNPJ

O sistema confere se o número é válido e não aceita o mesmo documento em dois clientes, nem em dois fornecedores. O **CNPJ com letras**, o novo formato da Receita, é aceito junto com o formato só de números.

### Nome da pessoa física

Pode digitar tudo em minúsculas ou maiúsculas: ao salvar, "maria da silva" vira "Maria da Silva". Na pessoa jurídica, o nome fantasia e a razão social ficam como foram digitados.

## Contatos

Cada contato pode ser **Celular/WhatsApp**, **Telefone fixo** ou **E-mail**, com o nome da pessoa, se quiser. Use **Adicionar contato** para incluir outros.

- É preciso ter **pelo menos um** contato, e um deles é o **Principal**: é ele que aparece na lista.
- O mesmo e-mail não pode se repetir no mesmo cadastro.
- O mesmo celular não pode estar em **dois clientes**. O aviso diz de quem ele já é. Entre fornecedores, o celular pode se repetir.

## Endereços

O endereço é opcional. Se houver mais de um, marque qual é o **Principal**: a cidade dele aparece na lista.

### Preencher pelo CEP

Digite o CEP, e o sistema preenche o logradouro, o bairro e a cidade. Complete com o número e o complemento.

![Aba Endereços, com logradouro, bairro e cidade preenchidos pelo CEP](/wiki-images/clientes-e-fornecedores/enderecos-cep.png)

Se já houver um endereço diferente preenchido, o sistema mostra o que encontrou e pergunta antes de trocar. O número e o complemento nunca mudam.

![Pergunta Usar este endereço?, com o endereço encontrado pelo CEP](/wiki-images/clientes-e-fornecedores/cep-confirmar.png)

Se o CEP não for encontrado ou a consulta estiver fora do ar, a tela só avisa: tente de novo ou preencha o endereço à mão.

### Escolher ou cadastrar a cidade

No campo **Cidade/UF**, digite parte do nome e escolha na lista; não precisa usar acentos. Se a cidade não existir, clique no botão **+** ao lado, informe o nome e o estado e clique em **Salvar cidade**. O código IBGE é opcional.

![Janela Nova cidade, com nome, estado e código IBGE](/wiki-images/clientes-e-fornecedores/cidade-nova.png)

## Quem cadastrou e quem alterou

No fim dos detalhes, o bloco **Registro** mostra quem fez o cadastro e quem fez a última alteração, com data e hora. Quem tem acesso à Auditoria vê também o atalho **Ver histórico**, com tudo o que mudou naquele cadastro.

![Fim dos detalhes do cliente, com o bloco Registro e o atalho Ver histórico](/wiki-images/clientes-e-fornecedores/cliente-registro.png)

## Editar e excluir

Na lista, use o lápis para **editar** e a lixeira para **excluir**. A exclusão pede confirmação e remove também os contatos e os endereços daquele cadastro.

Se a ideia é só parar de usar o cadastro, prefira **desativar**: ele continua na lista, com o status Inativo.
