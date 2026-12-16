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

A migração em `supabase/migrations` prepara o registro de vendas, eventos recebidos e emails de entrega. Uma venda paga dá acesso sem prazo de expiração; estorno ou chargeback revogam apenas a venda correspondente. O webhook fica em `app/api/webhook/sereja/route.ts` e valida a assinatura HMAC SHA256 antes de registrar o evento no Supabase.

Quando as contas estiverem prontas, aplique a migração no Supabase e preencha `.env.local` com `SEREJA_WEBHOOK_SECRET`, `SEREJA_PRODUCT_ID`, `SEREJA_WEBHOOK_LIVEMODE`, `SUPABASE_URL` e `SUPABASE_SECRET_KEY`. Na Sereja, configure a URL pública `/api/webhook/sereja` e os eventos `sale.paid`, `sale.refunded` e `sale.chargeback`. O secret deve ser o da configuração aplicada a esse produto. Sem as variáveis, a rota responde 503 e não libera acesso.

O registro de email fica pendente até a integração com a Brevo. Ainda falta configurar login e proteger as páginas do aplicativo antes de iniciar as vendas.
