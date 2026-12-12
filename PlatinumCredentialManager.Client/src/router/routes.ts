// utils/routes.ts
export const categoriesPath = (): string => `/cred-categories`;
export const categoryPath = (categoryId: number | string): string => `/cred-categories/${categoryId}`;
export const credentialPath = (credentialId: number | string, categoryId: number | string): string => `/cred-categories/${credentialId}/${categoryId}`
export const homePath = () => "/";
export const searchUpPath = ():string => `/cred-searchup/`;
export const homepagePath = ():string => `/cred-homepage/`;