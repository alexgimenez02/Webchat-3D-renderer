export enum ENVIRONMENT {
  PRODUCTION = 'production',
  STAGING = 'staging',
  LOCAL = 'local',
}
export enum NODE_ENV {
  PRODUCTION = 'production',
  DEVELOPMENT = 'development',
  TEST = 'test',
}

const isExpectedEnvironemnt = (
  env: ENVIRONMENT,
  expected: ENVIRONMENT
): boolean => env === expected

export const getEnvironment = (): ENVIRONMENT => {
  return process.env.ENVIRONMENT as ENVIRONMENT
}

export const isLocal = (env?: ENVIRONMENT): boolean =>
  isExpectedEnvironemnt(env || getEnvironment(), ENVIRONMENT.LOCAL)

export const isStaging = (env?: ENVIRONMENT): boolean =>
  isExpectedEnvironemnt(env || getEnvironment(), ENVIRONMENT.STAGING)

export const isProduction = (env?: ENVIRONMENT): boolean =>
  isExpectedEnvironemnt(env || getEnvironment(), ENVIRONMENT.PRODUCTION)


