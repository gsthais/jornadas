# Segurança e privacidade

O controle administrativo valida a sessão no servidor. As políticas RLS e as funções PostgreSQL aplicam o perfil também no banco. Restrinja o Supabase Auth a contas provisionadas, desabilite inscrição pública e limite o acesso ao ambiente e às chaves de serviço. A chave de serviço e o segredo de limitação ficam no servidor. Os eventos não incluem o endereço IP em texto claro. Os controles guardam temporariamente um HMAC do endereço encaminhado pela Vercel, separado por finalidade, com expiração lógica e remoção oportunista após um dia. Fora da Vercel, sem o cabeçalho do provedor, todas as requisições compartilham o mesmo limite.

O cadastro de perfil ocorre via SQL por operador autorizado. A trilha de versões registra salvamentos de conteúdo. Um registro de auditoria transversal e uma política automática e configurável de retenção dos registros ainda precisam ser implementados. Na homologação, defina o cronograma e o procedimento de revisão e eliminação dos registros com a equipe responsável.

## Minuta de aviso de privacidade para validação institucional

O Guia de Serviços disponibiliza orientações sobre serviços estaduais sem exigir cadastro do visitante. O navegador pode guardar favoritos, histórico recente da busca e etapas marcadas como lidas. Você pode limpar o histórico pelo catálogo e apagar as demais preferências nas configurações do navegador.

Se você decidir avaliar uma jornada, a Central registra a opção escolhida e os campos opcionais que você preencher. Evite incluir CPF, senhas ou informações pessoais ou sensíveis no comentário. A Central registra contagens de interação para identificar dificuldades e melhorar as orientações. Um código temporário derivado do endereço de rede ajuda a limitar envios repetidos.

A GEMOP deve completar esta minuta com o responsável pelo tratamento, canal oficial de atendimento, prazos de retenção e procedimentos aplicáveis antes da divulgação.
