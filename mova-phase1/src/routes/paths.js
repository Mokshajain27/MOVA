export const homeFor = (role) => `/${role.toLowerCase()}`;
export const slug = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
