import AxeBuilder from "@axe-core/playwright";
import { expect, test } from '@playwright/test';

test('preserva catálogo, busca, favorito e visualização ampliada', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.journey-card')).toHaveCount(12);
  const search = page.locator('#hero-search');
  await search.fill('quero consultar férias');
  await expect(page.locator('.journey-card')).toHaveCount(1);
  await page.getByRole('button', { name: /Adicionar aos favoritos/ }).click();
  await expect(page.getByRole('button', { name: /Remover dos favoritos/ })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /Ampliar jornada/ }).click();
  await expect(page.locator('#viewer-image')).toHaveJSProperty('complete', true);
  await expect.poll(() => page.locator('#viewer-image').evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(page.locator('#viewer')).toBeHidden();
  await page.getByRole('link', { name: /Ver jornada/ }).click();
  await expect(page).toHaveURL('/jornadas/periodo-aquisitivo-ferias');
  await expect(page.getByRole('button', { name: 'Favoritar' })).toHaveAttribute('aria-pressed','true');
});

test('preserva retorno de fluxo, progresso, zoom e download em viewport móvel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/jornadas/agendar-servicos-ago');
  await expect(page.getByRole('heading', { name:'Agendar serviços pelo AGO', level:1 })).toBeVisible();
  await page.getByRole('link', { name:'Ir para a etapa 3' }).click();
  await expect(page).toHaveURL(/#principal-3$/);
  const read = page.getByRole('checkbox', { name:'Marcar etapa 3 como lida' });
  await read.check();
  await page.reload();
  await expect(read).toBeChecked();
  await page.getByRole('button', { name:'Aumentar zoom' }).click();
  await expect(page.getByText('125%', { exact:true })).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name:'Baixar jornada' }).click();
  expect((await downloadPromise).suggestedFilename()).toBe('agendar-servicos-ago.png');
  expect(await page.locator('html').evaluate(root => root.scrollWidth)).toBeLessThanOrEqual(390);
});

test('trata rota inexistente e protege o painel e o relatório', async ({ page, request }) => {
  expect((await page.goto('/jornadas/inexistente'))?.status()).toBe(404);
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/entrar');
  await expect(page.getByRole('heading', { name: 'Área administrativa da GEMOP' })).toBeVisible();
  expect((await request.get('/admin/relatorio')).status()).toBe(403);
});

test('verifica regras WCAG automatizáveis no catálogo e na jornada', async ({ page }) => {
  for (const route of ['/', '/jornadas/cadastrar-usuario-externo-sei']) {
    await page.goto(route);
    if (route === '/') await expect(page.locator('.journey-card')).toHaveCount(12);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) }))).toEqual([]);
  }
});

test('expõe o canal oficial e desbloqueia a primeira conquista após a leitura', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.journey-card').filter({ has: page.getByRole('heading', { name: 'Consultar contracheque', exact: true }) });
  await expect(card.getByRole('link', { name: 'Acessar serviço oficial' })).toHaveAttribute('href', /servicos-digitais\/sead\/consultar-contracheque$/);
  await card.getByRole('link', { name: /Ver jornada/ }).click();
  for (const box of await page.getByRole('checkbox', { name: /Marcar etapa/ }).all()) await box.check();
  await expect(page.getByText('4 de 4 etapas lidas')).toBeVisible();
  await page.goto('/#meu-progresso');
  await expect(page.locator('#progress-count')).toHaveText('1 jornada lida');
  await expect(page.getByText('Conquista desbloqueada', { exact: true })).toBeVisible();
});

test('abre o passo a passo pela jornada, sem um segundo controle de etapas no catálogo', async ({ page }) => {
  await page.goto('/');
  await page.locator('#catalog-search').fill('férias');
  const card = page.locator('.journey-card').filter({ has: page.getByRole('heading', { name: /período aquisitivo/i }) });
  await expect(card).toHaveCount(1);
  await expect(card.getByText('Consultar etapas', { exact: true })).toHaveCount(0);
  await card.getByRole('link', { name: /Ver jornada/ }).click();
  await expect(page.getByRole('heading', { name: 'Passo a passo' })).toBeVisible();
});

test('troca o destaque com a arte original e atualiza o atalho da jornada', async ({ page }) => {
  await page.goto('/');
  const title = page.locator('#spotlight-heading');
  await expect(title).toHaveText('Agendar serviços pelo AGO');
  await page.getByRole('button', { name: 'Próximo destaque' }).click();
  await expect(title).toHaveText('Consultar contracheque');
  await expect(page.locator('#spotlight-image')).toHaveAttribute('src', /assets\/thumbs\/consultar-contracheque\.webp$/);
  await expect(page.locator('#spotlight-link')).toHaveAttribute('href', '/jornadas/consultar-contracheque');
  await page.getByRole('button', { name: 'Destaque anterior' }).click();
  await expect(title).toHaveText('Agendar serviços pelo AGO');
});

