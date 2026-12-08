export const today = () => new Date().toLocaleDateString('en-CA');
export const clock = (d = new Date()) => new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
