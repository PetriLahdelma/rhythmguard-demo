module.exports = {
  plugins: ['stylelint-plugin-rhythmguard'],
  extends: ['stylelint-plugin-rhythmguard/configs/recommended'],
  rules: {
    'rhythmguard/use-scale': [
      true,
      {
        preset: 'rhythmic-4',
        fixToScale: true,
      },
    ],
    'rhythmguard/prefer-token': [
      true,
      {
        tokenPattern: '^--space-',
        tokenMap: {
          '4px': 'var(--space-1)',
          '8px': 'var(--space-2)',
          '12px': 'var(--space-3)',
          '16px': 'var(--space-4)',
          '24px': 'var(--space-6)'
        },
      },
    ],
    'rhythmguard/no-offscale-transform': [
      true,
      {
        preset: 'rhythmic-4',
        fixToScale: true,
      },
    ],
  },
};
