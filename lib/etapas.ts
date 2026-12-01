const expresso = 'https://www.go.gov.br/expresso';
type Stage = [title: string, text: string, target?: number];
type Guide = {
  channel: string;
  url?: string;
  stages: Stage[];
  alternative?: Stage[];
  requirement?: string;
  result: string;
};
export const guides: Record<string, Guide> = {
  'agendar-servicos-ago': {
    channel: 'Portal Expresso', url: 'https://www.go.gov.br/servicos/servico/agendar-servicos-agendamento-goias-ago',
    result: 'Seu agendamento foi realizado. Leve ou consulte o comprovante quando precisar.',
    stages: [
      ['Entre no portal', 'Acesse o serviço no Portal Expresso e clique em ACESSAR.'],
      ['Escolha como entrar', 'Você pode seguir sem login, com ID Goiás ou com gov.br.'],
      ['Novo agendamento', 'Clique em NOVO AGENDAMENTO para começar.'],
      ['Informe seus dados', 'Preencha CPF, nome completo, e-mail e telefone. Depois, clique em CONTINUAR.'],
      ['Escolha o atendimento', 'Selecione órgão, unidade, serviço, data e hora. Depois, clique em CONTINUAR.'],
      ['Confira tudo', 'Veja o resumo e confirme se os dados estão corretos. Se precisar corrigir, ajuste as informações a partir da etapa 3 e confira novamente. Caso estejam corretos, siga para a etapa 7.', 3],
      ['Confirme e guarde o comprovante', 'Clique em CONFIRMAR. Depois, veja o número da solicitação e baixe o comprovante.'],
    ],
  },
  'agendar-vapt-vupt': {
    channel: 'Portal Expresso', url: 'https://www.go.gov.br/servicos/servico/agendar-atendimento-presencial-no-vapt-vupt',
    result: 'Seu agendamento foi realizado. Acompanhe as informações pelo Portal Expresso.',
    stages: [
      ['Entre no portal', 'Acesse o Portal Expresso e clique no botão Acessar para iniciar o agendamento.'],
      ['Escolha como entrar', 'Escolha gov.br, ID Goiás ou acesso sem login.'],
      ['Escolha o atendimento', 'Inicie um novo agendamento, escolha o serviço desejado, informe o município e selecione a forma de busca (por local ou por data). Depois escolha a unidade, a data e o horário.'],
      ['Informe seus dados', 'Preencha CPF, nome completo e um contato (e-mail ou telefone) e avance para a próxima etapa.'],
      ['Confira as informações', 'Revise o resumo do agendamento e verifique os documentos necessários antes de finalizar.'],
      ['Conclua o agendamento', 'Clique em Concluir agendamento para finalizar a solicitação.'],
    ],
  },
  'alterar-senha-recadastramento': {
    channel: 'Portal Expresso', url: 'https://www.recadastramento.go.gov.br/recad/login.xhtml',
    result: 'A senha alterada pode ser usada no Recadastramento Anual.',
    stages: [
      ['Entre no Portal', 'Acesse o Portal Expresso, escolha a forma de login (Servidor, ID Goiás ou gov.br) e entre no Portal do Servidor para acessar o serviço.'],
      ['Escolha como alterar a senha', 'Se lembrar da senha atual, prossiga para a etapa 3. Caso tenha esquecido, utilize “Esqueci minha senha” e siga as orientações de recuperação. Depois, retorne para realizar a alteração na etapa 3.', 3],
      ['Informe os dados da nova senha', 'Preencha sua senha atual, defina uma nova senha (com letras e números, entre 6 e 10 caracteres) e informe seu e-mail.'],
      ['Confirme a alteração', 'Leia o Termo de Aceite, marque a concordância e clique em ALTERAR.'],
      ['Verifique a confirmação', 'Confira a mensagem apresentada pelo sistema confirmando que a alteração foi realizada.'],
    ],
  },
  'atualizar-comprasnet': {
    channel: 'Portal Expresso e COMPRASNET', url: 'https://cadfor.sistemas.go.gov.br/default.asp',
    result: 'O Certificado de Registro Cadastral (CRC) homologado ou regular pode ser emitido pelo sistema.',
    stages: [
      ['Acesse o serviço', 'Acesse o Portal Expresso e selecione a opção para entrar no serviço de atualização cadastral.'],
      ['Entre no COMPRASNET', 'Selecione o perfil Fornecedor e faça login utilizando sua senha de cadastro.'],
      ['Envie os documentos', 'Consulte quais documentos do CRC precisam ser atualizados e envie os arquivos em PDF pela opção Help Desk, conforme as orientações do sistema.'],
      ['Aguarde a atualização', 'Aguarde a análise da documentação enviada. Segundo o material da jornada, quando não houver pendências, a atualização é realizada em até 4 dias úteis.'],
      ['Emita o CRC atualizado', 'Após a homologação, acesse o menu do COMPRASNET, escolha Emitir CRC e baixe ou imprima o documento atualizado.'],
    ],
  },
  'atualizar-sislog': {
    channel: 'Portal Expresso e SISLOG', url: 'https://sislog.go.gov.br/Fornecedor',
    result: 'O Certificado de Registro Cadastral (CRC) homologado ou regular pode ser emitido pelo sistema.',
    stages: [
      ['Acesse o serviço', 'Acesse o Portal Expresso e entre no serviço de atualização de dados do fornecedor.'],
      ['Entre no SISLOG', 'Faça login com seu usuário e senha e acesse Fornecedores > Meu Cadastro.'],
      ['Envie os documentos', 'Selecione a empresa, acesse a aba Documentos, envie os arquivos em PDF, informe um comentário e conclua o envio da documentação.'],
      ['Aguarde a atualização', 'Aguarde a análise da documentação enviada. Segundo o material da jornada, quando não houver pendências, a atualização é realizada em até 4 dias úteis.'],
      ['Emita o CRC', 'Após a atualização, acesse o menu do SISLOG, escolha Emitir CRC e baixe ou imprima o documento.'],
    ],
  },
  'cadastrar-usuario-externo-sei': {
    channel: 'Portal Expresso, com uso complementar de SEI, e-mail, smartphone, atendimento presencial ou Correios conforme a modalidade escolhida.', url: 'https://sei.goias.gov.br/como_se_cadastrar-externo.php',
    result: 'Com o cadastro de usuário externo concluído, você pode incluir e assinar documentos eletronicamente no SEI.',
    stages: [
      ['Acesse o serviço', 'Acesse o SEI pelo Portal Expresso e inicie o cadastro de usuário externo.'],
      ['Escolha como deseja se cadastrar', 'Escolha o cadastro com gov.br ou uma das demais formas de cadastro.'],
      ['Entre com gov.br', 'Faça login com sua conta gov.br.'],
      ['Gere sua senha', 'Defina sua senha de acesso ao SEI. O cadastro com gov.br está concluído e você já pode acessar o SEI como usuário externo.'],
    ],
    alternative: [
      ['Preencha o pré-cadastro', 'Informe seus dados no formulário de pré-cadastro e envie.'],
      ['Preencha e assine o termo', 'Preencha o Termo de Declaração de Concordância e Veracidade e assine conforme a opção escolhida.'],
      ['Envie sua documentação', 'Escolha como enviar seus documentos e siga as orientações da opção selecionada. As opções são selfie pelo smartphone, certificado digital, entrega presencial ou Correios ou entrega por terceiros.'],
      ['Aguarde a análise', 'Sua documentação será analisada pela Gerência de Logística Documental. O material indica até 4 dias úteis. Se a documentação estiver regular, siga para a etapa 7. Se houver pendências, ajuste ou envie os documentos solicitados e aguarde nova análise nesta etapa.', 6],
      ['Receba a confirmação', 'Você receberá um e-mail de confirmação. Após isso, gere sua senha e acesse o SEI.'],
    ],
  },
  'consultar-contracheque': {
    channel: 'Portal Expresso', url: 'https://www.go.gov.br/servicos-digitais/sead/consultar-contracheque',
    result: 'O contracheque consultado pode ser visualizado, impresso ou baixado.',
    stages: [
      ['Acesse o Portal Expresso', 'Escolha sua forma de login (Servidor, ID Goiás ou gov.br), acesse o Portal do Servidor e selecione Consultar Contracheque.'],
      ['Informe o período da consulta', 'Escolha o ano de referência e o período (mês inicial e final) que deseja consultar.'],
      ['Consulte o contracheque', 'Clique em Consultar Contracheque para gerar a consulta.'],
      ['Acesse o documento', 'Visualize o contracheque na tela. Se desejar, imprima ou faça o download para seu dispositivo.'],
    ],
  },
  'consultar-processo-sei': {
    channel: 'Portal Expresso e SEI (Consulta Pública)', url: 'https://www.go.gov.br/servicos/servico/consultar-processo-no-sei-sistema-eletronico-de-informacoes',
    result: 'As informações do processo consultado podem ser visualizadas, impressas ou salvas.',
    stages: [
      ['Acesse o serviço', 'Clique no botão ACESSAR na página do serviço no Portal Expresso para acessar a consulta pública do SEI.'],
      ['Faça a consulta', 'Na consulta pública do SEI, escreva sua busca conforme os campos disponíveis, digite o código de confirmação exibido e clique em PESQUISAR.'],
      ['Consulte as informações', 'Na consulta pública do SEI, clique no número do processo informado pelo sistema para visualizar as informações. Se desejar, imprima ou salve o resultado da consulta em seu dispositivo.'],
    ],
  },
  'dados-pessoais-funcionais': {
    channel: 'Portal Expresso', url: expresso,
    result: 'Seus dados pessoais ou funcionais podem ser visualizados, impressos ou salvos.',
    stages: [
      ['Acesse o Portal Expresso', 'Entre no Portal Expresso, escolha a forma de login disponível e acesse o Portal do Servidor. Depois, selecione o serviço de consulta.'],
      ['Escolha a consulta', 'Selecione Dados Pessoais ou Dados Funcionais, conforme a informação que deseja consultar.'],
      ['Consulte seus dados', 'Visualize as informações apresentadas pelo sistema. Para realizar outra consulta, utilize a opção Voltar e retorne à etapa 2. Caso contrário, encerre a consulta.', 2],
      ['Salve ou imprima as informações', 'Se necessário, salve ou imprima o resultado da consulta em seu dispositivo.'],
    ],
  },
  'ficha-financeira-anual': {
    channel: 'Portal Expresso', url: 'https://www.go.gov.br/servicos-digitais/sead/consultar-ficha-financeira-anual/',
    result: 'A Ficha Financeira Anual consultada pode ser visualizada, impressa ou baixada.',
    stages: [
      ['Acesse o Portal Expresso', 'Clique em ENTRAR, escolha a forma de login (Servidor, ID Goiás ou gov.br), acesse o Portal do Servidor e selecione o serviço.'],
      ['Escolha o período', 'Informe o ano inicial e o ano final da consulta da ficha financeira.'],
      ['Consulte a ficha', 'Clique em CONSULTAR para localizar sua Ficha Financeira Anual.'],
      ['Acesse as informações', 'Visualize a ficha financeira e, se desejar, imprima ou faça o download do documento em seu dispositivo.'],
    ],
  },
  'periodo-aquisitivo-ferias': {
    channel: 'Portal Expresso', url: expresso,
    result: 'O período aquisitivo de férias dos vínculos ativos pode ser visualizado, impresso ou baixado.',
    stages: [
      ['Acesse o Portal Expresso', 'No Portal Expresso, acesse com seu login (Servidor, ID Goiás ou gov.br), entre no Portal do Servidor e selecione o serviço.'],
      ['Consulte o período aquisitivo', 'Selecione o ano do período aquisitivo que deseja consultar.'],
      ['Visualize as informações', 'Veja os períodos aquisitivos exibidos pelo sistema.'],
      ['Salve ou imprima o resultado', 'Se desejar, faça o download ou imprima o resultado da consulta em seu dispositivo.'],
    ],
  },
  'validar-contracheque': {
    channel: 'Portal Expresso', url: expresso,
    requirement: 'Tenha em mãos o contracheque do servidor público do Estado de Goiás.',
    result: 'O resultado da validação é apresentado na tela.',
    stages: [
      ['Acesse o serviço', 'Entre na página do serviço no Portal Expresso e clique em Acessar.'],
      ['Informe os dados do contracheque', 'Digite o código validador e o código do QR Code que estão no contracheque ou aponte a câmera do celular para o QR Code que aparece no documento.'],
      ['Valide o documento', 'Clique no botão Validar para iniciar a conferência do contracheque.'],
      ['Consulte o resultado', 'Visualize na tela o resultado da validação do contracheque.'],
    ],
  },
};
