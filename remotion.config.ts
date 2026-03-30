import { Config } from "@remotion/cli/config";

// Tell Remotion where staticFile() resolves from.
// Your audio lives at src/public/audio/... so we point there.
Config.setPublicDir("src/public");
