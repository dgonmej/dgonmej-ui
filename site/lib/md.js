// Text with inline `code` to safe HTML: everything is escaped and only backticks are converted
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const md = (s) => escape(s ?? '').replace(/`([^`]+)`/g, '<code>$1</code>');
