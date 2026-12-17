# Reconcile aquatic product release, water and shared burdens

On 2026-12-15 the primary agent revised the three candidate methods. This decision preserves the original classification decisions for [04352](cpc04-04352-20261210-identity-closure.md), [04933](cpc04-04933-20261210-identity-closure.md) and [04934](cpc04-04934-20261210-identity-closure.md). Earlier evidence hashes describe the earlier revisions. The current projections bind the revised English sources. Scientific and independent translation review remain open.

## Decisions

- 04352 requires species-specific production and release evidence. Equipment, recovered stock and unused cylinders reconcile separately. Unexplained imbalances cannot become measured emissions. Attribute shared equipment and initial charge on the same service basis. Trace returns, ice, liners and box trips to the original release.
- 04933 limits the treatment exchange to actual external handover. Reconcile water components before allocation, separating onsite treatment, direct releases, retained material and reuse.
- 04934 uses buyer-accepted supplied mass with qualifying retained carrier water counted once. Keep formulation and residual water in the balance. Correct rework against the original campaign and assign retirement treatment to lifetime users.

## Measurement evidence for 04934

The retained [official response archive](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/04352/evidence/official-support-original.json.gz) and [original receipt](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/04352/evidence/official-support-original-receipt.json) match on compressed and decompressed SHA-256. These historical records establish measurement identities only.

| Row | Property pointer | Unit group pointer | Reference unit |
| --- | --- | --- | --- |
| compressed_air | /support/flowproperties/65 | /support/unitgroups/8 | m3 |
| road_freight | /support/flowproperties/52 | /support/unitgroups/5 | t*km |

The first property is Volume at the documented delivery conditions. Normal Volume at /support/flowproperties/60 shares its unit group but requires an independently established basis. The second property measures cargo mass times distance. Neither identifies a supplier, compressor route or vehicle. Both product UUIDs remain unverified.

## Additional boundary and allocation decisions

- 04352 records the gross discharge of each ion separately. Net attribution requires a traceable unchanged return to the same waterbody with reconciled stocks and no repeated deduction. A producer reversal transfers the lot's inherited burdens and removes its original output credit before the new form enters a separate pool. Independent downstream processing keeps the original release.
- 04933 distinguishes natural shore deposits from waste handed over for recovery. A cleanup contract alone cannot establish either status. Record the point of entry, document the transition to product status and exclude cleanup quantities from the released mass denominator.
- 04934 applies the asset protocol to every contributing stage. Reconcile concurrent equipment use against one service register and exclude overlapping supplier coverage.

The December 15 inventories contained 37 rows for 04352, 44 for 04933 and 81 for 04934 in each language. The 73 previously selected flow bindings remain unchanged. The 89 unresolved rows include three newly specified inputs. Retained [shrimp identity evidence](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/04352/row-uuid-audit.json) does not establish `returned_whole`. The [algal identity evidence](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/final-repair/04933/row-uuid-audit.json) does not establish `shore_cast_resource` or `shore_cast_waste`. The three UUIDs remain blank pending direct verification. These changes do not establish commercial production, ecological representativeness or supplier compatibility.

## December 17 follow-up

For 04352, measure each seawater and offsite wastewater exchange as the whole stream at its actual boundary. Use only its water component to close the stage water balance. For example, a hypothetical 100 kg wastewater transfer with a measured water fraction of 0.96 contributes 96 kg to the water balance and 100 kg to the transfer record. The other 4 kg is already in the transferred mass. The facility must establish the actual receiving unit, composition and treatment coverage before scaling a supplier dataset.

The three Chinese texts now use field labels and list separators recognized by the projection reader. The English and Chinese methods have 17, 13 and 16 required qualifiers for 04352, 04933 and 04934 respectively. The calculation, quality and source tables retain their native identifiers.

The current inventories have 39, 46 and 83 rows per language. Each method separates synthetic and externally reclaimed R134a lost before first use. Of the 168 rows, 76 have selected flow identities and 92 remain unverified, including each reclaimed handling row. This clarification leaves the original mappings, candidate status and independent review requirements unchanged.
