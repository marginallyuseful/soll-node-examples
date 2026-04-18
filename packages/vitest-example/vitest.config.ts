import { defineConfig } from "vitest/config";
import SollSequencer from "@marginallyuseful/soll-vitest/sequencer";

export default defineConfig({
  test: {
    sequence: {
      sequencer: SollSequencer,
    },
  },
});
