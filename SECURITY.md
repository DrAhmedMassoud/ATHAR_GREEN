# Security notes

Athar Green 1.9.1 is a static browser application. It has no server-side authentication, central database, or tenant authorization layer.

- Do not store passwords, access tokens, government identifiers, patient/student records, or other sensitive personal data in this release.
- Do not commit institution exports, browser backups, or operational records to a public GitHub repository.
- Browser-local storage is not a substitute for encrypted, managed backups or access control.
- A shared multi-user deployment must not be considered secure until server-side authentication, tenant isolation, authorization, and security tests are implemented.

For security concerns about the source package, contact the project maintainer through the contact link shown in the application.
