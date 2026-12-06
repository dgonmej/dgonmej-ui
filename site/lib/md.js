// Texto con `código` en línea a HTML seguro: se escapa todo y solo se convierten las comillas invertidas
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const md = (s) => escape(s ?? '').replace(/`([^`]+)`/g, '<code>$1</code>');
