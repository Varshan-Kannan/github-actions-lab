# GitHub Actions Learning Lab
Learning CI and DevSecOps automation.

All workflow definitions are in `.github/workflows/`, where GitHub Actions
discovers them. Push this directory to the repository's default branch to see
the workflows in the **Actions** tab. Each workflow runs according to its
configured trigger; workflows that check `LAB_PASSWORD` require that secret to
be configured in the repository.

## Example 16: MERN backend startup

The `backend/` example starts an Express server after connecting to MongoDB.
The `Example 16 - MERN Backend Startup` workflow runs on pushes to `main` and
can also be started manually from the **Actions** tab. It starts a temporary
MongoDB service and verifies the backend and database through `/api/health`.