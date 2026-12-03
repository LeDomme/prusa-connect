### Changed
- Installing or updating a module takes the admin role on the organization. Configuring a resource kind is no longer enough for `POST /api/v1/modules`.
- Planning a module install takes the admin role on the organization too. `POST /api/v1/modules/plan` only feeds an install.
- The Extensions page greys Install and Update for a person who is not an organization administrator, and says why.
- Switching on a module installed without approval takes the admin role on the organization. A manager of its resource kind still switches an approved module on and off.
- After the upgrade, an organization administrator should look over the installed modules. A module a manager of one resource kind installed or switched on before keeps running.
