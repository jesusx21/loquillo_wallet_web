export const get = (obj: Record<string, any>, key: string, defaultValue: any) => {
  return obj[key] !== undefined ? obj[key] : defaultValue;
};
