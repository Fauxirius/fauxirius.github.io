# Upstream workshop source register

**Last verified:** 26 August 2026

No third-party source code is vendored in this repository. Source adapters pin public upstream revisions and create ignored disposable checkouts only when a participant explicitly runs the prepare command.

| Workshop | Upstream | Exact revision | License | Local use | Release boundary |
| --- | --- | --- | --- | --- | --- |
| Brownfield .NET modernization | [Azure-Samples/modernize-monolith-workshop](https://github.com/Azure-Samples/modernize-monolith-workshop) | `fa81d0841c9198027f510da672a132c81ee033b8` | MIT (`LICENSE.md`) | Assessment, characterization, one bounded eShopLite StoreCore seam, and decision evidence | Adapter verified; Windows/.NET/provider implementation matrix pending |
| Brownfield Java/Spring modernization | [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic) | `88e37c15cf6fc8490b01bc3e8e2c800cec1ac272` | Apache-2.0 (`license.txt`) | Characterize owner search and extract one accepted application boundary | Adapter verified; Java/upstream/provider implementation matrix pending |
| Application-agent extension | [google/agents-cli](https://github.com/google/agents-cli) | Runtime installed by participant; pin the tested release in each smoke record | Apache-2.0 | Optional ADK scaffold and model-backed behavior evaluation | Deterministic contract verified; tested Agents CLI/model/runtime versions pending |

## Review procedure

Before a public tag:

1. confirm each immutable commit remains reachable;
2. inspect the license file at that revision;
3. confirm expected module paths and build prerequisites;
4. update the source lock only through a reviewed change with a fresh smoke record;
5. retain upstream attribution in any distributed derivative;
6. never replace an exact revision with a moving branch in released learner instructions.
