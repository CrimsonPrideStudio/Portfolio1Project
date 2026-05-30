# NewTech Agency Suite

MERN-style agency website with:

- Next.js frontend
- Node.js + Express backend
- MongoDB content and inquiry storage
- Admin dashboard for services, portfolio, images, settings, and inquiries

## Development

1. Copy `.env.example` to `.env` in the repo root and fill in values.
2. Install dependencies in `frontend/` and `backend/`.
3. Run the app:

```bash
npm run dev
```

Frontend runs on `http://localhost:3000`, backend on `http://localhost:5000`.

## Notes

- The backend seeds default services, projects, and site settings on first launch if the collections are empty.
- Image management is supported through local uploads in the backend.
- Email notifications are sent through SMTP when mail credentials are configured; otherwise the inquiry is still stored and logged.
