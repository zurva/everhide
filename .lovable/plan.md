# Replace Product Catalog Downloads

## Scope
- Replace the motorcycle catalog with the supplied 2026 motorcycle PDF and add the supplied dressing, working, and boxing catalogs.
- Keep the existing checklist modal, entry points, and multi-download behavior unchanged.

## Implementation
- Store all four uploaded PDFs as Lovable assets and retain matching local public PDF copies for the existing preview fallback.
- Update the shared catalog checklist with all four categories and their download filenames.

## Verification
- Check each file against its upload, confirm each checklist choice points to the right PDF, and verify downloads through the site interface.
