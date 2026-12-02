import type { CodegenConfig } from "@graphql-codegen/cli";
import { existsSync } from "node:fs";

// Regenerates src/gql/graphql.ts — the TypeScript types of the Directus schema.
//
//   pnpm codegen
//
// Directus builds its GraphQL schema per role: a token only sees the
// collections and fields its role's policies may read. The token used here
// belongs to a service user in the role "Gottesdienstleitend", so the generated
// types describe what a member actually receives — not the admin view, which
// would include editorial fields the app can never read. A field missing from
// the output is therefore a permissions question in Directus, not a codegen bug.
//
// DIRECTUS_CODEGEN_TOKEN lives in .env (gitignored). It must NOT start with
// VITE_: Vite inlines every VITE_* variable into the shipped bundle.
if (existsSync(".env")) process.loadEnvFile(".env");

const url = process.env.VITE_PUBLIC_DIRECTUS_URL;
const token = process.env.DIRECTUS_CODEGEN_TOKEN;
if (!url || !token) {
  throw new Error(
    "codegen needs VITE_PUBLIC_DIRECTUS_URL and DIRECTUS_CODEGEN_TOKEN (see .env.example)",
  );
}

const config: CodegenConfig = {
  schema: [{ [`${url}/graphql`]: { headers: { Authorization: `Bearer ${token}` } } }],
  generates: {
    // Only the schema types. The other files in src/gql/ are not generated:
    // gql.ts / fragment-masking.ts are leftovers of the old client preset
    // (fragment-masking.ts imports `Incremental` from here), and
    // extra-types.ts is maintained by hand. src/gql/ is excluded from ESLint
    // and Prettier, so the output is used as emitted.
    "src/gql/graphql.ts": {
      plugins: ["typescript"],
      config: {
        // Both match what the old client preset emitted, which the app is
        // written against: string unions instead of `enum` (not allowed under
        // `erasableSyntaxOnly`), and `any` for Directus' custom scalars
        // (JSON, Date, ...) instead of the plugin's newer `unknown` default.
        enumsAsTypes: true,
        defaultScalarType: "any",
      },
    },
  },
};

export default config;
