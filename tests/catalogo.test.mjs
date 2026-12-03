import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { describe, it, expect } from 'vitest';
import { guides } from '../lib/etapas';
import catalog from '../lib/catalogo.json' with { type: 'json' };

const { search } = createRequire(import.meta.url)('../public/busca.js');
const categoryFor = id => catalog.categorias.find(item => item.id === id);
const find = (query, filters = {}, favorites = []) => search(catalog.jornadas, {
  query, category: 'todas', sort: 'featured', ...filters,
}, new Set(favorites), categoryFor).map(item => item.id);

describe('Busca do catálogo', () => {
  it('reconhece intenção, acentos e pequenas divergências', () => {
    expect(find('Preciso comprovar minha renda')).toContain('consultar-contracheque');
    expect(find('QUERO CONSULTAR FERIAS')).toEqual(['periodo-aquisitivo-ferias']);
    expect(find('cotnracheque')).toContain('consultar-contracheque');
    expect(find('quero marcar um atendimento')).toEqual(['agendar-vapt-vupt','agendar-servicos-ago']);
    expect(find('esqueci minha senha')).toEqual(['alterar-senha-recadastramento']);
    expect(find('preciso assinar um documento')).toEqual(['cadastrar-usuario-externo-sei']);
  });
  it('combina filtros, aplica ordenação e aceita buscas sem resultado', () => {
    expect(find('fornecedor', { need: 'cadastro', category: 'fornecedores', sort: 'az' }))
      .toEqual(['atualizar-comprasnet','atualizar-sislog']);
    expect(find('férias', { category: 'favoritos' }, ['consultar-contracheque'])).toEqual([]);
    expect(find('propulsor fotônico')).toEqual([]);
  });
  it('inclui imagens originais, miniaturas e etapas para cada jornada', async () => {
    expect(catalog.jornadas).toHaveLength(12);
    for (const item of catalog.jornadas) {
      expect(guides[item.id].alternative ? guides[item.id].alternative.length + 2 : guides[item.id].stages.length).toBe(item.passos);
      const png = await readFile('public' + item.imagem);
      expect(png.subarray(1, 4).toString()).toBe('PNG');
      const thumb = await readFile('public' + item.miniatura);
      expect(thumb.subarray(8, 12).toString()).toBe('WEBP');
    }
  });
});
