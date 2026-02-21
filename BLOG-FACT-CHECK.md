# Blog Content Fact-Check Report
**Date:** February 20, 2026
**Scope:** All 10 blog posts on NextGen Mission Critical

---

## Summary

15 major factual claims were verified across all 10 posts. **12 claims are accurate or well-supported.** **3 claims need correction or refinement.** Details below.

---

## VERIFIED CLAIMS (Accurate)

### 1. "$11.3 million per MW" global construction cost
**Status: ✅ ACCURATE**
JLL's 2026 Global Data Center Outlook forecasts a 6% increase to $11.3M/MW globally. Cushman & Wakefield's U.S. average across 19 markets is $11.7M/MW. Range of $9.3M (San Antonio) to $15M (Reno).
**Source:** [JLL 2026 Global Data Center Outlook](https://www.jll.com/en-us/insights/market-outlook/data-center-outlook), [Cushman & Wakefield Development Cost Guide](https://www.cushmanwakefield.com/en/united-states/insights/data-center-development-cost-guide)

### 2. U.S. data center power demand "projected to more than double between 2024 and 2028"
**Status: ✅ ACCURATE**
Lawrence Berkeley National Lab (LBNL) 2024 report projects electricity consumption rising from 176 TWh (2023) to 325–580 TWh by 2028 — a doubling to tripling. IEA projects U.S. consumption to increase 130% by 2030.
**Source:** [DOE/LBNL Report](https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers), [American Public Power Association](https://www.publicpower.org/periodical/article/report-sees-data-center-load-growth-doubling-or-tripling-2028)

### 3. Utility queue times "3–5 years" in core markets
**Status: ✅ ACCURATE (conservative)**
National median interconnection wait time is ~53 months (4.4 years). In Virginia, delays can reach 7 years. Median duration has doubled from <2 years (2000–2007 projects) to >4 years (2018–2024 projects).
**Source:** [LBNL Queued Up Database](https://emp.lbl.gov/queues), [Camus Energy](https://www.camus.energy/blog/why-does-it-take-so-long-to-connect-a-data-center-to-the-grid)

### 4. NVIDIA H100 GPU dissipates 700 watts
**Status: ✅ ACCURATE (with nuance)**
The H100 SXM5 variant — the most common in large-scale AI data centers — has a TDP of 700W. The PCIe variant is 350W and the NVL is 400W. Our blog correctly references the 700W figure, which is the relevant spec for data center infrastructure discussions.
**Source:** [NVIDIA H100 Product Page](https://www.nvidia.com/en-us/data-center/h100/), [TRG Datacenters H100 Guide](https://www.trgdatacenters.com/resource/nvidia-h100-power-consumption/)

### 5. Inference accounts for "roughly two-thirds of all AI compute"
**Status: ✅ ACCURATE for 2026**
Deloitte estimates inference reaches two-thirds of AI compute in 2026. In 2025, it was approximately half. The blog post (#3) is set in a 2026 context, making "roughly two-thirds" accurate.
**Source:** [CES 2026 Computerworld](https://www.computerworld.com/article/4114579/ces-2026-ai-compute-sees-a-shift-from-training-to-inference.html), [byteiota AI Inference Costs](https://byteiota.com/ai-inference-costs-55-of-cloud-spending-in-2026/)

### 6. Northern Virginia moratoriums on data center development
**Status: ✅ ACCURATE**
Loudoun County ended by-right data center approvals in March 2025, requiring public hearings for all new projects. Prince William County shelved Amazon's data center proposal. Multiple VA jurisdictions imposing tighter regulations. In Q2 2025, opponents slowed/thwarted ~$100B in projects.
**Source:** [Data Center Frontier](https://www.datacenterfrontier.com/site-selection/article/55139905/northern-virginias-fairfax-county-tightens-data-center-rules), [Loudoun County Phase 2](https://www.loudoun.gov/6222/Phase-2-Data-Center-Standards-Locations)

### 7. PFAS concerns for immersion cooling fluids
**Status: ✅ ACCURATE**
EPA designated PFAS as hazardous substances. 3M ceased production of Novec 7500 (Jan 2025). Major hyperscalers (Microsoft, Meta) halted two-phase immersion cooling R&D due to PFAS concerns. EU pursuing broad PFAS restrictions. Industry shifting to hydrocarbon/bio-based PFAS-free alternatives.
**Source:** [DCD Two-Phase Cooling/PFAS](https://www.datacenterdynamics.com/en/news/two-phase-cooling-will-be-hit-by-epa-rules-and-3ms-exit-from-pfas-forever-chemicals/), [ACS Chemical & Engineering News](https://cen.acs.org/business/Data-centers-take-plunge/103/web/2025/08)

### 8. Modular deployment "16–20 weeks"
**Status: ✅ ACCURATE**
Multiple vendors confirm 12–20 week timelines for mid-size modular deployments. Schneider Electric reports ~16 weeks on-site. CenCore cites 120 days (~17 weeks). Blog correctly caveats that this assumes modules are in stock/production and site is ready.
**Source:** [ENCOR Modular Guide](https://encoradvisors.com/modular-data-center/), [CenCore](https://cencoregroup.com/modular-data-center/)

### 9. Commissioning costs "2–4% of total project cost"
**Status: ✅ ACCURATE**
Industry data shows commissioning/testing at 2–5% of infrastructure budget. General commissioning (Cx agent fees alone) runs 0.5–2%. The blog's 2–4% range for data center commissioning is within the documented range.
**Source:** [cxplanner.com](https://cxplanner.com/commissioning-101/what-does-commissioning-cost), [Bluerithm Cx Guide](https://bluerithm.com/guide-to-data-center-commissioning/)

### 10. Liquid cooling PUE improvement "0.05–0.15"
**Status: ✅ ACCURATE**
Air-cooled facilities typically operate at PUE 1.4–1.6. Liquid-cooled achieve 1.05–1.2. NVIDIA/Vertiv study found 15.5% improvement in energy usage effectiveness. Meta's Prineville facility went from PUE 1.28 (air) to 1.09 (liquid) — a 0.19 improvement. Blog's 0.05–0.15 range is conservative but well within documented bounds.
**Source:** [Vertiv PUE Study](https://www.vertiv.com/en-emea/about/news-and-insights/articles/blog-posts/quantifying-data-center-pue-when-introducing-liquid-cooling/), [Introl Analysis](https://introl.com/blog/liquid-vs-air-cooling-ai-data-centers)

### 11. Data center water consumption for evaporative cooling (Post #9: "10–15 million gallons per year" for a 3MW facility)
**Status: ✅ REASONABLE**
A model 3MW facility in Ashburn, VA using indirect evaporative cooling consumes ~6.7M gallons/year. With less efficient evaporative systems and hotter climates, higher consumption is plausible. Google facilities average ~200M gallons/year but at much larger scale. The 10–15M figure is at the high end but defensible for a facility using traditional cooling towers in a warm climate.
**Source:** [EESI Data Centers and Water](https://www.eesi.org/articles/view/data-centers-and-water-consumption), [Dgtl Infra Water Usage Guide](https://dgtlinfra.com/data-center-water-usage/)

### 12. On-site gas generation "$1,000–$2,000 per kW installed" (Post #2)
**Status: ✅ ACCURATE**
Simple-cycle combustion turbines: $728–$1,544/kW (2025 estimates). Combined-cycle: ~$2,000–$2,200/kW. Blog's range of $1,000–$2,000 encompasses the most likely configurations for data center on-site generation.
**Source:** [Lazard LCOE+ 2025](https://www.lazard.com/research-insights/), [Burns Engineering Analysis](https://www.burns-group.com/taking-the-reins-are-on-site-power-solutions-a-cost-effective-choice-for-todays-data-centers/)

---

## CLAIMS NEEDING CORRECTION

### 13. Air has "roughly 1/3,500th the heat capacity of water" (Post #5)
**Status: ⚠️ NEEDS CORRECTION**
- Per mass: water's specific heat is ~4.2x that of air (4.18 vs 1.00 J/g·°C)
- Per volume: water's volumetric heat capacity is ~3,200x that of air
- The blog says "1/3,500th" which is reasonably close to the volumetric figure (~3,200x) but overstates the difference. Should be corrected to "roughly 1/3,200th" or softened to "roughly 3,000 times" to be more accurate.
**Recommendation:** Change "1/3,500th" → "roughly 3,000 times" for accuracy.
**Source:** [Wikipedia Specific Heat Capacity](https://en.wikipedia.org/wiki/Specific_heat_capacity), [MTSDNC Heat Transfer](https://www.mtsdnc.com/post/water-vs-air-understanding-heat-transfer-and-its-role-in-hvac-systems-design)

### 14. Immersion cooling fluid "$20,000–$50,000 to fill a single tank" (Post #5)
**Status: ⚠️ NEEDS REFINEMENT**
This depends heavily on fluid type. Hydrocarbon/mineral oil fluids: $2–$25/liter. Fluorocarbon (two-phase) fluids: $200+/liter. A typical immersion tank holds ~1,000–1,500 liters. At hydrocarbon prices ($10–$25/L), a tank costs $10,000–$37,500. At fluorocarbon prices ($200+/L), a tank costs $200,000+. The blog's range of $20,000–$50,000 is accurate for synthetic hydrocarbon/mid-tier fluids but should clarify it depends on fluid type.
**Recommendation:** Add "depending on the fluid type" to the claim. The range is reasonable for single-phase synthetic hydrocarbon fluids, which are the most commonly deployed.
**Source:** [Engineered Fluids Store](https://shop.engineeredfluids.com/), [InnoChill Pricing](https://www.innochill.com/innochill-immersion-cooling-fluid-data-centers-ai-mining/)

### 15. Interconnection costs "$500,000 to $15 million" for sub-5MW (Post #2)
**Status: ⚠️ COULD USE SOURCING**
While the range appears reasonable based on industry discussion, specific sourcing for sub-5MW interconnection cost ranges is hard to pin to a single published source. The blog's framing is "ranging from $500,000 to $15 million depending on the infrastructure required" which is directionally correct based on general utility infrastructure cost data. Higher-end costs align with substation upgrade requirements.
**Recommendation:** This claim is plausible but consider softening to "can range from several hundred thousand to over $10 million" to avoid over-precision without a specific citation.
**Source:** General industry reporting, not a single definitive source for this exact range.

---

## OVERALL ASSESSMENT

The 10 blog posts demonstrate strong factual accuracy overall. The $11.3M/MW figure, power demand projections, queue times, GPU specs, inference market share, and regulatory landscape claims are all well-supported by current industry data. The three items flagged for correction are minor refinements — the core arguments and figures in all 10 posts are sound and defensible.
