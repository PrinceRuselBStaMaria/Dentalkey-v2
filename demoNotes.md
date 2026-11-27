## Demo Notes

This is a portfolio demo running with seeded fake data.

### Demo Credentials

- **Admin:** `admin@dentalkey.test` / `password`
- **Staff / Doctor:** `doctor@dentalkey.test` / `password`
- **Patient:** `patient@dentalkey.test` / `password`

### Stubbed / Disabled for Demo

- **Email & Verification:** `MAIL_MAILER=log` is used; email verification is disabled so demo accounts can sign in immediately without SMTP.
- **Inertia SSR:** Disabled for this deployment; pages render client-side.

### In Progress (Not Yet Built)

- Role-specific dashboard views (all roles currently land on the clinic overview dashboard).
- Admin CRUD panels for managing doctors, schedules, blocked times, and services.
