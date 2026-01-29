export const TestConfig = {
  // Browser configurations
  browsers: {
    chromium: {
      enabled: true,
      headless: process.env.HEADLESS !== 'false',
    },
    firefox: {
      enabled: true,
      headless: process.env.HEADLESS !== 'false',
    },
    webkit: {
      enabled: false,
      headless: process.env.HEADLESS !== 'false',
    },
  },

  // Screenshot settings
  screenshots: {
    onFailure: true,
    fullPage: false,
    format: 'png' as const,
  },

  // Video settings
  video: {
    mode: 'retain-on-failure' as const,
    size: { width: 1280, height: 720 },
  },

  // Trace settings
  trace: {
    mode: 'on-first-retry' as const,
  },

  // Viewport settings
  viewport: {
    desktop: { width: 1920, height: 1080 },
    tablet: { width: 768, height: 1024 },
    mobile: { width: 375, height: 812 },
  },

  // Reporting
  reporting: {
    html: {
      enabled: true,
      outputFolder: 'reports/html-report',
      open: 'never' as const,
    },
    json: {
      enabled: true,
      outputFile: 'reports/test-results.json',
    },
    junit: {
      enabled: true,
      outputFile: 'reports/junit-results.xml',
    },
    allure: {
      enabled: false,
      outputFolder: 'reports/allure-results',
    },
  },

  // Tags for test filtering
  tags: {
    smoke: '@smoke',
    regression: '@regression',
    critical: '@critical',
    flaky: '@flaky',
    slow: '@slow',
    accessibility: '@a11y',
  },
} as const;

export default TestConfig;
