## Demo Notes

This is a portfolio demo running with seeded fake data.

### Demo Credentials

- **Admin:** `admin@dentalkey.demo` / `password`
- **Staff / Doctor:** `doctor@dentalkey.demo` / `password`
- **Staff / Doctor:** `marcus@dentalkey.demo` / `password`
- **Patient:** `patient@dentalkey.demo` / `password`
- **Patient:** `samira@dentalkey.demo` / `password`

### Email & Verification

- Email verification is enabled. Seeded demo accounts are already verified, so they can sign in immediately.
- Local development uses `MAIL_MAILER=log`.
- Production uses Resend (`MAIL_MAILER=resend` + `RESEND_API_KEY`), because SMTP ports are blocked on some hosts.
- New registrations receive a verification email and must verify before opening the dashboard.

### Inertia SSR

`config/inertia.php` has SSR enabled, but the production image does not build or run an SSR bundle, so pages fall back to client-side rendering. No SSR server is required.

### In Progress (Not Yet Built)

- Role-specific dashboard views (patients only see their own appointments; admin/staff see the clinic overview).
- Admin CRUD panels for managing doctors, schedules, blocked times, and services.
