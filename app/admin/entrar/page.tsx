import { configured } from '../../../lib/db';
import { signIn } from '../acoes';

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string; acesso?: string }> }) {
  const params = await searchParams;
  return <>
    <h1>Área administrativa da GEMOP</h1>
    {!configured ? <p>A autenticação ainda não está configurada neste ambiente.</p> : <form action={signIn} className="panel stacked">
      {params.erro && <p role="alert">Não foi possível entrar. Confira as credenciais e tente novamente.</p>}
      {params.acesso && <p role="alert">O acesso depende de um perfil administrativo autorizado.</p>}
      <label>E-mail institucional<input name="email" type="email" autoComplete="username" required /></label>
      <label>Senha<input type="password" name="password" autoComplete="current-password" required /></label>
      <button className="primary">Entrar</button>
    </form>}
  </>;
}
