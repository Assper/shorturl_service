export type Constructor<
  TInstance = object,
  TParams extends Array<any> = any[],
> = new (...args: TParams) => TInstance;
