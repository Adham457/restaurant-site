# Kooko React + Vite + Radix + Tailwind Template

This is the bundled starting project for Kooko web applications. It contains a React + TypeScript + Vite frontend, Radix Primitives, Tailwind CSS, and an optional Supabase client. The default page runs without Supabase configuration.

Shared execution requirements and modification permissions are defined in `references/webdev_app/SKILL.md`. Data apps additionally follow `references/supabase_frontend.md`. This document only describes the template.

## Structure

| Location | Purpose |
| --- | --- |
| `src/App.tsx` | Application composition |
| `src/main.tsx` | React entry and initial loading-state dismissal |
| `src/pages`, `src/components`, `src/features` | Business pages, UI components, and feature code |
| `src/styles`, `src/assets` | Styles and bundled resources |
| `src/lib/supabase.ts` | Optional shared Supabase client, `runSupabaseOperation` request helper, and `mediaUrl` Storage rendering helper |
| `src/lib/cn.ts` | Helper for composing conditional Tailwind classes |
| `public` | Static files copied without hashing; created on demand when static assets are needed |
| `public/icons/favicon.ico` | Application-specific browser tab icon created during generation; create `public/icons/` first |
| `index.html` | HTML entry, page metadata, and initial Kooko loading overlay |
| `package.json`, `vite.config.ts`, `tsconfig*.json` | Dependencies, scripts, and build/type-checking configuration |

Directories that are not part of the shipped skeleton (for example `src/pages`, `src/features`, `src/assets`, `public`, `public/icons`) are created on demand; the table describes their purpose rather than guaranteeing that every directory is precreated. Create them with `mkdir -p` before inspecting or writing into them.

## Preconfigured behavior

The initial loading overlay follows the system light/dark preference and displays the Kooko icon with a shimmer. It fades out after React completes its initial render. The React entry also mounts a shared Sonner `Toaster` for operation failure messages.

During application generation, the Agent creates `public/icons/favicon.ico` from the application's branding or theme and declares it in `index.html` with `<link rel="icon" type="image/x-icon" href="%BASE_URL%icons/favicon.ico" />`. Vite copies the icon to `dist/icons/favicon.ico` without hashing. This nested path is separate from root `/favicon.ico`, which the platform gateway handles specially. Existing applications keep their icon artwork when migrating the file and HTML reference to the new path.

The template includes a protected optional Supabase client so a static app can later become a data app without replacing its foundation. Static apps do not import or initialize it. Data apps follow `references/supabase_frontend.md` for the shared client, operation helper, authentication lifecycle, Storage URL handling, environment pair, and failure states.

The platform installs and builds in a temporary source copy and writes `VITE_PUBLIC_BASE` there. After validation succeeds, only `dist` is returned to the source directory. The copy is removed on exit; the original dependencies, lockfile, and environment files remain unchanged.

`npm run dev` starts Vite, `npm run build` performs TypeScript checking and produces the Vite build in `dist/`, and `npm run preview` serves the build locally. Vite hashes imported resources into `dist/assets`; files in `public` are copied without hashing.
