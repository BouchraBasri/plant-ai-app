"use strict";

var nextConfig = {
  turbopack: {}
};
module.exports = nextConfig;

var withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true
});

module.exports = withPWA({
  reactStrictMode: true
});
//# sourceMappingURL=next.config.dev.js.map
