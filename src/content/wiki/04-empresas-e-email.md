---
titulo: "Empresas e e-mail do sistema"
ordem: 4
resumo: "Cadastro de empresas e configuração do servidor que envia os e-mails."
atualizado: 2026-11-02
versao: "2026.5.6.0"
---

<!-- PRINT: empresas-lista.png, empresa-email.png, configuracoes-email.png, email-teste.png -->

## Empresas

Em **Empresas** ficam as empresas do sistema. A lista é plana, e a coluna **Vinculada a…** mostra a quem cada empresa pertence (a Matriz do grupo). O CNPJ aparece sob o nome da empresa.

O mesmo usuário pode ter acesso a mais de uma empresa e troca entre elas pelo menu lateral (veja *Primeiros passos*).

## E-mail do sistema

O sistema envia e-mails de convite, de recuperação de senha e de teste. Para isso, precisa de um servidor de envio (SMTP) configurado.

Em **Configurações → E-mail do sistema**, informe:

- o **servidor SMTP padrão**;
- o **endereço do remetente**;
- o **Endereço do sistema**, que é o endereço usado nos links dos e-mails.

O botão **e-mail de teste** envia uma mensagem para confirmar que tudo está certo. Use-o sempre que alterar a configuração.

> **Atenção:** a senha do servidor é guardada de forma criptografada e nunca é exibida de volta. Para trocá-la, digite uma nova.

## E-mail próprio de uma empresa

Na edição da empresa, a aba **Configuração de E-mail** permite definir um servidor próprio. É opcional. O sistema escolhe quem envia nesta ordem:

1. o servidor da **própria empresa**;
2. o servidor da **Matriz** do grupo;
3. o **padrão do sistema**.

Nunca é usado o servidor de uma empresa de outro grupo. Se nenhum servidor estiver ativo, o envio para e a tela mostra uma mensagem clara explicando o motivo.
