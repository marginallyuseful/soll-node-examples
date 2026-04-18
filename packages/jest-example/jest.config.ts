import type { Config } from "jest";

const config: Config = {
  preset: "@marginallyuseful/soll-jest",
  transform: {
    "^.+\\.tsx?$": "@swc/jest",
  },
};

export default config;
