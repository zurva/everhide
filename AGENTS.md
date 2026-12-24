# Architecture rules

- Preserve existing numeric product IDs when adding products so published detail links remain stable.
- Bundle optimized product WebP photos when the asset service fails on the current host so galleries remain visible on self-hosted deployments.
- Bundle optimized homepage banner WebP images when asset delivery fails on the current host so the slideshow remains visible on self-hosted deployments.
- Keep a local public copy of downloadable PDFs that also use CDN pointers when Vite preview cannot resolve platform asset URLs, so local download links remain functional.
- Keep new product entries aligned across the catalog, featured collection, detail pages, and inquiry selector so buyers can discover and inquire about every model.
- Render optional product-specification fields by their supplied names and only when present, so category-specific details remain accurate without invented placeholder values.

- Bundle certificate badge and preview images and serve certificate PDFs from public downloads so external hosting does not depend on Lovable-only asset paths.

- Lazy-load Facility media and mount only the selected external video player after a user click, so other pages avoid its media cost.
- Keep optimized Facility image public fallbacks alongside CDN pointers because the external live host cannot resolve Lovable-only asset paths.
