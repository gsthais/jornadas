# Implantação

## Supabase de homologação

1. Crie um projeto dedicado à homologação. Em Authentication, desative a inscrição de novos usuários e mantenha a inscrição anônima desabilitada.
2. Aplique, em ordem, os arquivos de `supabase/migrations` pelo SQL Editor ou pelo Supabase CLI. Em seguida, execute `supabase/seed.sql`. Confira que `select count(*) from public.public_contents();` resulta em 12.
3. Em Authentication → Users, crie a primeira conta autorizada e copie seu UUID. Registre o perfil pelo SQL Editor usando o UUID real da conta.

   ```sql
   insert into public.profiles (id, role)
   values ('UUID_DA_CONTA', 'administrador');
   ```

4. Gere um segredo de limitação com `openssl rand -hex 32`. Mantenha-o fora do Git.

## Vercel

Crie ou use um projeto de homologação separado. Se importar o GitHub, configure o framework Next.js e build `npm run build`. Configure URL e chave publicável do Supabase de homologação em **Preview**. Configure também as variáveis exclusivas do servidor `SUPABASE_SERVICE_ROLE_KEY` e `FEEDBACK_HASH_SECRET` para ativar eventos e avaliações. Deixe `SITE_URL` em branco para bloquear a indexação durante a homologação.

Valide login, perfis, publicação, envio de avaliações e exportação com contas de teste em um Supabase exclusivo de homologação. Só promova uma implantação para produção mediante autorização institucional.

## Backup e recuperação

Preserve o histórico Git e exporte dados e esquema em backups protegidos. Use os backups do Supabase vigentes no plano contratado ou `pg_dump` com acesso direto autorizado. Trate exportações de avaliações como material interno. Em caso de incidente, restaure primeiro em um projeto isolado, reaplique ou confira as migrações, valide as políticas e compare quantidades e versões publicadas antes de redirecionar tráfego. O acervo inicial pode ser recuperado do Git e da semente.
