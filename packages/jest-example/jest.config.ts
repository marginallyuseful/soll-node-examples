import type { Config } from "jest";

const config: Config = {
  preset: "@marginallyuseful/soll-jest",
  testTimeout: 60000,
  transform: {
    "^.+\\.tsx?$": "@swc/jest",
  },
};

export default config;
