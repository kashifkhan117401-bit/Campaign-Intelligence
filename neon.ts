import { defineConfig } from "@neon/config/v1";

export default defineConfig({
   // Declare your Neon services here
  preview: {
    realtime: {
      allowedOrigins: [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
      ],
    },
  },
  auth: true,
  buckets: {
    videos: {},
  },
  functions: {
    hello: {
      name: "Campaign Intelligence Neon Service",
      source: "./hello.ts",
      env: {
        REALTIME_URL: { value: process.env.NEON_REALTIME_URL, required: true },
        REALTIME_SECRET: { value: process.env.NEON_REALTIME_SECRET, required: true },
      },
    },
  },
  // Branch policy: per-branch tuning
  branch: (branch) => {
    if (branch.isDefault) {
      // Default branch: no overrides, uses project defaults
      return {};
    }
    if (!branch.exists) {
      // New non-default branches: auto-expire
      // Run `neon checkout <name>` to create a new branch with these settings
      return { ttl: "7d" };
    }
    // Existing branch: no changes
    return {};
  },
});
