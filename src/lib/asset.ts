/** Resolve a file in /public respecting Vite's base path (absolute in production, relative in preview). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
