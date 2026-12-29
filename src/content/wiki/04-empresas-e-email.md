---
titulo: "Empresas e e-mail do sistema"
ordem: 4
resumo: "Cadastro de empresas, certificado digital e configuração do envio de e-mails."
atualizado: 2026-12-29
versao: "2026.7.8.0"
---

## Empresas

Em **Empresas** ficam as empresas do sistema. No computador, as empresas vinculadas aparecem abaixo da **Matriz** do grupo, e a coluna **Tipo** mostra se a empresa é Matriz ou Vinculada. No celular, cada empresa vira um cartão, com o CNPJ sob o nome e a indicação **Vinculada a…** quando ela pertence a uma Matriz.

![Lista de empresas](/wiki-images/empresas-e-email/empresas-lista.png)

O mesmo usuário pode ter acesso a mais de uma empresa e troca entre elas pelo menu lateral (veja *Primeiros passos*).

### Detalhes e autoria

O ícone do olho abre os detalhes da empresa. No bloco **Registro**, veja quem cadastrou e quem fez a última alteração, com data e hora. Quem tem acesso à Auditoria vê também o atalho **Ver histórico**.

![Gaveta Detalhes da Empresa, com o bloco Registro](/wiki-images/empresas-e-email/empresa-detalhes.png)

### CNPJ

O CNPJ é obrigatório na Matriz e opcional nas empresas vinculadas. O sistema aceita o formato só de números e o **CNPJ com letras**, o novo formato da Receita, e confere se ele é válido. Se o CNPJ já estiver em uso, o aviso aparece no próprio campo.

> **Atenção:** uma empresa antiga com CNPJ inválido continua funcionando, mas só pode ser salva de novo depois que o CNPJ for corrigido.

## Certificado digital A1

O certificado é enviado na edição da empresa, na aba **Configuração Fiscal**:

1. Na primeira vez, preencha os dados fiscais e clique em **Criar Configuração Fiscal**. O envio do certificado só é liberado depois disso.
2. Clique em **Enviar Certificado** e escolha o arquivo (**.pfx** ou **.p12**).
3. Digite a **senha do certificado** e clique em **Confirmar Envio**.

![Aba Configuração Fiscal da empresa, com a área Certificado Digital A1](/wiki-images/empresas-e-email/empresa-fiscal.png)

Depois do envio, a tela mostra o titular, o documento e a validade, e avisa quando faltam 30 dias ou menos para vencer. Se o documento do certificado for diferente do CNPJ da empresa, aparece um alerta. Senha incorreta e arquivo inválido têm mensagens separadas.

## E-mail do sistema

O sistema envia e-mails de convite, de recuperação de senha e de teste. Para isso, precisa de um servidor de envio (SMTP) configurado.

Em **Configurações → E-mail do sistema**, informe:

- o **servidor SMTP padrão**;
- o **endereço do remetente**;
- o **Endereço do sistema**, que é o endereço usado nos links dos e-mails.

![Tela E-mail do sistema, com os campos do servidor SMTP padrão](/wiki-images/empresas-e-email/configuracoes-email.png)

O botão **e-mail de teste** envia uma mensagem para confirmar que tudo está certo. Use-o sempre que alterar a configuração.

![Campos de remetente e endereço do sistema e a área E-mail de teste](/wiki-images/empresas-e-email/email-teste.png)

> **Atenção:** a senha do servidor é guardada de forma criptografada e nunca é exibida de volta. Para trocá-la, digite uma nova.

## E-mail próprio de uma empresa

Na edição da empresa, a aba **Configuração de E-mail** permite definir um servidor próprio. É opcional. O sistema escolhe quem envia nesta ordem:

1. o servidor da **própria empresa**;
2. o servidor da **Matriz** do grupo;
3. o **padrão do sistema**.

![Aba Configuração de E-mail na edição da empresa](/wiki-images/empresas-e-email/empresa-email.png)

Nunca é usado o servidor de uma empresa de outro grupo. Se nenhum servidor estiver ativo, o envio para e a tela mostra uma mensagem clara explicando o motivo.
