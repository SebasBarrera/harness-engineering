window.BENCHMARK_DATA = {
  "lastUpdate": 1798466474746,
  "repoUrl": "https://github.com/SebasBarrera/harness-engineering",
  "entries": {
    "Governed Agent Harness microbenchmarks": [
      {
        "commit": {
          "author": {
            "name": "Sebastian Barrera",
            "username": "SebasBarrera",
            "email": "47837394+SebasBarrera@users.noreply.github.com"
          },
          "committer": {
            "name": "Sebastian Barrera",
            "username": "SebasBarrera",
            "email": "47837394+SebasBarrera@users.noreply.github.com"
          },
          "id": "d87784c5b5a2d9707d80ff94b70dca3e370e91d3",
          "message": "ci(benchmarks): install pytest for the scenario benchmark\n\nharness benchmark scenarios runs the generated Python fixture's tests with\npytest; the workflow installed only the api extra, so the first run on\ndevelop failed with 'No module named pytest'.",
          "timestamp": "2026-09-30T03:49:48Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/d87784c5b5a2d9707d80ff94b70dca3e370e91d3"
        },
        "date": 1790740239455,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011301,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074129,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.250163,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.967363,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.032017,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "c1b9792f971a2a4b73043f12de3b879284342163",
          "message": "Merge branch 'ci/benchmarks-test-dependency' into develop\n\n- ci(benchmarks): install pytest for the scenario benchmark\n\nVerification on the branch head d87784c5b5a2: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170314\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170325\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170383\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170421\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170482\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666170537\nFiles of the v0.8.0 cut in the tree: matched: 135/232  mismatched: 73  missing: 24",
          "timestamp": "2026-09-29T22:51:59-05:00",
          "tree_id": "b6927e2774121e339c459a088026f81b8c5404c2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/c1b9792f971a2a4b73043f12de3b879284342163"
        },
        "date": 1790740355385,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001914,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011281,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.075652,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.239409,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.015697,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.026198,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.423,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "18c93ae57b3024d354df167ee1c35b476ff7f9b8",
          "message": "Merge branch 'release/0.8.1' into main\n\nRelease 0.8.1: repository infrastructure, documentation and quality release on\ntop of the v0.8.0 thesis cut, with no change to the behavior evaluated in the\nthesis. See CHANGELOG.md.\n\nCloses the milestone \"v0.8.1 - repository infrastructure and quality\".\n\nVerification on the branch head ba4fe33e639e: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328774\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328783\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328795\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328798\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328841\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36666328854\nFiles of the v0.8.0 cut in the tree: matched: 133/232  mismatched: 75  missing: 24",
          "timestamp": "2026-09-29T22:54:29-05:00",
          "tree_id": "e0e169aaac6c6722f73fd61d9fd2628159657be0",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/18c93ae57b3024d354df167ee1c35b476ff7f9b8"
        },
        "date": 1790740513514,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001903,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011321,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073808,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.264392,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.857204,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.927495,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.597,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "5e0b1f7fccae7dbd19578217774dc569fa585148",
          "message": "Merge branch 'main' into develop\n\nBack-merge of the v0.8.1 release into develop (tag v0.8.1).",
          "timestamp": "2026-09-29T23:00:28-05:00",
          "tree_id": "e0e169aaac6c6722f73fd61d9fd2628159657be0",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/5e0b1f7fccae7dbd19578217774dc569fa585148"
        },
        "date": 1790740871097,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001212,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011271,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.07435,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.254613,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.94303,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.025661,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.846,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "1e1de64fba74fa0e87365d1950accccf7d1aa32a",
          "message": "Merge branch 'ci/scorecard-default-branch' into develop\n\n- ci(scorecard): run on the default branch\n- docs(monitoring): Scorecard runs on develop\n\nVerification on the branch head 46070cc14413: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027468\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027482\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027488\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027510\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027546\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667027634\nFiles of the v0.8.0 cut in the tree: matched: 133/232  mismatched: 75  missing: 24",
          "timestamp": "2026-09-29T23:03:23-05:00",
          "tree_id": "4d0a928a74df85a7d76633e2c8bf9de6336886de",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1e1de64fba74fa0e87365d1950accccf7d1aa32a"
        },
        "date": 1790741045535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000921,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001382,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008693,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045028,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.188999,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.514032,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.562244,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.794,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "71f8617884d92e84f03083e32a168cfe4b082dad",
          "message": "Merge branch 'docs/full-license-text' into develop\n\n- docs: ship the full Apache-2.0 license text\n\nVerification on the branch head 9d3eb370d651: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439315\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439356\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439425\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439447\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439462\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36667439523\nFiles of the v0.8.0 cut in the tree: matched: 132/232  mismatched: 76  missing: 24",
          "timestamp": "2026-09-29T23:09:03-05:00",
          "tree_id": "048c1724fed11c23ce87675a940340f477a74b44",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/71f8617884d92e84f03083e32a168cfe4b082dad"
        },
        "date": 1790741381570,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001126,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010656,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.057918,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.174968,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.658811,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.629506,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.376,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82ae5f8d3a8c1fa52cd9540a9ca4a6506f2015c2",
          "message": "Merge pull request #28 from SebasBarrera/dependabot/pip/develop/mypy-gte-1.11-and-lt-3\n\nbuild(deps-dev): update mypy requirement from <2,>=1.11 to >=1.11,<3",
          "timestamp": "2026-09-30T08:48:34-05:00",
          "tree_id": "f813d61d657d19ebd0c923653a5893ee9c6c0355",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/82ae5f8d3a8c1fa52cd9540a9ca4a6506f2015c2"
        },
        "date": 1790776142580,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000696,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001136,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.006976,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.030597,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.21812,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.191397,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.185875,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": -0.077,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "5c0a0bbcd7c27e0654f3ceeea911c8fd8e5e6fb3",
          "message": "Merge branch 'docs/sonarcloud-badges' into develop\n\n- docs(readme): add SonarQube Cloud badges\n\nVerification on the branch head 3e89163183e0: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549307\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549315\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549377\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549386\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549416\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730549453\nFiles of the v0.8.0 cut in the tree: matched: 132/232  mismatched: 76  missing: 24",
          "timestamp": "2026-09-30T09:39:27-05:00",
          "tree_id": "a04a884545f69c3ae88188ce96c7a66c5dc638e6",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/5c0a0bbcd7c27e0654f3ceeea911c8fd8e5e6fb3"
        },
        "date": 1790779238699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011201,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074579,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.257827,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.218502,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.273796,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.795,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "9318e80eb22663a6c9d9e99ada00264633d5650c",
          "message": "Merge branch 'fix/validator-missing-module-blocked' into develop\n\n- fix(validators): block a mandatory validator whose Python module is missing\n\nCloses #1\n\nVerification on the branch head c904abeec3c4: 21 CI job(s) succeeded, no blocking job failed.\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730778750\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730778803\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730778852\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730778960\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730779121\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36730779373\nFiles of the v0.8.0 cut in the tree: matched: 132/232  mismatched: 76  missing: 24",
          "timestamp": "2026-09-30T09:41:47-05:00",
          "tree_id": "dcf4e3ab34e3f83bc307ba4afd56b55552f4f20a",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/9318e80eb22663a6c9d9e99ada00264633d5650c"
        },
        "date": 1790779354943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011802,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.075341,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.259735,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.18609,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.310607,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 1.097,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "531e891312c53b04d949aad46f8e77baf7110b4b",
          "message": "Merge branch 'fix/gate-latest-attempt' into develop\n\n- fix(gates): consolidate only the latest attempt of each validator\n- test: update the demonstration flows to the latest-attempt gate\n\nCloses #2\n\nVerification on the branch head 74054b3a0cea: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069545\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069551\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069761\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069805\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069934\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36731069959\nFiles of the v0.8.0 cut in the tree: matched: 132/232  mismatched: 76  missing: 24",
          "timestamp": "2026-09-30T09:49:18-05:00",
          "tree_id": "0b0f483628ae7b75ddf9059ee83769014bae3739",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/531e891312c53b04d949aad46f8e77baf7110b4b"
        },
        "date": 1790779800393,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011301,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073588,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.274985,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.883767,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.99021,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 0.976,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "1d57ff516d0f32cfba770b6e602c26c411df32e0",
          "message": "Merge branch 'fix/process-output-streaming-bound' into develop\n\n- fix(runtime): bound process output while reading it\n\nCloses #9\n\nVerification on the branch head a43f20d50de5: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009162\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009202\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009232\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009243\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009342\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732009366\nFiles of the v0.8.0 cut in the tree: matched: 132/232  mismatched: 76  missing: 24",
          "timestamp": "2026-09-30T09:51:50-05:00",
          "tree_id": "fdba7dd86350e4492a320399007a5b5af2a2f834",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1d57ff516d0f32cfba770b6e602c26c411df32e0"
        },
        "date": 1790779939152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000912,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001392,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008653,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045403,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.190601,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.807769,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.198906,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.086,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "bf80ff0149aa65a3c5cbac1996b885b2aa1e925f",
          "message": "Merge branch 'fix/contained-path-symlinked-ancestor' into develop\n\n- fix(capabilities): accept workspace paths reached through a symlinked ancestor\n\nCloses #19\n\nVerification on the branch head 69e0437e1b2c: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327633\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327636\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327654\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327807\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327825\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732327832\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T09:54:48-05:00",
          "tree_id": "8a95dcf0943fb892b406d9bacc4a92462b6ce354",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/bf80ff0149aa65a3c5cbac1996b885b2aa1e925f"
        },
        "date": 1790780123639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001125,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001929,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01067,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.057632,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.15737,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.38389,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.840252,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.382,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "b18ae666234aed93ea5a9360eb75f8da6181610d",
          "message": "Merge branch 'fix/task-loader-required-fields' into develop\n\n- fix(application): reject task files with missing fields or unknown keys\n\nCloses #29\n\nVerification on the branch head 5947bb2d2f5c: 21 CI job(s) succeeded, no blocking job failed.\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717655\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717668\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717689\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717847\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717879\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36732717939\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T09:57:05-05:00",
          "tree_id": "cbaa97188aeaab5529d3aa4929dfcf8ae7c6651e",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/b18ae666234aed93ea5a9360eb75f8da6181610d"
        },
        "date": 1790780264869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011261,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074194,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.261352,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.009258,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.640932,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.764,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "50621d7f54f5e364f1937857050114c23f99a93b",
          "message": "Merge branch 'fix/gate-decide-camelcase-output' into develop\n\n- fix(cli): print camelCase keys from gate decide\n\nCloses #30\n\nVerification on the branch head db5e6defe797: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011481\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011533\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011611\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011768\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011786\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733011835\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T09:59:57-05:00",
          "tree_id": "794a11df0adfd644625a97d561f0b617f7f5ec98",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/50621d7f54f5e364f1937857050114c23f99a93b"
        },
        "date": 1790780433603,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011231,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073958,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.248781,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.250363,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.995344,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.445,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "7371884b4b8d7b286e1f156a380d82d36cfce5f3",
          "message": "Merge branch 'fix/windows-artifact-store' into develop\n\n- fix(evidence): write artifacts on platforms without os.fchmod\n- fix(runtime): resolve .cmd executables such as npm on Windows\n\nVerification on the branch head b6e3106be8fa: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490390\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490460\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490589\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490641\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490673\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729490747\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T10:00:43-05:00",
          "tree_id": "af97ab3d20fbbd2ce8d202bb6f62ed41aedf4cb5",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/7371884b4b8d7b286e1f156a380d82d36cfce5f3"
        },
        "date": 1790780480766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011291,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074609,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.25087,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.957076,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.537014,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.94,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "efaa5d001c6c2ecd9b01613a24631b450ab22705",
          "message": "Merge branch 'ci/windows-supported' into develop\n\n- ci(windows): run the documented flows and drop the informational label\n\nCloses #31\n\nVerification on the branch head a024f7f5c234: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987424\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987439\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987444\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987465\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987470\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36729987695\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T10:01:17-05:00",
          "tree_id": "ccc19f405393a330eff2d8503a8b2a55f6b40622",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/efaa5d001c6c2ecd9b01613a24631b450ab22705"
        },
        "date": 1790780570042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011271,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074219,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.271502,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.963607,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.606609,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.713,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "159353dd5318f5ebb41c131638ef1979063da748",
          "message": "Merge branch 'docs/v0.9.0-behavior' into develop\n\n- docs(brownfield): the itsdangerous case closes with a plain APPROVE\n- docs: describe the 0.9.0 behavior and its difference with the thesis cut\n\nVerification on the branch head 6600713efa3f: 21 CI job(s) succeeded, no blocking job failed.\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550327\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550417\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550522\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550542\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550750\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36733550770\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T10:03:36-05:00",
          "tree_id": "bd5014b213523a29f7b979187f3a50ce0ce1f131",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/159353dd5318f5ebb41c131638ef1979063da748"
        },
        "date": 1790780710595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000697,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001141,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.006994,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.030693,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.212816,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.325581,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.642133,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.394,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "97225ce2ad1d65e306814e165179b710779a7bed",
          "message": "Merge branch 'release/0.9.0' into main\n\n- chore(release): prepare 0.9.0\n\nBehavioral fixes #1, #2, #9, #19, #29, #30 and #31 (see CHANGELOG.md). v0.8.0 keeps the evaluated behavior.\n\nVerification on the branch head e1ae4b60ec45: 22 CI job(s) succeeded, no blocking job failed.\n  windows: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251442\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251465\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251469\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251480\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251559\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251625\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36734251663\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T10:14:59-05:00",
          "tree_id": "0136a3305cef8696f7bbc75bac9a89c9c32bea48",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/97225ce2ad1d65e306814e165179b710779a7bed"
        },
        "date": 1790781337977,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01135,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073487,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.27274,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.048117,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.983732,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.856,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "9170caca6fcfafd547a9362d141d49d056c7d10b",
          "message": "Merge branch 'main' into develop\n\nBack-merge of the v0.9.0 release (chore(release): prepare 0.9.0).",
          "timestamp": "2026-09-30T10:15:45-05:00",
          "tree_id": "0136a3305cef8696f7bbc75bac9a89c9c32bea48",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/9170caca6fcfafd547a9362d141d49d056c7d10b"
        },
        "date": 1790781428169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001233,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011361,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073939,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.256575,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.903478,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.363513,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.499,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "1cb019f12b71528325cb1ad1382e151d0428b6db",
          "message": "Merge branch 'test/controlled-evaluation' into develop\n\n- chore(security): allow the fictitious password of an evaluation test\n- test(evaluation): add the evaluation scenarios, tasks and hidden tests\n- test(evaluation): add the agent adapter, orchestrator and measurement\n- test(evaluation): add fault-injection probes and the post-hoc review\n- test(evaluation): add the report and the results of the v0.9.0 evaluation\n- docs(evaluation): summarize the controlled evaluation of v0.9.0\n\nVerification on the branch head 5645b58639c9: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513313\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513343\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513384\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513573\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513780\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36752513808\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T12:37:40-05:00",
          "tree_id": "4b409bc7279b94d8c90dc8ce9a310cf595708cfe",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1cb019f12b71528325cb1ad1382e151d0428b6db"
        },
        "date": 1790789904816,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001191,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001783,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011126,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.058176,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.210004,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.254524,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.660452,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.296,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "e05e1bc730c92ca4b732bf11c66789fc4fd7a3e3",
          "message": "Merge branch 'test/codex-evaluation' into develop\n\nExtend the controlled evaluation of v0.9.0 with three blocks and their\npublished data under evaluation/.\n\n- Codex CLI backend (codex_provider.py, --agent codex): 35 valid runs\n  with gpt-6.1-sol and gpt-6-luna; the 18 governed runs were approved at\n  the first gate with the eight traceability relations.\n- Prompt levels with Claude Code: a minimal task (one acceptance\n  criterion) with and without the harness, and a one-line casual prompt\n  without it; the harness rejects the casual prompt at task creation.\n  81 runs, summarized in results/summary-prompts.json.\n- Longitudinal experiment: the same library built in five increments\n  with one-line prompts or with structured tasks through the harness,\n  with an oracle that reports defects after each increment. 18 sessions,\n  17 valid, summarized in results/summary-longitudinal.json.\n\nNo change under src/ or tests/: the harness behavior is untouched.\n\nVerification on the branch head e08081a9c605: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555517\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555521\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555535\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555556\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555581\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36809555629\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-09-30T22:15:40-05:00",
          "tree_id": "5985dbb146433ddc10c7ae7274ec09a1316514c1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/e05e1bc730c92ca4b732bf11c66789fc4fd7a3e3"
        },
        "date": 1790824594245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000931,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001412,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008753,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044871,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.191553,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.460413,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.832141,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.869,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "276e80838ec4eda94b7cb6d1e915cd736faa28e0",
          "message": "Merge branch 'test/bytecode-cache-race' into develop\n\n- test: stop the repaired-baseline test from reusing stale bytecode\n\nVerification on the branch head 895b8921489e: 21 CI job(s) succeeded, no blocking job failed.\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228217\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228226\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228236\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228252\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228297\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819228341\nFiles of the v0.8.0 cut in the tree: matched: 131/232  mismatched: 77  missing: 24",
          "timestamp": "2026-10-01T00:21:13-05:00",
          "tree_id": "e420aedd300bdcf97cf3c5df716d76e82a439b24",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/276e80838ec4eda94b7cb6d1e915cd736faa28e0"
        },
        "date": 1790832134524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001933,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011331,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073924,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.257327,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.844013,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.314739,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.317,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "2a1316161bdd02365b5c6f85b3f575ff69813a10",
          "message": "Merge branch 'feat/memory-operations' into develop\n\n- feat(memory): record why a record did not enter a context\n- feat(cli): add memory add, list, approve and invalidate\n- feat(agents): pass the selected memory to the agent provider\n\nCloses #6\n\nVerification on the branch head 18b7aeae4705: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368658\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368674\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368691\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368704\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368706\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819368707\nFiles of the v0.8.0 cut in the tree: matched: 129/232  mismatched: 79  missing: 24",
          "timestamp": "2026-10-01T00:23:36-05:00",
          "tree_id": "2f6fe7b241835c72f6b012593e2c622a6f90090b",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/2a1316161bdd02365b5c6f85b3f575ff69813a10"
        },
        "date": 1790832247952,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000912,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001382,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008693,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045063,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.197283,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.518304,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.825157,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.352,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "a04d662e0dadb5e91dce60ae21ceb5ba621cd824",
          "message": "Merge branch 'feat/retrospective-decisions' into develop\n\n- feat(retrospective): record the decision on a recommendation\n\nVerification on the branch head 970fa8e1969e: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555544\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555557\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555559\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555574\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555579\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819555624\nFiles of the v0.8.0 cut in the tree: matched: 128/232  mismatched: 80  missing: 24",
          "timestamp": "2026-10-01T00:26:21-05:00",
          "tree_id": "dac25f0bd0d079e9fa300b152c604e49bd74a596",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a04d662e0dadb5e91dce60ae21ceb5ba621cd824"
        },
        "date": 1790832415057,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001213,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011211,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073933,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.245334,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.864673,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.288203,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.965,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "143840f19c635c43c6f39d4651b6e6afc98caa7b",
          "message": "Merge branch 'feat/provider-usage' into develop\n\n- feat(agents): record the usage a command provider reports\n\nVerification on the branch head 4d371bd78e17: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774936\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774937\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774942\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774945\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774951\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36819774972\nFiles of the v0.8.0 cut in the tree: matched: 128/232  mismatched: 80  missing: 24",
          "timestamp": "2026-10-01T00:29:26-05:00",
          "tree_id": "8a4260ae5b3c18f3e54a03083200b4070b323dc6",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/143840f19c635c43c6f39d4651b6e6afc98caa7b"
        },
        "date": 1790832599476,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001213,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011211,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074119,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.255583,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.961801,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.707356,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.214,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "c15dd48192f4a33b5cb65fa499807059c3ceb51c",
          "message": "Merge branch 'feat/memory-manifest-command' into develop\n\n- feat(cli): show the context manifest recorded for a run\n\nVerification on the branch head 1756c95bae3f: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012833\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012836\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012838\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012895\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012961\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820012989\nFiles of the v0.8.0 cut in the tree: matched: 128/232  mismatched: 80  missing: 24",
          "timestamp": "2026-10-01T00:32:14-05:00",
          "tree_id": "e6ce84775f31df3ef243af172dc4e28d9d5380da",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/c15dd48192f4a33b5cb65fa499807059c3ceb51c"
        },
        "date": 1790832766774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011341,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.0746,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.233913,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.87424,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.242646,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.463,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "4a30aa5c4775e7b81ad5fca0510d098ec7d01729",
          "message": "Merge branch 'docs/memory-and-retrospective' into develop\n\n- test(demo): add the memory, recommendation and usage flow\n- docs: describe memory, recommendation decisions and reported usage\n\nVerification on the branch head 01d1c7f1c336: 20 CI job(s) succeeded, no blocking job failed.\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820248050\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820248082\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820248085\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820248103\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36820248114\nFiles of the v0.8.0 cut in the tree: matched: 128/232  mismatched: 80  missing: 24",
          "timestamp": "2026-10-01T00:34:58-05:00",
          "tree_id": "1417f138d79522ee315cf848a42ebaedd90f8042",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/4a30aa5c4775e7b81ad5fca0510d098ec7d01729"
        },
        "date": 1790832944595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011361,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074026,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.257606,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.992365,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.361837,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.587,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "012756dce786b8563463095ee4be827d55ea17a0",
          "message": "Merge branch 'test/evaluation-phase-data' into develop\n\n- test(evaluation): publish phase durations and retrospective recommendations\n- docs(evaluation): describe every evaluation block and its result files\n\nVerification on the branch head cde0a86a0a39: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720936\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720938\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720960\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720966\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720969\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36822720986\nFiles of the v0.8.0 cut in the tree: matched: 127/232  mismatched: 81  missing: 24",
          "timestamp": "2026-10-01T01:05:04-05:00",
          "tree_id": "8163509693376cea466e023008c664db5134ff79",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/012756dce786b8563463095ee4be827d55ea17a0"
        },
        "date": 1790834759766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001202,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001772,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011157,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.057778,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.207928,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.712157,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 13.492824,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.415,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "cc9062294e36d00534b86b0b8906bf7023f4c9e7",
          "message": "Merge branch 'fix/manifest-contract-names' into develop\n\n- fix(memory): use the public contract field names in the context manifest\n\nVerification on the branch head 7477a05adf88: 21 CI job(s) succeeded, no blocking job failed.\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161216\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161256\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161302\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161309\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161328\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36823161333\nFiles of the v0.8.0 cut in the tree: matched: 127/232  mismatched: 81  missing: 24",
          "timestamp": "2026-10-01T01:10:35-05:00",
          "tree_id": "25b71a24bb9c949762b1114e4334562cdc14098e",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/cc9062294e36d00534b86b0b8906bf7023f4c9e7"
        },
        "date": 1790835069616,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001924,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011422,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074555,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.251001,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.957545,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.457719,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.418,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "dd775d8067afd321b659add0163fecc3824d17d7",
          "message": "Merge branch 'test/locked-retrospective-policy' into develop\n\n- test(configuration): cover the locked retrospective policy\n\nVerification on the branch head 1ea0c6bd8c7c: 21 CI job(s) succeeded, no blocking job failed.\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824571907\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824571908\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824571909\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824571915\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824572050\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36824572082\nFiles of the v0.8.0 cut in the tree: matched: 126/232  mismatched: 82  missing: 24",
          "timestamp": "2026-10-01T01:26:30-05:00",
          "tree_id": "46d5a8968d121da2021a3be9da610fbb240f24e1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/dd775d8067afd321b659add0163fecc3824d17d7"
        },
        "date": 1790836059673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011332,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073954,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.246328,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.111631,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.73369,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.073,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "785ff7aaf46aa69e9fc4ec50129ba87a734831d5",
          "message": "Merge branch 'fix/benchmark-git-isolation' into develop\n\n- fix(benchmark): isolate the scenario fixture from the user's Git configuration\n- style(benchmark): drop the extra blank line after the import block\n\nVerification on the branch head 0b08c9486ef0: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711092\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711138\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711171\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711181\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711206\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36829711234\nFiles of the v0.8.0 cut in the tree: matched: 125/232  mismatched: 83  missing: 24",
          "timestamp": "2026-10-01T06:08:17-05:00",
          "tree_id": "62c8af1bacd78c3574823abd69c94ec2fdf288e1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/785ff7aaf46aa69e9fc4ec50129ba87a734831d5"
        },
        "date": 1790852941506,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000921,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001382,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008743,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044957,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.19794,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.610288,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.993924,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.841,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "53cfa9e45e3b266cd352f672bc41432019f34f1b",
          "message": "Merge branch 'fix/evaluation-test-file-count' into develop\n\n- fix(evaluation): count test modules by name when reporting deliveries without tests\n\nVerification on the branch head a8af6c2fcd57: 21 CI job(s) succeeded, no blocking job failed.\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167183\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167218\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167272\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167296\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167307\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36889167437\nFiles of the v0.8.0 cut in the tree: matched: 125/232  mismatched: 83  missing: 24",
          "timestamp": "2026-10-01T11:07:13-05:00",
          "tree_id": "76a57e2d34cf2fef0d7723c8a17fd4e7f0f1f831",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/53cfa9e45e3b266cd352f672bc41432019f34f1b"
        },
        "date": 1790870883240,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001272,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001974,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.012253,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.077827,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.260062,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.952407,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 13.152655,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 10.634,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "a85fcd730f7c5db0344d68d034a8a2cb373a7a79",
          "message": "Merge branch 'release/1.0.0' into main\n\n- chore(release): prepare 1.0.0\n\nGoverned memory operations (#6), decisions on retrospective recommendations and reported usage; evaluation data and benchmark fixture fixes (see CHANGELOG.md). The run path evaluated on v0.9.0 is unchanged.\n\nVerification on the branch head feaf6e1a7561: 22 CI job(s) succeeded, no blocking job failed.\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696359\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696396\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696416\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696430\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696480\n  windows: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696504\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/36891696592\nFiles of the v0.8.0 cut in the tree: matched: 125/232  mismatched: 83  missing: 24",
          "timestamp": "2026-10-01T11:29:45-05:00",
          "tree_id": "f7089a071e2ae2804508ef13d60f45c745989e90",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a85fcd730f7c5db0344d68d034a8a2cb373a7a79"
        },
        "date": 1790872227231,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001914,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011402,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074215,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.253961,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.986265,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.512776,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.464,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "47837394+SebasBarrera@users.noreply.github.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "bba02d3e937c64a7c4ba59ebca8f0c7c7af2243d",
          "message": "Merge branch 'main' into develop\n\nBring the 1.0.0 release (tag v1.0.0) back into develop.",
          "timestamp": "2026-10-01T11:30:17-05:00",
          "tree_id": "f7089a071e2ae2804508ef13d60f45c745989e90",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/bba02d3e937c64a7c4ba59ebca8f0c7c7af2243d"
        },
        "date": 1790872346016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001923,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011311,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073538,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.249221,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.127301,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.070272,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.474,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "ad6d9ce8ab14edb7529ddb4e822f222d18fcb12a",
          "message": "Merge branch 'feat/intent-clarification' into develop\n\nINTENT now checks that acceptance criteria can be observed, not only that the\nintent is structurally complete. A deterministic assessment (no language model)\nasks concrete questions for criteria without an observable result (C1),\nqualities without a measure (C2), duplicates (C3) and a short intent whose single\ncriterion has nothing concrete to check (T1). The new intake.criteriaPolicy\nsetting blocks INTENT until a human answers (enforce, written by harness init),\nrecords the questions only (warn, the default for an existing project.yaml) or\nkeeps the 1.0.0 behavior (off). harness task questions shows them and harness\ntask clarify stores the answers as a new task revision with a clarification\nrecord linking questions, answers and both digests; run continue assesses INTENT\nagain. The agent never answers. Over the evaluation tasks only the three -poor\ntasks get questions.\n\nCloses #32\n\nVerification on the branch head 3f1fdfd2abb2: 21 CI job(s) succeeded, no blocking job failed.\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818707\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818719\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818725\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818742\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818784\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37131818797\nFiles of the v0.8.0 cut in the tree: matched: 121/232  mismatched: 87  missing: 24",
          "timestamp": "2026-10-03T10:05:31-05:00",
          "tree_id": "3080fdc5abaa6aaac126a29a241903a0581912f1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/ad6d9ce8ab14edb7529ddb4e822f222d18fcb12a"
        },
        "date": 1791039963533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011452,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073974,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.257293,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.870769,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.28613,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.889,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "abdf7bc29b96744943ffda56c86333f892fd8277",
          "message": "Merge branch 'feat/intent-elicit-criteria' into develop\n\nUnder intake.criteriaPolicy enforce, a task without acceptance criteria is no\nlonger refused at creation: it is created as pending and INTENT blocks it with\nrule C0, which asks for the observable results and how they are checked, the\ninputs and outputs, the limits, the expected errors, the behaviours in scope,\nwhat is out of scope and the non-functional constraints. harness task clarify\nturns the answers into criteria, requirements and constraints; a revision that\nstill has no criteria stays blocked. Under warn and off, and for any path that\ndoes not know the policy, the 1.0.0 refusal is unchanged, and a task without\nthe pending marker keeps its digest.\n\nCloses #33\n\nVerification on the branch head c13fc3da6384: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478816\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478824\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478834\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478836\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478842\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37245478864\nFiles of the v0.8.0 cut in the tree: matched: 119/232  mismatched: 89  missing: 24",
          "timestamp": "2026-10-04T18:57:11-05:00",
          "tree_id": "b6a561455512f2044db22f177b97275b3fd3074e",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/abdf7bc29b96744943ffda56c86333f892fd8277"
        },
        "date": 1791158277462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001863,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011587,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.060185,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.242142,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.83769,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 13.241321,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 2.653,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "50c60c55d392984b8f2a0ab1e1b9997b850d798b",
          "message": "Merge branch 'security/agent-sandbox' into develop\n\nCommand providers now run under an OS write sandbox when runtime.agentSandbox is\nenforce (written by harness init): macOS sandbox-exec or Linux bwrap allow writes\nonly to the workspace, the temporary directory and declared paths, and a host\nwithout a sandbox blocks IMPLEMENTATION instead of running unconfined. The\nprofile is recorded as evidence and a denied write becomes a finding. Verified\nwith Claude Code on macOS. A project.yaml without the keys keeps 1.0.0 behavior.\n\nCloses #34\n\nVerification on the branch head 2caee982bbf3: every blocking CI job succeeded.\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258919016\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258918963\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258918929\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258918888\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258919014\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37258918933\nThe merge with the C0 change already in develop conflicted only in CHANGELOG.md and\ndocs/reference/configuration.md (both sections kept). On the merge result: pytest exit 0,\nruff and format clean, mypy clean, schemas and generated references unchanged, demo flows\n89 steps with 0 unexpected exit codes.",
          "timestamp": "2026-10-04T22:31:06-05:00",
          "tree_id": "417d45022bca3d841af32014888f058b30223790",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/50c60c55d392984b8f2a0ab1e1b9997b850d798b"
        },
        "date": 1791171116029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000681,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.000991,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.006039,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032388,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.154497,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.634332,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.80519,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.084,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "1573f17da1356beb08240e006c28b1ba8419eef2",
          "message": "Merge branch 'feat/requirement-traceability' into develop\n\nVERIFICATION now relates requirements to tests when\nverification.requirementTraceability is enforce (written by harness init): every\nrequirement with an explicit identifier (A1., [B12], or a given requirementId)\nmust be named by some test (function, class or file name, docstring, string or\nbody), otherwise it gets a traceability.requirement-untested finding, HIGH under\nenforce so the gate fails, LOW under warn. The requirement-to-tests map is\nrecorded as evidence (requirement-traceability.schema.json). A project.yaml\nwithout the key keeps the 1.0.0 behavior and its configuration digest.\n\nCloses #35\n\nVerification on the branch head 3cb7408ac7f9: 21 CI job(s) succeeded, no blocking job failed.\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272561\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272578\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272581\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272589\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272629\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37260272631\nFiles of the v0.8.0 cut in the tree: matched: 115/232  mismatched: 93  missing: 24",
          "timestamp": "2026-10-04T22:42:42-05:00",
          "tree_id": "a18a1bf4a6c500cb665283100eba56f99b4499af",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1573f17da1356beb08240e006c28b1ba8419eef2"
        },
        "date": 1791171793248,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000902,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001392,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008853,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045058,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.182199,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.50625,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.818924,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.181,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "b52f0fae8d4144a5ea70662e7705f76cdf3e7eef",
          "message": "Merge branch 'feat/verification-corrections' into develop\n\nThe harness now closes the loop with the agent. After REQUEST_CHANGES or a\nfailed verification, the command-provider request carries a feedback block\n(status and reason codes, findings, bounded output of the failing validators,\nthe human rationale; provider-feedback.schema.json). With\nruntime.verificationCorrections (init writes 2) a failed blocking validator\nreturns the run to IMPLEMENTATION with that feedback before stopping; a run\nnever passes VERIFICATION with a failing blocking validator. An agent that\nreports success while verification fails gets an agent.unsupported-claim\nfinding, and transient provider failures (network, sleep, overload, rate or\nusage limits) are retried (init writes 3, 60 s apart), recorded apart from\ncorrections. Corrections and retries run in the same agent sandbox. A\nproject.yaml without the keys keeps the 1.0.0 behavior and its digest.\n\nCloses #36\n\nVerification on the branch head 6a004b8316af: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419017\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419025\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419049\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419052\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419132\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37261419137\nFiles of the v0.8.0 cut in the tree: matched: 113/232  mismatched: 95  missing: 24",
          "timestamp": "2026-10-04T23:00:00-05:00",
          "tree_id": "ce2a0045bfb93222c640ffe5497ecf2050bdd866",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/b52f0fae8d4144a5ea70662e7705f76cdf3e7eef"
        },
        "date": 1791172845964,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001213,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011582,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.07453,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.253756,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.010589,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.597414,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.679,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "4245433b0c926e386b246563513662e21a4ce438",
          "message": "Merge branch 'feat/wave3-review-experience' into develop\n\nWave 3 makes the human side of governance usable: a decision brief and\nharness review built only from the record (what was asked, what changed, risks\nwith lines, what was verified on which digest and what was not), interactive\ngate decide with digest confirmation, REQUEST_CHANGES in the dashboard,\n--run latest and artifact show; exceptions with expiry, scope, alternative\nevidence and follow-up that block again when they expire; readable CLI output,\n--version, init helpers and an extended doctor; a pending-decisions inbox and\nwebhooks; validator output parsers with located findings and SARIF\nfingerprints; and a retrospective by cause with rule health and outcome records.\nBehaviour changes sit behind keys harness init writes; a project.yaml without\nthem keeps the 1.0.0 behaviour and digest.\n\nCloses #53\n\nVerification on the branch head f8344f06d82d: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852939\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852941\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852956\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852958\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304853026\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304853032\nFiles of the v0.8.0 cut in the tree: matched: 110/232  mismatched: 98  missing: 24",
          "timestamp": "2026-10-05T06:50:25-05:00",
          "tree_id": "39a52e857d941294516d16298fdd259437594bd2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/4245433b0c926e386b246563513662e21a4ce438"
        },
        "date": 1791201055320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000715,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001169,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00714,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.031838,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.222766,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.315893,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.793418,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.527,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Sebastian Barrera",
            "username": "SebasBarrera",
            "email": "js.barrerap@gmail.com"
          },
          "committer": {
            "name": "Sebastian Barrera",
            "username": "SebasBarrera",
            "email": "js.barrerap@gmail.com"
          },
          "id": "4245433b0c926e386b246563513662e21a4ce438",
          "message": "Merge branch 'feat/wave3-review-experience' into develop\n\nWave 3 makes the human side of governance usable: a decision brief and\nharness review built only from the record (what was asked, what changed, risks\nwith lines, what was verified on which digest and what was not), interactive\ngate decide with digest confirmation, REQUEST_CHANGES in the dashboard,\n--run latest and artifact show; exceptions with expiry, scope, alternative\nevidence and follow-up that block again when they expire; readable CLI output,\n--version, init helpers and an extended doctor; a pending-decisions inbox and\nwebhooks; validator output parsers with located findings and SARIF\nfingerprints; and a retrospective by cause with rule health and outcome records.\nBehaviour changes sit behind keys harness init writes; a project.yaml without\nthem keeps the 1.0.0 behaviour and digest.\n\nCloses #53\n\nVerification on the branch head f8344f06d82d: 21 CI job(s) succeeded, no blocking job failed.\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852939\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852941\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852956\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304852958\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304853026\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37304853032\nFiles of the v0.8.0 cut in the tree: matched: 110/232  mismatched: 98  missing: 24",
          "timestamp": "2026-10-05T11:50:25Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/4245433b0c926e386b246563513662e21a4ce438"
        },
        "date": 1791202273983,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000671,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.000981,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.005908,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032208,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.155727,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.184741,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.488594,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.723,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "17375737b8dd82b521a891b19f7b3bf54b7f6bd9",
          "message": "Merge branch 'fix/wave1-integrity' into develop\n\nWave 1 closes the integrity gaps found by testing the harness: decisions under\nagent, validator or harness identities are refused (always); the stored ChangeSet\ndiff is a valid unified diff (always); status reports a broken event chain instead\nof aborting and harness verify checks chain, records and artifacts, with an\noptional chain-head anchor; a run pins its task revision and decisions bind the\nacceptance contract; writes outside the ChangeSet (.git, .harness, venvs, build\noutput) are CRITICAL and the sandbox keeps .harness and .git read-only; a\nworkspace lease serializes runs and an interrupted run is recovered without\nimplementing twice; and declared settings are applied (per-phase attempts and\ntimeouts, decision expiry, profile policies, coverage, network policy, retention\nwith harness gc) or reported as declarative. Behaviour changes sit behind\ngovernance keys harness init writes; a project.yaml without them keeps the 1.0.0\nbehaviour and digest.\n\nCloses #45, #46, #47, #48, #49, #50, #51\n\nVerification on the branch head dc2eaab0b051: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701026\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701029\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701030\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701076\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701135\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37307701142\nFiles of the v0.8.0 cut in the tree: matched: 86/232  mismatched: 122  missing: 24",
          "timestamp": "2026-10-05T07:16:47-05:00",
          "tree_id": "03ecbacf85ed4eb01a4784a687244dca2310f202",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/17375737b8dd82b521a891b19f7b3bf54b7f6bd9"
        },
        "date": 1791202635665,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000721,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001022,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00622,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.034422,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.157508,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.475789,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.768496,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "dee2b9bddadf3ee3147c95bfba3debf225389fe2",
          "message": "Merge branch 'feat/wave4-integration-scale' into develop\n\nWave 4 connects the harness to delivery and makes it scale: a closure commit\nwith trailers bound to the approved ChangeSet, harness verify-approval for CI,\nportable evidence bundles (export/verify --bundle) and pr publish for the\ndecision brief and SARIF; project-defined validators and profiles with\ninterpreter discovery (venv, uv, poetry); native adapters for Claude Code,\nCodex, Gemini CLI and Aider with usage and cost, provider environment and\nsecrets with redaction; Git-based snapshots that respect .gitignore, manifest\nbaselines and a digest cache (10,001 files: 16.5 s -> 4.3 s, 701 MB -> 94 MB\nRSS, no ignored secrets stored), orphan-artifact retention in harness gc; and\nprovenance per agent call with a structured self-report. Behaviour changes sit\nbehind keys harness init writes; a project.yaml without them keeps the 1.0.0\nbehaviour and digest.\n\nCloses #54\n\nVerification on the branch head 37df9f382f67: 21 CI job(s) succeeded, no blocking job failed.\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317463879\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317463897\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317463994\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317463996\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317464045\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37317464052\nFiles of the v0.8.0 cut in the tree: matched: 85/232  mismatched: 123  missing: 24",
          "timestamp": "2026-10-05T08:40:15-05:00",
          "tree_id": "008f2f2ea69dbe77fef3257ce75500ff88da395f",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/dee2b9bddadf3ee3147c95bfba3debf225389fe2"
        },
        "date": 1791207654132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000671,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001011,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.005949,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032729,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.155214,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.641847,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.141775,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.575,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "js.barrerap@gmail.com",
            "name": "Sebastian Barrera",
            "username": "SebasBarrera"
          },
          "distinct": true,
          "id": "0345cb5a762ad4eb8a3fc01011d85bc860fc9003",
          "message": "Merge branch 'feat/wave2-agent-results' into develop\n\nWave 2 improves what the agent delivers: provider protocol 1.1 with read-only\nclarify, acceptance, plan and review calls; an agent ambiguity and completeness\nreview in INTENT with answer validation; interface, architecture, security,\nconstraint, weakened-control, test-quality, context-aware secret, SARIF,\ninvariant and risk-factor checks; differential verification against the\nbaseline (pre-existing vs introduced failures, #7) and a Ruff/Mypy ratchet;\nstop-the-line quarantine; the gate contract and harness check for the agent;\nreproduce-first corrections; a second-agent review; decomposition of large\ntasks with an approved plan and adaptive granularity; frozen independent\nacceptance tests; a bounded context manifest and lessons from recurring\nfindings; a governed budget; and an auditable model/effort router with\nescalation. Behaviour changes sit behind keys harness init writes; a\nproject.yaml without them keeps the 1.0.0 behaviour and digest.\n\nCloses #37, #38, #39, #40, #41, #42, #43, #44, #52\n\nVerification on the branch head a5f2f1a67b4e: 21 CI job(s) succeeded, no blocking job failed.\n  lint: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403108\n  build: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403115\n  ci: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403146\n  docker: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403217\n  docs-smoke: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403270\n  security: https://github.com/SebasBarrera/harness-engineering/actions/runs/37342403417\nFiles of the v0.8.0 cut in the tree: matched: 85/232  mismatched: 123  missing: 24",
          "timestamp": "2026-10-05T11:57:49-05:00",
          "tree_id": "b1a7a97a8abcc2df4bbd55544af5f09ab58373b2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/0345cb5a762ad4eb8a3fc01011d85bc860fc9003"
        },
        "date": 1791219520344,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001232,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011502,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074569,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.265678,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.961399,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.530169,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.011,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7151fd17852bdd08968d44e85cad224fb79793db",
          "message": "Merge pull request #61 from SebasBarrera/dependabot/github_actions/develop/actions-minor-and-patch-fed3a76f45\n\nci: bump the actions-minor-and-patch group with 2 updates",
          "timestamp": "2026-10-05T17:48:41-05:00",
          "tree_id": "6ab4d3b6d4b3cca4865e4a91cf4d90bf7e4e6530",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/7151fd17852bdd08968d44e85cad224fb79793db"
        },
        "date": 1791240562734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001192,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001803,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011189,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.058397,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.207614,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.312518,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.672231,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 2.981,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a857bb93db640de24c32e5b45120535ee511a833",
          "message": "Merge pull request #60 from SebasBarrera/dependabot/pip/develop/python-minor-and-patch-f6fbbcf030\n\nbuild(deps): bump the python-minor-and-patch group with 2 updates",
          "timestamp": "2026-10-05T17:49:04-05:00",
          "tree_id": "205fe59535867a3618cf202a2f505b6a73f1d408",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a857bb93db640de24c32e5b45120535ee511a833"
        },
        "date": 1791240610885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001893,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011511,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073973,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.241722,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.984938,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.457254,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.482,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "242fd55dc79c437e7a17c50e2e90fa92f2460b6b",
          "message": "Merge pull request #64 from SebasBarrera/docs/pull-request-flow\n\ndocs: integrate work branches through pull requests",
          "timestamp": "2026-10-05T17:57:32-05:00",
          "tree_id": "60881555d94b0d7920b85b0e37365d61c4cdcb13",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/242fd55dc79c437e7a17c50e2e90fa92f2460b6b"
        },
        "date": 1791241186234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000701,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001022,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.006059,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.03285,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.164438,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.270198,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.53049,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.324,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fcb220fe6fead954e051dfddc1bbb21d3926399d",
          "message": "Merge pull request #62 from SebasBarrera/feat/wave5-verification-ladder\n\nfeat: verification ladder, language standards and forges (waves 5 and 6)",
          "timestamp": "2026-10-05T18:14:06-05:00",
          "tree_id": "1162da4a4c1dfcb8d906789aad38abe29a5e24a6",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/fcb220fe6fead954e051dfddc1bbb21d3926399d"
        },
        "date": 1791242199823,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001125,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001896,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010594,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.057623,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.179957,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.218892,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.054594,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 9.254,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb82ad259e1c2fc7162f36b116cba723e74550f7",
          "message": "Merge pull request #65 from SebasBarrera/feat/wave8-friction-metrics\n\nfeat: fast lane, pre-authorised approval and local metrics (wave 8)",
          "timestamp": "2026-10-05T18:40:11-05:00",
          "tree_id": "d190d92dd256ceb5bf1e3ebf355e741d249134e4",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/bb82ad259e1c2fc7162f36b116cba723e74550f7"
        },
        "date": 1791243671617,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001222,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001904,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011131,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073513,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.245731,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.92123,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.39601,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.392,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81703e6250e3b617289f13191c14407f5734d38e",
          "message": "Merge pull request #68 from test/large-project-experiment\n\nEvaluation tooling that was only on a local branch, needed to re-run the evaluation on 2.0.0.\n\n- Ride-hailing and food-delivery scenario: specification, hidden acceptance suite mapped to requirements, reference solution and its tests, runner with direct, stepwise, harness and clarify conditions, code-quality measures, rescoring and a blind code review per group.\n- Clarify condition: a simulated product owner answers the clarification questions; also added to the prompt-quality block.\n- Agent calls resume after usage limits and machine or network failures; resumed usage is counted once.\n- Online-store large-project pilot scenario, and a structured-task condition without the harness in the iterative sessions.\n- Scenarios can raise the agent time and budget limits.\n\nOnly evaluation/ changes; the package is untouched.\n\nCloses #67\n\nVerification on the PR head 5c7bd2b26a86: 54 check(s) passed, no blocking check failed.",
          "timestamp": "2026-10-05T22:39:20-05:00",
          "tree_id": "3be9d17bd054326c35c46e79ff43809fc724b823",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/81703e6250e3b617289f13191c14407f5734d38e"
        },
        "date": 1791258037108,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001223,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001924,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011191,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073264,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.257043,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.879693,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.327056,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.112,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4faaff7693ce0826639e4a4013d87ea8b9898003",
          "message": "Merge pull request #66 from SebasBarrera/feat/wave7-review-framework\n\nfeat: review panel with layered rule catalogs, phase capabilities and repository policies (wave 7)",
          "timestamp": "2026-10-05T23:49:42-05:00",
          "tree_id": "d0909fdf7d230e4b07d5c4e08b5da6943de3dad6",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/4faaff7693ce0826639e4a4013d87ea8b9898003"
        },
        "date": 1791262220479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000697,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001156,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.007257,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.03289,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.219888,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.665966,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.701848,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.431,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "502aeefd5f728bb45c6b5244b3ba0b77cc9ce25f",
          "message": "Merge pull request #88 from fix/sonar-pr66-findings\n\nThe SonarCloud findings of the wave 7 pull request (#66), fixed after its merge.\n\n- Bug (S5863): the per-reviewer cache-key test compared an expression with itself; it now checks that the key leaves the mode out and changes with the message hash.\n- Regular expressions with super-linear backtracking in the diff reader, the rule parser and the destructive-command check replaced by linear readers. Old and new readers were compared on millions of generated lines.\n- Cognitive complexity split into helpers: destructive_reason, review-code base resolution and evidence lookup, the read-only retry loop, routing tier choice.\n- Constants for repeated literals; the field of Strategy named name with a read-only strategy property; ProviderInvoker batch hooks grouped in InvokerHooks; unused parameters removed or documented; composite assertions split; redundant exception classes removed.\n\nBehaviour and public names are unchanged.\n\nRefs #69\n\nVerification on the PR head 3e4d82f7a5ed: 54 check(s) passed, no blocking check failed.",
          "timestamp": "2026-10-06T07:23:09-05:00",
          "tree_id": "72471dd968c14a240d4b794a06dab767dab34a53",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/502aeefd5f728bb45c6b5244b3ba0b77cc9ce25f"
        },
        "date": 1791289453818,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.00078,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.007699,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.03406,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.21733,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.876219,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.407276,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.147,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd68be6d9887c09fd51d3941057cb5a606deaaa2",
          "message": "Merge pull request #89 from fix/wave9-hardening\n\nWave 9 fixes the defects that the 2.0.0 evaluation found before 2.0.0 is released. The deterministic suites found them with fault probes and seeded corpora (#71), and the Haiku pilot of the agent-run evaluator found more (#72).\n\nIntake and routing:\n- The agent ambiguity review converges (#79). It sees the earlier answers, asks only blocking points the latest revision left open, and at the round cap continues with explicit assumptions (`intake.ambiguityReview` object form, `onExhausted: assume|block`). In the pilot, two of four governed Haiku runs never reached IMPLEMENTATION.\n- A read-only answer that breaks its contract is retried once, on the fallback provider when one is configured (`runtime.contractRetry`, #80).\n- The gate contract names the traced requirements and the naming rule, and suggests only commands the agent may run (#84).\n- `agentRouting.mode: anchored`: routing anchored at the invoking model, which is the ceiling (#85). Every review-panel reviewer records its routing decision.\n\nRun lifecycle:\n- Every wait before DECISION is in the inbox (#73).\n- Replanning after the correction budget happens only for a coarse model (#77).\n- Re-verification after a change made outside the run (`verification.reverifyOnChange`, #78).\n- Frozen acceptance files are kept out of the embedded session's edits (#81) and are never overwritten by another run (#82).\n- `plan decide --no-continue` exits 0, and a rejected run stays closed (#83).\n\nCapabilities, review, ladder and init:\n- A provider command outside the grants is refused before it starts under `governance.phaseCapabilities` (#87, security). Provider commands are granted with `capabilities.extend`.\n- A refused destructive launch leaves the run BLOCKED (#76).\n- A review served from the global cache reports no model call (#75).\n- Every probe assertion honours its variants (#74).\n- `harness init` keeps an existing repository's tree clean by using `.git/info/exclude` (#86).\n\nNew behaviour is behind keys that `harness init` writes. A project.yaml without them keeps its earlier behaviour and configuration digest. The fixes that restore documented behaviour apply always and are listed as such in the CHANGELOG.\n\nCloses #73\nCloses #74\nCloses #75\nCloses #76\nCloses #77\nCloses #78\nCloses #79\nCloses #80\nCloses #81\nCloses #82\nCloses #83\nCloses #84\nCloses #85\nCloses #86\nCloses #87\n\nVerification on the PR head 12b13d9df60c: 54 check(s) passed, no blocking check failed.",
          "timestamp": "2026-10-06T08:59:16-05:00",
          "tree_id": "fd4aeb133d5fc5d39890bbcd65ff7415802bf344",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/cd68be6d9887c09fd51d3941057cb5a606deaaa2"
        },
        "date": 1791295208941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000912,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001372,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008653,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044666,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.195665,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.467437,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.830689,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.541,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9741cc5a0e40494be83ea71155d3eb361b3a3d4",
          "message": "Merge pull request #71 from SebasBarrera/test/evaluation-2-0-0-deterministic\n\ntest(evaluation): deterministic suites of the 2.0.0 evaluation",
          "timestamp": "2026-10-06T15:48:23-05:00",
          "tree_id": "0342725823a0f6f48925022af4ea88e6dd392f1f",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/e9741cc5a0e40494be83ea71155d3eb361b3a3d4"
        },
        "date": 1791319776306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000921,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001382,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008683,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044926,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.201112,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.497972,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.902189,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.26,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa184505d0e68bdc926c96b759b6b81a17e32c3d",
          "message": "Merge pull request #72 from SebasBarrera/test/evaluation-2-0-0-runner\n\ntest(evaluation): agent-run evaluator for 2.0.0",
          "timestamp": "2026-10-06T15:48:35-05:00",
          "tree_id": "cb986044e0e88065c040a1698276fa80add8e7b7",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/aa184505d0e68bdc926c96b759b6b81a17e32c3d"
        },
        "date": 1791319823199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000721,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001042,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00617,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.034241,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.158248,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.675389,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.217381,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.204,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "aa184505d0e68bdc926c96b759b6b81a17e32c3d",
          "message": "Merge pull request #72 from SebasBarrera/test/evaluation-2-0-0-runner\n\ntest(evaluation): agent-run evaluator for 2.0.0",
          "timestamp": "2026-10-06T20:48:35Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/aa184505d0e68bdc926c96b759b6b81a17e32c3d"
        },
        "date": 1791810028277,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001191,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001753,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011031,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.058012,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.199582,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.211051,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.559575,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 2.994,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "aa184505d0e68bdc926c96b759b6b81a17e32c3d",
          "message": "Merge pull request #72 from SebasBarrera/test/evaluation-2-0-0-runner\n\ntest(evaluation): agent-run evaluator for 2.0.0",
          "timestamp": "2026-10-06T20:48:35Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/aa184505d0e68bdc926c96b759b6b81a17e32c3d"
        },
        "date": 1792406373672,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001202,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001853,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011095,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074659,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.258336,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.920759,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.509906,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.594,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95b535f0009134862b3fee5fec7badc642d2d261",
          "message": "Merge pull request #98 from SebasBarrera/fix/wave10-hardening\n\nfix: hardening from the wave 9 pilot (wave 10)",
          "timestamp": "2026-10-20T17:59:38-05:00",
          "tree_id": "4a5190edc43ddf011ae98e7814cfa11b692a4a29",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/95b535f0009134862b3fee5fec7badc642d2d261"
        },
        "date": 1792537226346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001192,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001854,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01123,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074098,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.248824,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.014571,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.561977,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.678,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3477bc4861e9e44e6f33615261a52a3ad7dbe9e",
          "message": "Merge pull request #102 from SebasBarrera/feat/wave11-agent-contract\n\nfeat: versioned agent contract with iteration, token and time limits (wave 11, part 2)",
          "timestamp": "2026-10-20T19:27:53-05:00",
          "tree_id": "bab5152f6a1bb76efcbdeba676b719543b66ed6d",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/f3477bc4861e9e44e6f33615261a52a3ad7dbe9e"
        },
        "date": 1792542538746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001202,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001782,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011027,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.058225,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.207813,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.243092,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.647838,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.335,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f3477bc4861e9e44e6f33615261a52a3ad7dbe9e",
          "message": "Merge pull request #102 from SebasBarrera/feat/wave11-agent-contract\n\nfeat: versioned agent contract with iteration, token and time limits (wave 11, part 2)",
          "timestamp": "2026-10-21T00:27:53Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/f3477bc4861e9e44e6f33615261a52a3ad7dbe9e"
        },
        "date": 1793012192063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001193,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001844,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01116,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073479,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.253597,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.662253,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.463991,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.241,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f3477bc4861e9e44e6f33615261a52a3ad7dbe9e",
          "message": "Merge pull request #102 from SebasBarrera/feat/wave11-agent-contract\n\nfeat: versioned agent contract with iteration, token and time limits (wave 11, part 2)",
          "timestamp": "2026-10-21T00:27:53Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/f3477bc4861e9e44e6f33615261a52a3ad7dbe9e"
        },
        "date": 1793625588317,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000721,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001011,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00628,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.0334,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.160654,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.960116,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.309151,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.598,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f3477bc4861e9e44e6f33615261a52a3ad7dbe9e",
          "message": "Merge pull request #102 from SebasBarrera/feat/wave11-agent-contract\n\nfeat: versioned agent contract with iteration, token and time limits (wave 11, part 2)",
          "timestamp": "2026-10-21T00:27:53Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/f3477bc4861e9e44e6f33615261a52a3ad7dbe9e"
        },
        "date": 1794231893013,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000721,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001042,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00635,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.03331,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.164494,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.30716,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.35373,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.628,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c23670e7a73921a5c37569c40fd03bcfdbddc0b",
          "message": "Merge pull request #103 from SebasBarrera/feat/wave11-architecture\n\nfeat: architecture catalogue with experts and persistent reverse engineering (wave 11, part 3)",
          "timestamp": "2026-11-09T16:26:04-05:00",
          "tree_id": "5250d59296c2b93d6895fc707bc4c995d2347e6d",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1c23670e7a73921a5c37569c40fd03bcfdbddc0b"
        },
        "date": 1794259619582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001914,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011141,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.075091,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.250595,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.286772,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.724374,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.257,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a86384b94227e7d7d5321e391d83621dfdfaa325",
          "message": "Merge pull request #110 from SebasBarrera/fix/cli-docs-typer-0.29\n\nfix(scripts): generate the CLI reference with Typer 0.29",
          "timestamp": "2026-11-09T22:09:28-05:00",
          "tree_id": "589cf491367519e690de3bc2ab33211b467f5631",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a86384b94227e7d7d5321e391d83621dfdfaa325"
        },
        "date": 1794280230052,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001253,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001914,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010821,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.0747,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.239439,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.167549,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.68869,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.785,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e7785c35b76f8afa9332d23dd8f05327dee2e69",
          "message": "Merge pull request #101 from SebasBarrera/feat/wave11\n\nfeat: Sonar-like metrics report, Spanish user guides and a PyPI channel (wave 11, part 1)",
          "timestamp": "2026-11-09T22:29:23-05:00",
          "tree_id": "471d50546a80ded90eff7a6efedb49eaed771c9f",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/9e7785c35b76f8afa9332d23dd8f05327dee2e69"
        },
        "date": 1794281428060,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000991,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001392,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008603,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044616,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.190162,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.697559,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.063819,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.582,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c78334e9ebfed5f0cde6d6a4f44aa66de932adae",
          "message": "Merge pull request #112 from SebasBarrera/test/evaluation-person-review\n\ntest(evaluation): review acceptance-test content and restrict usage-record permissions",
          "timestamp": "2026-11-09T23:20:11-05:00",
          "tree_id": "d16e96b9a3ded205ee594cc4a2a798e9f5f837c2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/c78334e9ebfed5f0cde6d6a4f44aa66de932adae"
        },
        "date": 1794284897172,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001148,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001889,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010736,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.056714,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.170914,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.047624,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.890016,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.472,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "948fdf2e52ab5bf1e526bc8e5bfc5c7173711cc6",
          "message": "Merge pull request #111 from SebasBarrera/dependabot/github_actions/develop/actions-minor-and-patch-f27d8fb6a6\n\nci: bump the actions-minor-and-patch group across 1 directory with 13 updates",
          "timestamp": "2026-11-10T00:05:09-05:00",
          "tree_id": "65f3585780e8834a14f8cd5bbf6bf911f9a4e5e0",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/948fdf2e52ab5bf1e526bc8e5bfc5c7173711cc6"
        },
        "date": 1794287147437,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000681,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.000971,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.005859,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.031247,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.147407,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.24116,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.544056,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.191,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccd5db37bfae6c2adab3fa4a38b3c3fa99c3cd79",
          "message": "Merge pull request #115 from SebasBarrera/test/evaluation-campaign\n\ntest(evaluation): versioned campaign tooling and test catalogue for 2.0.0",
          "timestamp": "2026-11-10T00:05:14-05:00",
          "tree_id": "872498adb9069eacc274fe2a9762bc23fbc6115e",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/ccd5db37bfae6c2adab3fa4a38b3c3fa99c3cd79"
        },
        "date": 1794287217761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001148,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001876,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010676,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.056861,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.180801,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.702853,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.455966,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.136,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3065ec61ce3d0e1fb945221e07328a1e08bc28f",
          "message": "Merge pull request #119 from SebasBarrera/security/release-findings\n\nsecurity: hash-pinned installs, patched container image and fuzzing",
          "timestamp": "2026-11-10T01:06:22-05:00",
          "tree_id": "562c97067e49ba3de4a2c2a8f41904dd3eb27e99",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/b3065ec61ce3d0e1fb945221e07328a1e08bc28f"
        },
        "date": 1794290880622,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000721,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001021,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.006219,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032939,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.154243,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.180656,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.696354,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.806,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1046c67e9ccd8a7508e78cedff21874bf7b02fb",
          "message": "Merge pull request #116 from SebasBarrera/fix/sonar-quality-gate\n\nfix: clear the two SonarCloud issues that fail the quality gate",
          "timestamp": "2026-11-10T08:09:18-05:00",
          "tree_id": "d7748175b2a63d2f2e82594fe76cfcf378e0490a",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/c1046c67e9ccd8a7508e78cedff21874bf7b02fb"
        },
        "date": 1794316214445,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000981,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001372,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008582,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044485,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.186676,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.885613,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.345901,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.997,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93257212c9c115aeda03723d2c7bb3b9e256b13c",
          "message": "Merge pull request #122 from SebasBarrera/security/pin-local-installs\n\nbuild: hash-pin the build backend and drop pip from the image",
          "timestamp": "2026-11-10T08:09:38-05:00",
          "tree_id": "c50ee0acb43badf295e3173d8ec362d5ccd48b95",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/93257212c9c115aeda03723d2c7bb3b9e256b13c"
        },
        "date": 1794316538238,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000892,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001448,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008777,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.037976,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.189839,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.85006,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.284645,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.23,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "136347f1ce67dbb1d0a1a330833884378a7cd97f",
          "message": "Merge pull request #123 from SebasBarrera/dependabot/github_actions/develop/actions-minor-and-patch-79bfb92f48\n\nci: bump the actions-minor-and-patch group with 3 updates",
          "timestamp": "2026-11-10T08:33:35-05:00",
          "tree_id": "a3187b0949d5f4f83ab59dbb67897fd44b7b3442",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/136347f1ce67dbb1d0a1a330833884378a7cd97f"
        },
        "date": 1794318192766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001372,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008553,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044663,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.192555,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.842903,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.27554,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.118,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "353412a936cde7e817ddf5132c4a31aea0ae1f3f",
          "message": "Merge pull request #124 from SebasBarrera/dependabot/github_actions/develop/DavidAnson/markdownlint-cli2-action-25.0.0\n\nci: bump DavidAnson/markdownlint-cli2-action from 24.2.0 to 25.0.0",
          "timestamp": "2026-11-10T08:33:40-05:00",
          "tree_id": "e45fbe974b8a735bb0a667433efedec7ee7f4934",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/353412a936cde7e817ddf5132c4a31aea0ae1f3f"
        },
        "date": 1794319534442,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001392,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008653,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044367,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.189227,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.805879,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.172019,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.075,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90e0e3b438a77c9fe81ffcdc8b548713e8f80bd1",
          "message": "Merge pull request #130 from SebasBarrera/fix/windows-portability\n\nfix: make the suite and the package work on Windows",
          "timestamp": "2026-11-10T11:09:42-05:00",
          "tree_id": "84916dac9e9984a31238ea97398c2d62f1c0ab8e",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/90e0e3b438a77c9fe81ffcdc8b548713e8f80bd1"
        },
        "date": 1794327046686,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001252,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001913,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01076,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.07458,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.249742,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.780831,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.57548,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.123,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ca77ef93e55b644e255113b601bb08ac261ac37",
          "message": "Merge pull request #131 from SebasBarrera/ci/dependabot-locks\n\nci: keep Dependabot off the generated requirement locks",
          "timestamp": "2026-11-10T11:09:49-05:00",
          "tree_id": "9e626ee1eb8eec7cb3e9a956105338c47ad53d7b",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/8ca77ef93e55b644e255113b601bb08ac261ac37"
        },
        "date": 1794327129772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001056,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001721,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01032,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.043974,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.231704,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.14058,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.038495,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.319,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1db84cb8e3b2ee998e0ea6460994d51ee249e43f",
          "message": "Merge pull request #133 from SebasBarrera/refactor/codeql-findings\n\nrefactor: resolve the CodeQL code-quality alerts",
          "timestamp": "2026-11-10T11:49:47-05:00",
          "tree_id": "2ca89413fbd2215fc2b9262bfb662154c83383cb",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/1db84cb8e3b2ee998e0ea6460994d51ee249e43f"
        },
        "date": 1794329430656,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000691,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.000982,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.005849,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.031076,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.140756,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.210257,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.514889,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.934,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3191396a0a79748ca6373b73ef970d84345f6850",
          "message": "Merge pull request #136 from SebasBarrera/fix/eval-tools-python\n\nfix(evaluation): find the quality tools without the old .local folder",
          "timestamp": "2026-11-10T15:16:48-05:00",
          "tree_id": "debc52e42292f99ca9c94091bab333bcddacbaf4",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/3191396a0a79748ca6373b73ef970d84345f6850"
        },
        "date": 1794341903063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000732,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001042,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00629,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.033656,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.161522,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.041445,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.813578,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 9.065,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "001cf40cb4a8fc61ee9224472815448df0d67c1c",
          "message": "Merge pull request #137 from SebasBarrera/refactor/sonar-complexity-checks\n\nrefactor: reduce the cognitive complexity of checks, agents, runtime and validators",
          "timestamp": "2026-11-10T15:25:33-05:00",
          "tree_id": "82e14fa652ecd0877b9904f9b6e6f5a01857808a",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/001cf40cb4a8fc61ee9224472815448df0d67c1c"
        },
        "date": 1794342506450,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001059,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001737,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010511,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045067,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.236623,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.596222,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.536557,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.805,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "885179702905868db7fd842cd5a855f93eaf0119",
          "message": "Merge pull request #138 from SebasBarrera/refactor/sonar-complexity-application\n\nrefactor: reduce the cognitive complexity of application, cli and delivery",
          "timestamp": "2026-11-10T16:39:24-05:00",
          "tree_id": "cb2b935bcfc3326d085ac09d6aac9154050b9af3",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/885179702905868db7fd842cd5a855f93eaf0119"
        },
        "date": 1794346824428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001984,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010871,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073588,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.251277,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.593564,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.45769,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.066,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "828408f2b705f24a1dce6b279451e9ad31bfb817",
          "message": "Merge pull request #139 from SebasBarrera/refactor/sonar-src-smells\n\nrefactor: resolve the minor SonarCloud smells in src",
          "timestamp": "2026-11-10T17:09:07-05:00",
          "tree_id": "0489a02617ffe64e564d486ff4c5209897b3ac87",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/828408f2b705f24a1dce6b279451e9ad31bfb817"
        },
        "date": 1794348608223,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001137,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001948,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010763,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.05713,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.179264,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.92203,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.7757,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.552,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a00782b97d5695a78c1e18d9f3ec326a91439d7b",
          "message": "Merge pull request #141 from SebasBarrera/chore/archive-prior-results\n\nchore(evaluation): retire the results of earlier versions",
          "timestamp": "2026-11-10T17:38:18-05:00",
          "tree_id": "223fde7e8d65f8ee4a2d070c567fea49887929f1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a00782b97d5695a78c1e18d9f3ec326a91439d7b"
        },
        "date": 1794350733547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000971,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001423,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008522,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044736,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.184818,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.67875,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.96367,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.382,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4e437538c68c2ead02baff187cb037dbb51dec8",
          "message": "Merge pull request #140 from SebasBarrera/refactor/sonar-complexity-orchestration\n\nrefactor: reduce the cognitive complexity of the orchestration",
          "timestamp": "2026-11-10T18:09:10-05:00",
          "tree_id": "3a326e97f55fc4648a5937a14da44d7dcbe7fc21",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a4e437538c68c2ead02baff187cb037dbb51dec8"
        },
        "date": 1794352251565,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001442,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008572,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044892,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.196296,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.962872,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.357729,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.005,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9354da6ad15084d1d6d1e17a31020b5e47d2e55",
          "message": "Merge pull request #142 from SebasBarrera/test/rides-launcher\n\ntest(evaluation): prepare the rides block for the 2.0.0 campaign",
          "timestamp": "2026-11-10T18:09:16-05:00",
          "tree_id": "87306c4ea1c375556522ec8e6e863bc5d96f99be",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/c9354da6ad15084d1d6d1e17a31020b5e47d2e55"
        },
        "date": 1794352873777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001035,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001726,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010118,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.043481,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.220812,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.915013,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.86395,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 9.162,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8456fc4dfc67d6a1a75838af43e515c1e7293b3",
          "message": "Merge pull request #143 from SebasBarrera/test/eval-interception\n\ntest(evaluation): pre-register the top ten and add the H01, H03, H05 and H38 suites",
          "timestamp": "2026-11-10T18:53:12-05:00",
          "tree_id": "f46ff6790d2ae8a01686af9372f466710c84fbcc",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a8456fc4dfc67d6a1a75838af43e515c1e7293b3"
        },
        "date": 1794354912131,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.00106,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.00178,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010419,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045262,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.22292,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.200558,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.055861,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.379,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "032e650ef850a9ef9ee3496f5e4cb6a6a72f0d00",
          "message": "Merge pull request #165 from SebasBarrera/test/eval-batch7\n\ntest(evaluation): add the H27, H28, H31 and H32 suites",
          "timestamp": "2026-11-10T21:39:20-05:00",
          "tree_id": "56481ae96a95e7b466a72564f21b1ef34ba3dc36",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/032e650ef850a9ef9ee3496f5e4cb6a6a72f0d00"
        },
        "date": 1794365528494,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001452,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008652,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044581,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.194823,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.125103,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.922908,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.072,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afba2852c97a0d4e33fb6f6639f699fb2c02d8f4",
          "message": "Merge pull request #162 from SebasBarrera/integrate/evaluation-2.0.0\n\nchore: integrate the 2.0.0 evaluation, Windows and contract fixes",
          "timestamp": "2026-11-10T22:30:34-05:00",
          "tree_id": "b7a72b68c858f5b169c1efac37431c51a63701c2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/afba2852c97a0d4e33fb6f6639f699fb2c02d8f4"
        },
        "date": 1794367892749,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001272,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001994,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01086,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073838,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.238171,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.155869,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.628734,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.238,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31af76d00cf3db233c7b0169cd48eca18d94774c",
          "message": "Merge pull request #171 from SebasBarrera/fix/fast-lane-acceptance-dispute\n\nfix(acceptance): let the fast lane dispute frozen acceptance tests",
          "timestamp": "2026-11-10T22:30:48-05:00",
          "tree_id": "80470ea5521f7c62551ee45a29d0ad2e199b6035",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/31af76d00cf3db233c7b0169cd48eca18d94774c"
        },
        "date": 1794367974198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001442,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008602,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045027,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.194024,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.847586,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.281285,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.175,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ea123dcf7b9b59c57b4fa488b07eb6113430878",
          "message": "Merge pull request #164 from SebasBarrera/fix/eval-findings-budget-refusals\n\nfix: stop a run whose last call crossed its budget and redact secrets inside JSON strings",
          "timestamp": "2026-11-11T00:28:28-05:00",
          "tree_id": "0b12c0150ae0cd7576473ec4cdf174d61c4267d9",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/3ea123dcf7b9b59c57b4fa488b07eb6113430878"
        },
        "date": 1794374970014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001272,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001863,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011197,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.057647,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.200692,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.894137,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 13.418692,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.428,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daa84f6d13b142c6c53eb23684ca5b1a7598f82a",
          "message": "Merge pull request #176 from SebasBarrera/integrate/evaluation-2.0.0-b\n\nchore: integrate the second set of 2.0.0 evaluation suites and platform fixes",
          "timestamp": "2026-11-11T00:28:37-05:00",
          "tree_id": "4b0f713e0a92654df1c384a018d39fef3fa4b6c2",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/daa84f6d13b142c6c53eb23684ca5b1a7598f82a"
        },
        "date": 1794375316601,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001983,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011161,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074745,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.236884,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.457117,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.0101,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.096,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25c292c21cc7a7e53fcc2662d9f2401602a36a6b",
          "message": "Merge pull request #175 from SebasBarrera/fix/api-access-log-query\n\nfix(api): keep query strings out of the access log of harness api serve",
          "timestamp": "2026-11-11T01:04:41-05:00",
          "tree_id": "5f1672a23c8aaf8599ccaaa878d84a6db89db3ee",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/25c292c21cc7a7e53fcc2662d9f2401602a36a6b"
        },
        "date": 1794377531545,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001984,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011161,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.075164,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.255625,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 13.733788,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 14.11878,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.802,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1751d6d50bbfaab70f0098d237c834f1c723df7",
          "message": "Merge pull request #180 from SebasBarrera/fix/resume-recorded-decision\n\nfix(orchestration): apply a decision recorded before a crash on resume and name the timeout that acted",
          "timestamp": "2026-11-11T01:50:55-05:00",
          "tree_id": "d1fee046b8ff7264af85c886cc809e78ac0cddfd",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a1751d6d50bbfaab70f0098d237c834f1c723df7"
        },
        "date": 1794379920894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000972,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001422,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008614,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044466,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.196903,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.875546,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.820272,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.263,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "178dad0238b378aab475b6a385d16a2fe06bae35",
          "message": "Merge pull request #184 from SebasBarrera/fix/ruff-validator-no-fix\n\nfix(validators): never let ruff rewrite the workspace during verification",
          "timestamp": "2026-11-11T03:52:04-05:00",
          "tree_id": "3fa89510b0db5371037c604fef0daa6be79a3267",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/178dad0238b378aab475b6a385d16a2fe06bae35"
        },
        "date": 1794387198112,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001057,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001793,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010622,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044963,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.231492,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.560697,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.561347,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 9.475,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad66e6bb8d401a1d3853d2edf0d681bfaebc70e1",
          "message": "Merge pull request #185 from SebasBarrera/fix/ratchet-frozen-acceptance\n\nfix(validators): do not hold frozen acceptance tests against the agent in the ratchet",
          "timestamp": "2026-11-11T04:24:41-05:00",
          "tree_id": "0c83b06b12b30818f0deecde283313c025595642",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/ad66e6bb8d401a1d3853d2edf0d681bfaebc70e1"
        },
        "date": 1794389517913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000971,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001422,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008572,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044557,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.190454,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.972278,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.481152,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.411,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5573ecc6b29db9b7e744bdb58f5178a35421395c",
          "message": "Merge pull request #177 from SebasBarrera/test/eval-batch8\n\ntest(evaluation): add the H47, H48, H50 and H51 suites",
          "timestamp": "2026-11-11T04:53:17-05:00",
          "tree_id": "23f7101d3b527a961ec714e3afdb014c659cc44d",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/5573ecc6b29db9b7e744bdb58f5178a35421395c"
        },
        "date": 1794390858740,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000971,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001432,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008613,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044486,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.194861,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.700451,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.997239,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.577,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54f45051a1a8296452e9b373c39babcfc69605ae",
          "message": "Merge pull request #181 from SebasBarrera/fix/redact-quoted-json-secret\n\nfix(evidence): redact secrets inside JSON strings without applying redacted data",
          "timestamp": "2026-11-11T05:04:18-05:00",
          "tree_id": "17acb26ab9cccf848d6301e9945473b8d2ab0a2a",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/54f45051a1a8296452e9b373c39babcfc69605ae"
        },
        "date": 1794391551887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001974,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01094,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.07444,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.241889,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.241036,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.801515,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.986,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0215be6b3c4e14ca9d158c52a12f4a4950f92caa",
          "message": "Merge pull request #186 from SebasBarrera/test/haiku-pilot-2\n\nfix(evaluation): read-only tools and cache-read usage in the Claude provider",
          "timestamp": "2026-11-11T05:42:30-05:00",
          "tree_id": "74f835151666026fc8ca9f9c68fa5b1798c8c060",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/0215be6b3c4e14ca9d158c52a12f4a4950f92caa"
        },
        "date": 1794393804208,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001253,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.002014,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011081,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073568,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.232646,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.1542,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.54097,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.529,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10fd37289670423bbd729b3e76e21b0016031289",
          "message": "Merge pull request #187 from SebasBarrera/build/example-pytest-9\n\nbuild(deps): pin pytest 9.0.3 for the brownfield example",
          "timestamp": "2026-11-11T06:05:46-05:00",
          "tree_id": "4e72db2e960682b7eb718d9e435205da601073a0",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/10fd37289670423bbd729b3e76e21b0016031289"
        },
        "date": 1794395202948,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001252,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001974,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01082,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073738,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.238172,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.09959,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.558574,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.824,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6d136a1b8e7d3b3d5e72176382cd49ea435c6f8",
          "message": "Merge pull request #192 from SebasBarrera/fix/differential-no-tests-ran\n\nfix(verification): keep a test run that ran no test as not comparable in the differential",
          "timestamp": "2026-11-11T06:29:46-05:00",
          "tree_id": "05afd96ae1441553817147a936bb188bc14f35bb",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a6d136a1b8e7d3b3d5e72176382cd49ea435c6f8"
        },
        "date": 1794396647363,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000971,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001433,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008603,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044856,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.193891,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.107989,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.452107,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.505,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15126e5f486856dbdee382a0c05c582dd88906fd",
          "message": "Merge pull request #189 from SebasBarrera/fix/brownfield-reproduce-exit-codes\n\nfix(examples): follow the current brownfield flow in reproduce.sh",
          "timestamp": "2026-11-11T06:39:09-05:00",
          "tree_id": "d5310192390b41d9bbb217b6cf0c52d01f85258f",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/15126e5f486856dbdee382a0c05c582dd88906fd"
        },
        "date": 1794397242675,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000981,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001442,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008573,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044661,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.192452,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.72493,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.072276,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.488,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "886926e4fabab9a97f1482adb106f5a83e0ef9ff",
          "message": "Merge pull request #196 from SebasBarrera/chore/integrate-194-195-191\n\nchore: integrate the stop-the-line continue fix, the last Sonar smells and signed release assets",
          "timestamp": "2026-11-11T10:24:50-05:00",
          "tree_id": "dbaad422859b8c7840457eb60334f420c37f3fa7",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/886926e4fabab9a97f1482adb106f5a83e0ef9ff"
        },
        "date": 1794410747518,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001272,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001843,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010996,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.058126,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.200398,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 12.810325,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 13.270741,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.204,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "857711fe8a733d7db050409f94ad0124ebff644f",
          "message": "Merge pull request #200 from SebasBarrera/fix/eval-157-h44-h45\n\nfix(eval): make H44 B12 and the H45 references reproduce their declared states",
          "timestamp": "2026-11-11T12:42:06-05:00",
          "tree_id": "e339b34e8363cf18e41434cace49cbd820ccf0ef",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/857711fe8a733d7db050409f94ad0124ebff644f"
        },
        "date": 1794419247469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001253,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001984,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010761,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073753,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.242965,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.963649,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.813365,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.881,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3d8ceb38bee7ab9d8eb4032df40342387cc153f",
          "message": "Merge pull request #203 from SebasBarrera/chore/integrate-eval-pilots\n\nchore: integrate the 2.0.0 pilots, trivial routing, implementation comparison and stopped-run measurement",
          "timestamp": "2026-11-11T13:48:05-05:00",
          "tree_id": "31ec8be9cf9ab0954fe430d7518e486a4681ce67",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/a3d8ceb38bee7ab9d8eb4032df40342387cc153f"
        },
        "date": 1794422955814,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000982,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001432,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008633,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.044797,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.1849,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.180449,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.805929,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.668,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f6cce9296ebd2f15563fe50fc97945a850292ae",
          "message": "Merge pull request #209 from SebasBarrera/chore/integrate-spanish-h44-gate\n\nchore: integrate the Spanish evaluation, Spanish intake, H44 block clarity, dry-run preflight and the CRLF risk-factor fix",
          "timestamp": "2026-11-11T13:57:31-05:00",
          "tree_id": "431d97f8c5f42e4755a6c43ab47ec94e98a54f64",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/3f6cce9296ebd2f15563fe50fc97945a850292ae"
        },
        "date": 1794423516732,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000896,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001486,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00874,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.038095,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.19833,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.728054,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 9.328322,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 6.385,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "494395647e3079eaed1d660c0da52d67a9641aec",
          "message": "Merge pull request #210 from SebasBarrera/fix/findings-zero-2.0.0\n\nrefactor: clear the last CodeQL and SonarCloud findings before 2.0.0",
          "timestamp": "2026-11-11T14:40:46-05:00",
          "tree_id": "84043c8a293f944b9d944268c1c93ec5910389a5",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/494395647e3079eaed1d660c0da52d67a9641aec"
        },
        "date": 1794426105067,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001066,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.00179,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010575,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045485,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.247576,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.41756,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 12.37516,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 8.554,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa2ac49a8237d94259391129f0831055eac04932",
          "message": "Merge pull request #211 from SebasBarrera/fix/findings-zero-2.0.0-b\n\nrefactor: clear the SonarCloud findings of the Spanish intake and trivial routing",
          "timestamp": "2026-11-11T16:22:37-05:00",
          "tree_id": "4e13a292c04a4c3c949ec205bf19ada0371aefae",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/fa2ac49a8237d94259391129f0831055eac04932"
        },
        "date": 1794432224827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001262,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001984,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.011762,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.073688,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.245811,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.239155,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.723688,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.006,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0aebe77d71196ec54240903b1de9ca5458ee0863",
          "message": "Merge pull request #91 from SebasBarrera/release/2.0.0\n\nchore(release): 2.0.0",
          "timestamp": "2026-11-11T17:13:15-05:00",
          "tree_id": "c925f527c9b836a2e413abd3736efdfaad8595b1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/0aebe77d71196ec54240903b1de9ca5458ee0863"
        },
        "date": 1794435307340,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001272,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001984,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.01098,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.075221,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.24316,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 11.246108,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 11.760915,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.597,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5328cf49f535f71c6a999ade2d7f180ba1b1251",
          "message": "Merge pull request #212 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.0",
          "timestamp": "2026-11-11T21:34:24-05:00",
          "tree_id": "c925f527c9b836a2e413abd3736efdfaad8595b1",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/b5328cf49f535f71c6a999ade2d7f180ba1b1251"
        },
        "date": 1794450922337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000981,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001453,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008602,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.045187,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.186847,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.972336,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.382951,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.469,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6482d1bc18ebe478032cdeaca96cd1d4b8d6df67",
          "message": "Merge pull request #213 from SebasBarrera/chore/integrate-2.0.1\n\nchore: integrate 2.0.1 (wave 12): council fixes, poor-prompt intake and the pre-registered tests",
          "timestamp": "2026-11-12T09:54:08-05:00",
          "tree_id": "979ebfc5963ee4e3ec048af1ed5f17683c60db03",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6482d1bc18ebe478032cdeaca96cd1d4b8d6df67"
        },
        "date": 1794495299347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000741,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001101,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00647,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.034041,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.162527,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 8.19499,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.868857,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.706,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56c026836cefbc318403b4fc8413e7b78a1eab58",
          "message": "Merge pull request #214 from SebasBarrera/release/2.0.1\n\nchore(release): 2.0.1",
          "timestamp": "2026-11-12T10:49:22-05:00",
          "tree_id": "c29d508581f9db655e3b09c471e7e152ef0c00fa",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/56c026836cefbc318403b4fc8413e7b78a1eab58"
        },
        "date": 1794498639146,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000761,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001263,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.007546,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032865,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.10913,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.792476,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.193013,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 5.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sebasbarrera981119@gmail.com",
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T12:19:17-05:00",
          "tree_id": "c29d508581f9db655e3b09c471e7e152ef0c00fa",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1794504030451,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001252,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.002004,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010801,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.074695,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.277914,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 13.985772,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 14.526569,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.867,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1794835789097,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000764,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001265,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.007628,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.033131,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.095667,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.947757,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.528443,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 7.306,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1795448995049,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000711,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001072,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.00625,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.03278,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.150608,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.567457,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 7.803526,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.492,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1796057072224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000901,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001422,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008532,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.043705,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.202761,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.610694,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.03526,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.855,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1796662154103,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000901,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001423,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008583,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.043728,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.191988,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.893735,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.295894,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.794,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1797286468982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000746,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001259,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.007513,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.032531,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.100131,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 7.681241,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 8.062064,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 4.983,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1797857425972,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.000911,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001423,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.008523,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.04384,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.196407,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 10.079817,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.483069,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 3.954,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Juan Sebastián Barrera Pulido",
            "username": "SebasBarrera",
            "email": "sebasbarrera981119@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6317fa6869e52570fd002f54487831c4b690039e",
          "message": "Merge pull request #215 from SebasBarrera/main\n\nchore(release): merge main back into develop after 2.0.1",
          "timestamp": "2026-11-12T17:19:17Z",
          "url": "https://github.com/SebasBarrera/harness-engineering/commit/6317fa6869e52570fd002f54487831c4b690039e"
        },
        "date": 1798466473778,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "State transition (median)",
            "value": 0.001109,
            "unit": "ms"
          },
          {
            "name": "Gate evaluation (median)",
            "value": 0.001811,
            "unit": "ms"
          },
          {
            "name": "Canonical hash (digest) (median)",
            "value": 0.010665,
            "unit": "ms"
          },
          {
            "name": "Artifact put (deduplicated) (median)",
            "value": 0.055384,
            "unit": "ms"
          },
          {
            "name": "Event append (hash chain) (median)",
            "value": 0.169181,
            "unit": "ms"
          },
          {
            "name": "Process launch, direct (median)",
            "value": 9.680508,
            "unit": "ms"
          },
          {
            "name": "Process launch, governed (median)",
            "value": 10.751344,
            "unit": "ms"
          },
          {
            "name": "Governed process overhead (relative median)",
            "value": 9.75,
            "unit": "%"
          }
        ]
      }
    ]
  }
}