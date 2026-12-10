import { defineAgent } from "eve";

export default defineAgent({
  "model": "openai/gpt-5",
  "reasoning": "medium",
  "compaction": {
    "threshold": 0.7
  }
});
