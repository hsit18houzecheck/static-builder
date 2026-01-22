/**
 * Builder.io Configuration
 * Central configuration and initialization for Builder.io
 */

"use client";

import { builder, Builder } from "@builder.io/react";
import { builderDesignTokens } from "./design-tokens";
import { registerComponents } from "./components";

/**
 * Initialize Builder.io with API key
 */
// function initializeBuilder() {
//   if (process.env.NEXT_PUBLIC_BUILDER_IO_KEY) {
//     builder.init(process.env.NEXT_PUBLIC_BUILDER_IO_KEY);
//   } else {
//     console.error("NEXT_PUBLIC_BUILDER_IO_KEY is not set");
//   }
// }

/**
 * Register design tokens with Builder.io editor
 */
function registerDesignTokens() {
  Builder.register("editor.settings", builderDesignTokens);
}

/**
 * Complete Builder.io setup
 * Call this once at app initialization
 */
export function setupBuilder() {
  // initializeBuilder();
  registerDesignTokens();
  registerComponents();
}

// Auto-initialize on import
setupBuilder();

// Export Builder instance for use in other parts of the app
export { Builder };
export default Builder;
