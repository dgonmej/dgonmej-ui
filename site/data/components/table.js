const columns = {
  es: [
    { key: 'invoice', header: 'Factura' },
    { key: 'client', header: 'Cliente' },
    { key: 'status', header: 'Estado' },
    { key: 'amount', header: 'Importe', align: 'end' },
  ],
  en: [
    { key: 'invoice', header: 'Invoice' },
    { key: 'client', header: 'Client' },
    { key: 'status', header: 'Status' },
    { key: 'amount', header: 'Amount', align: 'end' },
  ],
};
const rows = {
  es: [
    { invoice: '0042', client: 'Estudio Lima', status: 'Pagada', amount: '1.250,00 €' },
    { invoice: '0043', client: 'Radio Aurora', status: 'Pendiente', amount: '480,00 €' },
    { invoice: '0044', client: 'Café del Puerto', status: 'Vencida', amount: '95,50 €' },
  ],
  en: [
    { invoice: '0042', client: 'Lime Studio', status: 'Paid', amount: '€1,250.00' },
    { invoice: '0043', client: 'Radio Aurora', status: 'Pending', amount: '€480.00' },
    { invoice: '0044', client: 'Harbour Café', status: 'Overdue', amount: '€95.50' },
  ],
};

export default {
  slug: 'table',
  group: 'structure',
  name: { es: 'Tabla', en: 'Table' },
  summary: {
    es: 'Tabla de datos con tres densidades y filas alternas. En pantallas estrechas se desplaza en horizontal dentro de su caja, sin romper la página.',
    en: 'Data table with three densities and striped rows. On narrow screens it scrolls horizontally inside its box without breaking the page.',
  },
  props: {
    columns: { es: 'Las columnas: `[{ key, header, align? }]`; `align: \'end\'` para números e importes.', en: 'The columns: `[{ key, header, align? }]`; `align: \'end\'` for numbers and amounts.' },
    rows: { es: 'Las filas: objetos con una clave por columna.', en: 'The rows: objects with one key per column.' },
    emptyText: { es: 'Texto cuando no hay filas.', en: 'Text when there are no rows.' },
    label: { es: 'Nombre accesible de la tabla.', en: 'Accessible name of the table.' },
    density: { values: ['compact', 'regular', 'comfortable'], es: 'Altura de las filas.', en: 'Row height.' },
    striped: { es: 'Filas alternas sombreadas.', en: 'Shaded alternate rows.' },
  },
  parts: {
    container: { es: 'La caja con scroll horizontal.', en: 'The horizontally scrolling box.' },
    table: { es: 'El `<table>`.', en: 'The `<table>`.' },
  },
  examples: [
    {
      id: 'facturas',
      title: { es: 'Facturas', en: 'Invoices' },
      text: { es: 'Los importes, alineados a la derecha para compararlos de un vistazo.', en: 'Amounts are right-aligned so they compare at a glance.' },
      stack: true,
      html: { es: `<dgonmej-ui-table label="Facturas del trimestre" striped></dgonmej-ui-table>`, en: `<dgonmej-ui-table label="Quarterly invoices" striped></dgonmej-ui-table>` },
      props: { 'dgonmej-ui-table': { columns, rows } },
      js: {
        es: `tabla.columns = [\n  { key: 'invoice', header: 'Factura' },\n  { key: 'client', header: 'Cliente' },\n  { key: 'amount', header: 'Importe', align: 'end' },\n];\ntabla.rows = [{ invoice: '0042', client: 'Estudio Lima', amount: '1.250,00 €' }];`,
        en: `table.columns = [\n  { key: 'invoice', header: 'Invoice' },\n  { key: 'client', header: 'Client' },\n  { key: 'amount', header: 'Amount', align: 'end' },\n];\ntable.rows = [{ invoice: '0042', client: 'Lime Studio', amount: '€1,250.00' }];`,
      },
    },
  ],
  a11y: {
    es: [
      'Es un `<table>` de verdad con cabeceras: el lector de pantalla anuncia fila y columna.',
      'La caja con scroll es una región con nombre y se puede enfocar, para desplazarla con el teclado.',
      'Los textos se escapan: los datos nunca se interpretan como HTML.',
    ],
    en: [
      'It’s a real `<table>` with headers: screen readers announce row and column.',
      'The scrolling box is a named, focusable region, so it can be scrolled with the keyboard.',
      'Text is escaped: data is never interpreted as HTML.',
    ],
  },
};
