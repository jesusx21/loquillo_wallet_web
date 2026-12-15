export type Json<Value = any, Key extends string = string> = Record<Key, Value>;
export type UUID = `${string}-${string}-${string}-${string}-${string}`;