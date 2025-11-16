module.exports = {
  apps: [
    {
      name: 'Ana',
      port: '3000',
      exec_mode: 'cluster',
      instances: 'max',
      script: './.output/server/index.mjs',
    },
  ],
}
