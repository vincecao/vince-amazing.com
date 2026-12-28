import next from 'eslint-config-next/core-web-vitals';

const config = [
  ...next,
  {
    rules: {
      'react/display-name': 'off',
    },
  },
  {
    ignores: ['dist/**', 'node_modules/**', 'next-env.d.ts'],
  },
];

export default config;
