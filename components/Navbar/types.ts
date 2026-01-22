import { z } from "zod";
import { NavbarSchema } from "./schema";

// Derive types from schema
export type NavigationContent = z.infer<typeof NavbarSchema>;

// Export helper types for convenience
export type NavLink = NavigationContent["links"][number];
export type NavChild = NonNullable<NavLink["children"]>[number];
export type Logo = NavigationContent["logo"];
