export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiUrl?: string;
  timeout: {
    action: number;
    navigation: number;
    test: number;
    expect: number;
  };
  retries: number;
  workers: number;
}

const environments: Record<string, EnvironmentConfig> = {
  development: {
    name: 'development',
    baseUrl: 'https://www.saucedemo.com',
    timeout: {
      action: 15000,
      navigation: 45000,
      test: 60000,
      expect: 10000,
    },
    retries: 2,
    workers: 4,
  },
  staging: {
    name: 'staging',
    baseUrl: 'https://www.saucedemo.com',
    timeout: {
      action: 20000,
      navigation: 60000,
      test: 90000,
      expect: 15000,
    },
    retries: 2,
    workers: 2,
  },
  production: {
    name: 'production',
    baseUrl: 'https://www.saucedemo.com',
    timeout: {
      action: 30000,
      navigation: 60000,
      test: 120000,
      expect: 20000,
    },
    retries: 3,
    workers: 1,
  },
  ci: {
    name: 'ci',
    baseUrl: 'https://www.saucedemo.com',
    timeout: {
      action: 30000,
      navigation: 60000,
      test: 120000,
      expect: 20000,
    },
    retries: 2,
    workers: 1,
  },
};

export function getEnvironment(): EnvironmentConfig {
  const envName = process.env.TEST_ENV || 'development';
  const config = environments[envName];

  if (!config) {
    throw new Error(`Unknown environment: ${envName}. Available: ${Object.keys(environments).join(', ')}`);
  }

  return config;
}

export default environments;
