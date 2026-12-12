# Retained source evidence for original-ID restoration

This directory contains source evidence needed by the delivered PCRs, not authoring reviews or software test reports.

- `archive-manifest.json` pins four original compressed archives and their uncompressed SHA-256 values. They retain the exact source bytes from the historical preparation commit.
- `cut-flower-official-responses.json.gz` retains public flow/support responses and source query context. Current use-point identities and support properties are described in `cut-flower-bindings.json`; historical candidate responses do not become approved bindings.
- `nine-pcr-official-responses.json.gz` retains raw direct-response strings, hash receipts and bounded pagination/search evidence. `inventory-bindings.json` lists the ten changed inventory rows across five PCRs. A response identity never supplies a producer quantity, recipe, provider compatibility or scientific approval.
- `classification-official-pages.json.gz` and `classification-counterevidence-N117597.txt.gz` retain the dated classification/manufacturer source and counterevidence for the nine scoped repairs. They do not establish current statutory applicability for a producer's actual item.

The archives are not rewritten to replace historical path strings embedded in original responses. Current manifest and ADR references point to these retained files. Reference-product identities without a compatible official response remain unverified.
