# gha-node-test-app

Simple Node.js web API built with Express. It returns the current date and time for any request made to the server.

## Requirements

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run

```bash
npm start
```

By default, the API runs on port `3000`.

To run on a different port:

```bash
PORT=8080 npm start
```

## API Behavior

- Accepts any HTTP method (`GET`, `POST`, `PUT`, etc.)
- Accepts any path
- Returns JSON with the current date/time in ISO 8601 format

### Example Request

```bash
curl http://localhost:3000/
```

### Example Response

```json
{
  "currentDateTime": "2026-02-11T22:45:00.000Z"
}
```

## Project Files

- `index.js`: Express server and route handler
- `package.json`: project metadata, dependencies, and start script
- `Dockerfile`: container image definition
- `k8s/deployment.yml`: Kubernetes Deployment manifest
- `k8s/service.yml`: Kubernetes Service manifest
- `.github/workflows/build-deploy.yml`: CI/CD workflow for build and Kubernetes deployment

## GitHub Actions Deployment

This repository includes a workflow at `.github/workflows/build-deploy.yml` that:

- Builds and pushes a Docker image to GitHub Container Registry (GHCR)
- Applies Kubernetes manifests from the `k8s/` directory
- Updates the Deployment image to the commit SHA tag
- Waits for a successful rollout

### Required GitHub Secrets

Add these in your repo at `Settings > Secrets and variables > Actions`:

- `KUBE_CONFIG`: base64-encoded kubeconfig content for your target cluster

### Optional GitHub Secrets

- `K8S_NAMESPACE`: namespace to deploy into (defaults to `default`)

### Cluster Prerequisites

- A Kubernetes cluster accessible by the kubeconfig in `KUBE_CONFIG`
- Namespace exists if using `K8S_NAMESPACE`
- Nodes can pull images from `ghcr.io`

### Triggering Deployments

- Automatic: push to `main`
- Manual: `Actions` tab, then run `Build and Deploy Node API`
