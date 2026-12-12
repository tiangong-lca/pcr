# Restore 91 original PCR identities on current upstream

Decision: user-authorized identity relocation at 2026-12-10T08:56:37.297Z. Port [Candy PR56](https://github.com/Candywangx/tiangong-lca-pcr/pull/56) onto upstream main 89d99286dcb3a7db62752f4e9e601f0d10dcbec1.

Use current upstream content for all 91 source records, including the later 01962 flower revision. Both Markdown languages and manifest fields change only by complete-token PCR identity substitution. Product boundaries, UUIDs, quantities, translations and lifecycle remain unchanged. The shared 44720/44730 record is excluded.

Preserve 81 accepted edges and their relation types ({"narrower":81}); 10 records without accepted mappings remain unmapped. Prior acceptance remains in mapping history; identity moves are retained in the [restoration registry](../../classifications/migrations/original-pcr-id-restorations.json). This acceptance records identity relocation, not scientific approval or broader applicability.

Regenerate projections and derived indexes using upstream tools. Preserve all 819 upstream routes and historical anchors; add 182 document roots and 52 mirrored chapters. Identity moves total 460, bounded by the PR56 limit of 600; route, source-file and resource limits remain unchanged. Keep current upstream transport/navigation logic; do not reintroduce removed packed-source evidence or unrelated Candy migrations. No PR or deployment is requested.

The port includes the minimal tested alias-generator prerequisite from PR56 base ae43bb2db79675969881baf30658cb7ceb4482b6: schema-valid material identities without an accepted edge are not retired aliases. Existing safeguards reject mismatched lifecycle/identity and symbolic-link manifests; missing/empty records retain their locators. No positive edge is manufactured.


## Subsequent final state (2026-12-11)

The identity-only and ten-unmapped descriptions above record the initial port. Subsequent accepted decisions repair nine scoped products plus 01962; all ten now have explicit narrower edges, bringing this upstream baseline from 1,946 to 1,956. Eighty-one methods retain identity-only Markdown changes. Ninety-one former semantic IDs now receive generated terminal canonical-PCR locators, never automatic content following. The minimal migration source is `classifications/migrations/original-pcr-id-restorations.json`; [the final delivery decision](2026-12-11-pcr91-upstream-delivery.md) supersedes the initial delivery summary.
