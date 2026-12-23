---
titulo: "Empresas e e-mail do sistema"
ordem: 4
resumo: "Cadastro de empresas e configuração do servidor que envia os e-mails."
atualizado: 2026-12-23
versao: "2026.5.6.0"
---

## Empresas

Em **Empresas** ficam as empresas do sistema. No computador, as empresas vinculadas aparecem abaixo da **Matriz** do grupo, e a coluna **Tipo** mostra se a empresa é Matriz ou Vinculada. No celular, cada empresa vira um cartão, com o CNPJ sob o nome e a indicação **Vinculada a…** quando ela pertence a uma Matriz.

![Lista de empresas](/wiki-images/empresas-e-email/empresas-lista.png)

O mesmo usuário pode ter acesso a mais de uma empresa e troca entre elas pelo menu lateral (veja *Primeiros passos*).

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
