export class EnvError extends Error {
  constructor(message: string) {
    super(message);
    this.message = `Environment error: ${this.message}`;
  }
}
