export const fields = [
  ['current_flow', 'Jornada atual (AS-IS)'],
  ['proposed_flow', 'Jornada proposta (TO-BE)'],
  ['difficulties', 'Pontos de dificuldade'],
  ['eliminated', 'Etapas eliminadas'],
  ['simplified', 'Etapas simplificadas'],
  ['automated', 'Etapas automatizadas'],
  ['expected_benefits', 'Benefícios esperados'],
  ['measured_results', 'Resultados mensurados'],
  ['evidence', 'Evidências internas'],
] as const;

export type Comparison = Partial<Record<typeof fields[number][0], string>>;
