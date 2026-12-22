## [2.1.3](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.1.2...v2.1.3) (2026-12-22)


### Bug Fixes

* **semver:** rank a three-part tag above the floating tag it equals ([5ffefaf](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/5ffefafc13de40cccbfa3e5a1d74e31469e8c568))
* **semver:** read a bare two-part version (2026.2) as patch 0 ([901bc07](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/901bc0789618b65765fdc02d4ca1bb0fe4aa9b51))
## [2.1.2](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.1.1...v2.1.2) (2026-11-27)


### Bug Fixes

* **github:** never take a non-GitHub API URL as the GitHub base URL ([97dfdc3](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/97dfdc3b081263f5409069877537bcaadfd05520))
## [2.1.1](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.1.0...v2.1.1) (2026-10-14)


### Bug Fixes

* **gitea:** match the exact tag in git/refs/tags responses ([ef5e9ce](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/ef5e9cefb2466e5f185f5dd0ac9bdcd30171304d))
# [2.1.0](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.10...v2.1.0) (2026-10-03)


### Bug Fixes

* **release-notes:** categorise revert commits under Maintenance ([503efb8](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/503efb81aff5df1df0deb5e69b0e211ca000e676))
* **release-notes:** categorise the changelog by conventional-commit type ([b33e902](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/b33e902ca917002f7f8d7ba07ccb30f1c4147d6c))
* **release-notes:** drop the dead PR_LIST placeholder ([2868733](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/286873389f715843b05023fa4952d87a96049e05))


### Features

* **tag-info:** add include-prereleases input for latest resolution ([0908a20](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/0908a20a6aecc7a4a55430fa61262bb72c9717c0))
## [2.0.10](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.9...v2.0.10) (2026-09-08)
## [2.0.9](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.8...v2.0.9) (2026-09-08)


### Features

* consume @liquidlogiclabs/git-platform-detector from npmjs ([9567719](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/9567719ecf44ef93af03edbb00a89a9c3dd3811b))
## [2.0.8](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.7...v2.0.8) (2026-09-04)


### Bug Fixes

* give the release job its own registry credentials ([7381bcd](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/7381bcd978206c5cbe47fb9873ca79061e3b376a))



## [2.0.7](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.6...v2.0.7) (2026-09-04)



## [2.0.6](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.5...v2.0.6) (2026-09-04)


### Bug Fixes

* encode every value interpolated into an API URL path ([1e66cd3](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/1e66cd313bbb27a5a7ba8388a2bc1ec445369905))



## [2.0.5](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.4...v2.0.5) (2026-09-04)


### Bug Fixes

* run git through an argument array instead of a shell ([553be8b](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/553be8bfb8be35d6bfe3ce893b3f2024673e37a8))



## [2.0.4](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.3...v2.0.4) (2026-09-03)


### Bug Fixes

* **lint:** quote eslint glob so all of src/ is linted ([d2b1ade](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/d2b1ade7eb7a3bbe5565faec3633232da6cc246f))
* **lint:** resolve unused-var errors surfaced by widened glob ([17d42a0](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/17d42a0347c0446b6cee3ef24c22370d465f4c51))



## [2.0.3](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.2...v2.0.3) (2026-07-05)



## [2.0.2](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.1...v2.0.2) (2026-04-21)


### Bug Fixes

* correct action runtime to node24 ([c120437](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/c12043748133727385c0662db01ab27c63bd7108))



## [2.0.1](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v2.0.0...v2.0.1) (2026-02-17)



# [2.0.0](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.3.0...v2.0.0) (2026-02-09)



# [1.3.0](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.7...v1.3.0) (2026-02-07)


### Bug Fixes

* align e2e input names ([02d0757](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/02d0757a97fc0746cb25d632cef0cb4fe6e5898b))
* align e2e output names ([ed4632a](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/ed4632aad6a5c3aa710edc373e1d9c6f91ca62c9))
* align tag info inputs and outputs ([a259ace](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/a259ace13a103c3aa9fa5112006ac07eb1f2c459))



## [1.2.7](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.6...v1.2.7) (2026-01-30)



## [1.2.6](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.5...v1.2.6) (2026-01-30)



## [1.2.5](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.4...v1.2.5) (2026-01-30)


### Bug Fixes

* **release:** verify only runtime bundle (index.js), allow .d.ts.map drift ([78c6add](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/78c6add122f18a5895622cbb8cb68bf6fb4173ad))



## [1.2.4](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.3...v1.2.4) (2026-01-27)



## [1.2.3](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.1...v1.2.3) (2026-01-27)



## [1.2.1](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.2.0...v1.2.1) (2026-01-18)


### Features

* Add git ls-remote fallback for all platform providers ([5c28ac4](https://github.com/LiquidLogicLabs/git-action-tag-info/commit/5c28ac4183181120d692bdab43875d424df0dfff))



# [1.2.0](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.1.1...v1.2.0) (2026-01-12)



## [1.1.1](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.1.0...v1.1.1) (2026-01-12)



# [1.1.0](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.9...v1.1.0) (2026-01-01)



## [1.0.9](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.8...v1.0.9) (2026-01-01)



## [1.0.8](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.7...v1.0.8) (2026-01-01)



## [1.0.7](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.6...v1.0.7) (2025-12-31)



## [1.0.6](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.5...v1.0.6) (2025-12-31)



## [1.0.5](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.4...v1.0.5) (2025-12-30)



## [1.0.4](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.3...v1.0.4) (2025-12-30)



## [1.0.3](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.2...v1.0.3) (2025-12-24)



## [1.0.2](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.1...v1.0.2) (2025-12-23)



## [1.0.1](https://github.com/LiquidLogicLabs/git-action-tag-info/compare/v1.0.0...v1.0.1) (2025-12-23)



# 1.0.0 (2025-12-23)



