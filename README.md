# Diquinho

Quiz MEI 2027 feito com Next.js.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## PWA

O manifest em `app/manifest.ts` usa os ícones de `public/icon`. Os metadados em `app/layout.tsx` configuram a cor do tema, o ícone e a instalação na tela inicial do iPhone. Em produção, o service worker em `public/sw.js` oferece uma tela offline para novas navegações. As páginas do quiz precisam de conexão.

Para testar a instalação e a tela offline localmente:

```bash
npm run build
npm run start
```

Abra `http://localhost:3000` e confira o manifest e o service worker nas ferramentas do navegador. Em produção, sirva o site com HTTPS. Quando alterar os arquivos salvos pelo service worker, atualize `CACHE_NAME` em `public/sw.js` para renovar o cache.

## Entrega após a compra

A migração em `supabase/migrations` prepara o registro de vendas, eventos recebidos e emails de entrega. Uma venda paga dá acesso sem prazo de expiração; estorno ou chargeback revogam apenas a venda correspondente. O webhook fica em `app/api/webhook/sereja/route.ts` e valida a assinatura HMAC SHA256 antes de registrar o evento no Supabase. Após `sale.paid`, solicita ao Supabase Auth o envio do email de acesso. Reentregas do webhook consultam o estado da entrega para evitar o envio normal em duplicidade.

### Passos para ativar

1. Aplique **as duas migrações** de `supabase/migrations`, na ordem, no projeto Supabase próprio do Diquinho. Se usar o Supabase CLI, vincule o projeto e rode `supabase db push` para registrar o histórico. A Sereja continua com o banco dela.
2. No Supabase, em **Authentication → URL Configuration**, configure **Site URL** com o domínio principal que serve o Diquinho, por exemplo `https://tubeteam.online`, **sem barra final**. Os modelos de email usam `{{ .SiteURL }}/auth/confirm`, então a barra final duplicaria a barra do caminho. Em **Redirect URLs**, inclua `/auth/confirm` e `/aplicativo` nesse domínio; se também usar `https://diquinho.vercel.app`, inclua os mesmos caminhos nele. Para testar localmente, adicione `http://localhost:3000/auth/confirm` e `http://localhost:3000/aplicativo` à lista.
3. Em **Authentication → Email Templates**, cole [`emails/supabase-confirm-signup.html`](emails/supabase-confirm-signup.html) em **Confirm sign up** (assunto: `Sua compra foi aprovada | Diquinho`) e [`emails/supabase-magic-link.html`](emails/supabase-magic-link.html) em **Magic link** (assunto: `Seu link de acesso | Diquinho`). Mantenha a confirmação de email habilitada. Os links usam `{{ .TokenHash }}` e abrem `/auth/confirm`. Essa página só mostra o botão de confirmação; o token é verificado após o clique, para que a prévia automática do email não o consuma.
4. Na Brevo, autentique o domínio e configure um remetente transacional. Gere um **SMTP login** e uma **SMTP key**. No Supabase, em **Authentication → SMTP Settings**, habilite SMTP personalizado: host `smtp-relay.brevo.com`, porta `587`, usuário igual ao SMTP login, senha igual à SMTP key e remetente igual ao configurado na Brevo. Desative o rastreamento de cliques nos emails de autenticação para não reescrever os links de acesso. `BREVO_API_KEY` é uma chave diferente e não substitui a SMTP key; neste fluxo, ela não é usada pelo código.
5. Configure no ambiente de execução do Next.js: `SEREJA_WEBHOOK_SECRET`, `SEREJA_PRODUCT_ID`, `SEREJA_WEBHOOK_LIVEMODE`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. O envio e a verificação do link usam a mesma `SUPABASE_URL`; a chave publicável deve pertencer a esse projeto. A chave secreta só pode ficar no servidor. Repita as variáveis no provedor de hospedagem; `.env.local` funciona apenas na máquina local.
6. Na Sereja, configure a URL pública `/api/webhook/sereja` e os eventos `sale.paid`, `sale.refunded` e `sale.chargeback`. O secret deve ser o da configuração aplicada a esse produto.

O comprador recebe um link de uso único quando a venda é aprovada. Depois, pode pedir outro em `/entrar`. O acesso ao aplicativo é verificado a cada requisição e só existe enquanto houver uma venda paga ativa. Se o envio falhar, o webhook responde 503 para permitir nova tentativa da Sereja. Antes de abrir as vendas, faça uma compra de teste e confira email, login, reentrega do webhook e revogação por estorno.
