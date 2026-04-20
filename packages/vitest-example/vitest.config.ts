import { defineConfig } from "vitest/config";
import SollSequencer from "@marginallyuseful/soll-vitest/sequencer";

export default defineConfig({
  test: {
    testTimeout: 60000,
    sequence: {
      sequencer: SollSequencer,
    },
  },
});
