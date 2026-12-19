# Zernik Labs · The missing approval · 1.0
[Study](https://zerniklabs.com/archive/Missing-approval) · [Data dictionary](https://zerniklabs.com/data) · [Arabic summary](https://zerniklabs.com/data-ar)

Does a wallet file keep an extra approval after another program rewrites it? This kit checks five software paths. Of the 360 clean cases, 216 retained the approval and 144 lost it. These counts describe the tested files and software versions only.

## Reproduce the observations

Download and extract the repository or clone it. Run `node run.cjs` from this directory with Node 26.0.0 and OpenSSL 3.6.2. No network or npm install required. Only use these synthetic examples. No wallet connection, signing service or broadcasting.

## What the runner checks

The bundled engine generates fresh test keys in memory, signs a synthetic message with a digest of the public keys, and checks the field through five rewrites. Fingerprints will vary. The runner compares lengths, field presence and byte equality to observed.csv and checks both signatures when present. It does not rerun the 15 untagged controls. Expect 216 distinct packets, 1,080 rewrites, 648 retained and 432 absent. The 648 passing and 648 failing checks count individual signatures, including deliberately damaged inputs.

## Sources and limitations

Public examples 04, 09 and 10 match BIP 174 by Ava Chow, https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki. See NOTICES.txt for bundled versions and licenses. This is an experimental metadata check and cannot establish Bitcoin consensus validity.

## Citation

Zernik Labs. The missing approval. Draft 1.0, 18 December 2026. https://doi.org/10.5281/zenodo.25420243

See citation.bib for BibTeX and CITATION.cff for citation metadata. The December 18 revision clarified counts and added replication materials without changing measurements.

## Review

Compare your results against the expected totals above. Report discrepancies to contact@zerniklabs.com with the runtime versions, the affected fixture and route, and the expected and actual counts. Use synthetic examples only. Never send private keys, recovery phrases or wallet files.

## Reuse

Zernik Labs licenses its original code under MIT and its original documentation and data under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for file coverage. The bundled libraries and BIP 174 examples retain their [third-party terms](NOTICES.txt).
