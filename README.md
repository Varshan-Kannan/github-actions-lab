# GitHub Actions Learning Lab
Learning CI and DevSecOps automation.

All workflow definitions are in `.github/workflows/`, where GitHub Actions
discovers them. Push this directory to the repository's default branch to see
the workflows in the **Actions** tab. Each workflow runs according to its
configured trigger; workflows that check `LAB_PASSWORD` require that secret to
be configured in the repository.