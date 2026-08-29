# 🚀 DevOps & Free Deployment Guide for NUMI UI

This project is configured for automated CI/CD and zero-cost cloud deployment using industry-standard DevOps practices.

---

## ⚡ Option 1: Vercel (Recommended - 1 Click & Free)

Vercel provides automatic deployments directly from GitHub with custom domain support and edge routing.

### Step-by-Step Deployment:
1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Add full screen button and DevOps workflows"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
3. Click **"Add New"** → **"Project"**.
4. Select the `NUMI` repository from your GitHub list.
5. Keep default settings (Vercel will detect `vercel.json`) and click **"Deploy"**.
6. Your application is now live on a global CDN URL! Every future `git push` will automatically trigger a new deployment.

---

## 🌐 Option 2: GitHub Pages (100% Free - Built-in)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy-gh-pages.yml`) that automatically deploys your site whenever you push to `main`.

### How to Enable:
1. Go to your repository on GitHub: `https://github.com/angadbir404/numi`.
2. Click on **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. Push any commit to `main`, and your site will deploy automatically!

---

## 📦 Option 3: Local Docker Deployment

Run the entire application in a production-grade Docker container locally or on any cloud VPS.

### Commands:
```bash
# Build and start the container
docker-compose up -d --build

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

Access the app locally at: `http://localhost:3000`

---

## ☸️ Option 4: Kubernetes Deployment (K8s)

Kubernetes manifests are provided in the `k8s/` folder for scalable cluster deployments:

```bash
# Apply ConfigMap, Deployment, Service, HPA, and Ingress
kubectl apply -k k8s/
```

---

## 🛠️ Included CI/CD Pipeline

The project includes GitHub Actions workflows in `.github/workflows/`:
- **`ci-cd.yml`**: Runs syntax validation and tests Docker container builds on every pull request and push.
- **`deploy-gh-pages.yml`**: Automatically builds and deploys to GitHub Pages.
