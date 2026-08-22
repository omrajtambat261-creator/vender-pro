# Benefit Business Solutions React Frontend

This frontend was rebuilt against the supplied Spring Boot `Vendor` backend.

## Backend endpoints used

- Vendors: `/api/vendors`, `/api/vendors/approved`, `/api/vendors/pending`, `/api/vendors/{id}`
- Admin vendor actions: `/api/admin/vendors/{id}/approve`, `/reject`, `/delete`
- Customers: `/api/customers` CRUD
- Categories: `/api/categories` CRUD
- Products: `/api/products` CRUD plus vendor/category/search
- Inquiries: `/api/inquiries` CRUD/status

## Important backend limitations discovered

The supplied backend does **not** contain:
1. An authentication/login controller.
2. A customer verification/approval field.
3. A review entity, repository, service, or controller.
4. A secure JWT/session authentication flow.

Therefore a genuinely production-secure login ("only verified users can log in") cannot be implemented safely in React alone. The old prompt/ID demo login has been removed. The current frontend includes a compatibility login for existing vendor/customer CRUD data, but it is explicitly marked as **not production-safe** because the current backend exposes password fields through CRUD endpoints.

For production, add `/api/auth/login` with server-side password hashing and verification, and add customer verification/approval (and ideally email/OTP verification). Then the frontend should call that auth endpoint and never receive passwords from `/api/vendors` or `/api/customers`.

The frontend also intentionally removes review UI because the supplied backend has no review API. Adding review screens without a backend endpoint would only recreate the previous 404 error.

## Run

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Backend from supplied `application.properties`: `http://localhost:8080`

Create `.env` from `.env.example` if needed.
