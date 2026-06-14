// Color de acento por tipo de receta. Única fuente de verdad —
// RecipeCard, la página de receta y los filtros leen de aquí.
export const tipoColors: Record<string, string> = {
  'pasta':          '#E8744A',
  'arroz':          '#D4A017',
  'carnes':         '#C0392B',
  'pescado':        '#4A9EF4',
  'verduras':       '#4CAF72',
  'huevos':         '#F2C14E',
  'sushi':          '#E86A8A',
  'pan y masas':    '#C98F5A',
  'snacks':         '#9B7EDE',
  'sopas y caldos': '#5BC8C4',
  'postres':        '#E89BC7',
  'otro':           '#777770',
};

export function getTipoColor(tipo: string): string {
  return tipoColors[tipo] ?? '#777770';
}
