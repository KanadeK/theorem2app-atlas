# Privacy and security

Atlas is an offline-first static web application. It does not send calculation inputs to an API, does not create accounts, and does not include analytics or advertising code. The included JSON samples are original, deterministic, and licensed with the repository under MIT.

Share state is stored in the URL query string. A browser history, a copied link, a referrer policy chosen by a host, or server access logs can retain that string. Use only non-sensitive teaching parameters in cards. The application validates parameter ranges before computation and rejects malformed shared state.

The project has no network adapter in the MVP. If one is introduced later, it must include a local deterministic fixture and tests that cover network and permission failures.
