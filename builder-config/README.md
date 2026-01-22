# Builder.io Configuration

This folder contains all Builder.io configuration in a modular, maintainable structure.

## 📁 File Structure

```
builder-config/
├── index.ts           # Main entry point - initializes everything
├── design-tokens.ts   # Design system tokens (colors, spacing, etc.)
├── components.ts      # Component registration
└── README.md         # This file
```

## 📄 File Descriptions

### `index.ts`
Main entry point that:
- Initializes Builder.io with API key
- Registers design tokens
- Registers all components
- Auto-runs on import

**Usage:**
```typescript
// Automatically initializes Builder.io
import Builder from "@/builder-config";

// Or import specific functions
import { setupBuilder } from "@/builder-config";
```

### `design-tokens.ts`
Contains all design system tokens including:
- **Colors** - Theme colors, brand colors, semantic colors
- **Spacing** - Tailwind spacing scale
- **Typography** - Font sizes, families, weights, line heights, letter spacing
- **Border** - Radius and width tokens
- **Shadows** - Box shadow presets
- **Opacity** - Opacity scale
- **Z-Index** - Z-index scale

**Usage:**
```typescript
import { builderDesignTokens } from "@/builder-config/design-tokens";

// Use in Builder.register
Builder.register("editor.settings", builderDesignTokens);
```

### `components.ts`
Registers all custom components that can be used in Builder.io editor.

**Usage:**
```typescript
import { registerComponents } from "@/builder-config/components";

// Register all components
registerComponents();
```

**Adding New Components:**
```typescript
// 1. Import the component config
import { YourComponentConfig } from "@/components/YourComponent";

// 2. Register in registerComponents function
export function registerComponents() {
  // ... existing registrations
  Builder.registerComponent(
    YourComponentConfig.component, 
    YourComponentConfig.builder
  );
}
```

## 🚀 Usage Examples

### Basic Usage (Auto-initialization)

Just import anywhere in your app:

```typescript
// app/layout.tsx or any file that runs on app start
import "@/builder-config";
```

The configuration will automatically initialize Builder.io.

### Manual Initialization

If you need more control:

```typescript
import { setupBuilder } from "@/builder-config";

// Call explicitly
setupBuilder();
```

### Using Builder Instance

```typescript
import { Builder } from "@/builder-config";

// Use Builder instance
Builder.registerComponent(/* ... */);
```

## 🔧 Configuration

### Environment Variables

Required environment variable:
```env
NEXT_PUBLIC_BUILDER_IO_KEY=your-builder-io-api-key
```

### Design Token Customization

To add or modify design tokens, edit `design-tokens.ts`:

```typescript
export const builderDesignTokens = {
  designTokens: {
    colors: [
      // Add your custom colors
      { name: "Custom Color", value: "var(--custom-color)" },
    ],
    // ... other tokens
  }
};
```

## 📦 Component Registration Pattern

All components follow this pattern:

1. **Component has a Config object** (in `components/[Component]/index.tsx`):
```typescript
export const ComponentConfig = {
  component: ComponentClient,
  schema: ComponentSchema,
  defaultContent: DEFAULT_CONTENT,
  builder: schemaToBuilderComponent({...}),
  storybook: zodObjectToArgTypes(...),
} as const;
```

2. **Register in `components.ts`**:
```typescript
import { ComponentConfig } from "@/components/Component";

Builder.registerComponent(
  ComponentConfig.component, 
  ComponentConfig.builder
);
```

## 🎯 Benefits

### Before Refactor
- ❌ 260+ lines in single file
- ❌ Hard to navigate
- ❌ Mixed concerns (tokens + components)
- ❌ Difficult to maintain

### After Refactor
- ✅ Modular structure
- ✅ Separation of concerns
- ✅ Easy to find specific config
- ✅ Simple to add new components
- ✅ Clear documentation
- ✅ Better maintainability

## 🔄 Migration from Old Structure

### Old Way (builder-registry.ts)
```typescript
import { builder, Builder } from "@builder.io/react";
import { AboutUsHeroConfig } from "./components/AboutUsHero";

// 260 lines of config...
Builder.registerComponent(AboutUsHeroConfig.component, AboutUsHeroConfig.builder);
```

### New Way
```typescript
// Just import once, everything is configured
import "@/builder-config";
```

The old `builder-registry.ts` file is kept for backward compatibility but now just re-exports from the new structure.

## 📝 Maintenance

### Adding a New Component

1. Create component with Config object
2. Add to `builder-config/components.ts`:
```typescript
import { NewComponentConfig } from "@/components/NewComponent";

export function registerComponents() {
  // ... existing
  Builder.registerComponent(
    NewComponentConfig.component, 
    NewComponentConfig.builder
  );
}
```

### Modifying Design Tokens

Edit `builder-config/design-tokens.ts` and add/modify tokens in the appropriate section.

### Adding New Token Categories

```typescript
export const builderDesignTokens = {
  designTokens: {
    // ... existing
    yourNewCategory: [
      { name: "Item 1", value: "value1" },
      { name: "Item 2", value: "value2" },
    ]
  }
};
```

## 🐛 Troubleshooting

### Builder.io not initializing
- Check that `NEXT_PUBLIC_BUILDER_IO_KEY` is set
- Ensure `@/builder-config` is imported early in your app

### Component not showing in Builder.io editor
- Verify component is registered in `components.ts`
- Check that Config object is properly exported
- Ensure Builder.io is initialized before registration

### Design tokens not showing
- Verify `builderDesignTokens` is registered
- Check for syntax errors in token definitions
