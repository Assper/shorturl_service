export const config = () => ({
  port: parseInt(process.env.PORT || '3000'),
  env: process.env.NODE_ENV || 'development',
  domain: process.env.DOMAIN,
  apiToken: process.env.API_AUTH_TOKEN,
  db: {
    uri: process.env.MONGO_URI,
  },
});

export type Config = ReturnType<typeof config>;