test('assistente esclarece agendamento e usa a jornada para dúvidas de seguimento', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Pergunte ao guia' }).click();
  const chat = page.getByRole('dialog', { name: 'Assistente de jornadas' });
  const question = chat.getByRole('textbox', { name: 'Sua pergunta' });
  await question.fill('Como fazer um agendamento?');
  await question.press('Enter');
  await expect(chat.getByText('Encontrei mais de uma jornada.', { exact: false })).toBeVisible();
  await chat.getByRole('button', { name: 'Agendar atendimento no Vapt Vupt', exact: true }).click();
  await expect(chat.getByRole('link', { name: /Ver jornada: .*Vapt Vupt/ })).toHaveAttribute('href', '/jornadas/agendar-vapt-vupt');
  await question.fill('E posso entrar sem login?');
  await question.press('Enter');
  await expect(chat.locator('.assistant-message:not(.from-user)').last()).toContainText('sem login');
  await question.fill('Qual é a taxa?');
  await question.press('Enter');
  await expect(chat.getByText('A jornada publicada não informa esse detalhe.', { exact: false })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(chat).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Pergunte ao guia' })).toBeFocused();
});

test('troca o destaque por teclado, seleção direta e gesto sem abrir o link', async ({ page }) => {
  await page.goto('/');
  const image = page.locator('#spotlight-image-link');
  const heading = page.locator('#spotlight-heading');
  await expect(page.getByRole('button', { name: 'Próximo destaque' })).toBeEnabled();
  await image.focus();
  await page.keyboard.press('ArrowRight');
  await expect(heading).toHaveText('Consultar contracheque');
  await page.getByRole('button', { name: 'Destacar: Consultar processo no SEI' }).click();
  await expect(heading).toHaveText('Consultar processo no SEI');
  await image.dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 1, clientX: 140, clientY: 20 });
  await image.dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 1, clientX: 70, clientY: 22 });
  await expect(heading).toHaveText(/período aquisitivo/i);
  await expect(page).toHaveURL(/\/$/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.journey-card').first()).toHaveCSS('animation-name', 'none');
});

test('demonstração pausa, muda de cena e mantém a navegação acessível', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Assistir à demonstração' }).click();
  const tour = page.getByRole('dialog', { name: 'O guia em ação' });
  await expect(tour.getByRole('heading', { name: 'Encontre o serviço' })).toBeVisible();
  await tour.getByRole('button', { name: 'Pausar' }).click();
  await expect(tour.getByRole('button', { name: 'Reproduzir' })).toBeVisible();
  await tour.getByRole('button', { name: 'Próxima' }).click();
  await expect(tour.getByRole('heading', { name: 'Abra a sua jornada' })).toBeVisible();
  await tour.getByRole('button', { name: 'Próxima' }).click();
  await expect(tour.getByRole('link', { name: 'Abrir jornada de agendamento' })).toHaveAttribute('href', '/jornadas/agendar-vapt-vupt');
  await page.keyboard.press('Escape');
  await expect(tour).not.toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Assistir à demonstração' }).click();
  await expect(tour.getByRole('button', { name: 'Reproduzir' })).toBeVisible();
});

test('o percurso animado aparece na abertura e pode ser repetido', async ({ page }) => {
  await page.goto('/');
  const route = page.locator('#hero-route');
  const track = route.locator('.hero-route-track > span');
  await expect(route.getByRole('listitem')).toHaveText(['Buscar', 'Ler', 'Acessar']);
  await expect(track).toHaveCSS('animation-name', 'route-draw');
  await track.evaluate(async element => {
    await Promise.all(element.getAnimations().map(animation => animation.finished));
  });
  await page.getByRole('button', { name: 'Repetir animação dos três passos' }).click();
  await expect.poll(() => track.evaluate(element => element.getAnimations()[0]?.playState)).toBe('running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(route.getByRole('listitem')).toHaveCount(3);
});

test('mostra confirmação e mantém o texto quando o envio de sugestão falha', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('#suggestion-form');
  const message = form.getByLabel('Sua sugestão');
  await page.route('**/api/sugestoes', route => route.fulfill({
    status: 503,
    json: { erro: 'Envio direto indisponível. Você pode encaminhar sua sugestão pela Ouvidoria.' },
  }), { times: 1 });
  const example = 'Podem criar uma jornada para consultar atendimentos?';
  await message.fill(example);
  await form.getByRole('button', { name: 'Enviar sugestão' }).click();
  await expect(form.getByRole('status')).toContainText('Envio direto indisponível');
  await expect(message).toHaveValue(example);
  await expect(form.getByRole('button', { name: 'Copiar texto' })).toBeVisible();

  await page.route('**/api/sugestoes', route => route.fulfill({ json: { enviado: true } }));
  await form.getByRole('button', { name: 'Enviar sugestão' }).click();
  await expect(form.getByRole('status')).toContainText('Sugestão enviada');
  await expect(message).toHaveValue('');
});
