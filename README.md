# Plotwise

Plotwise is a mobile-first Italian gardening planner. It lets you preview a photo of a balcony, garden, or plot, enter its dimensions, choose crops, and generate a simple planting-row plan.

## Stack

- React + TypeScript, built with Vite
- Vercel serverless API in TypeScript (`/api/generate-plan`)
- Vercel deployment configured in `vercel.json`

The photo is kept in the browser and is not uploaded or analyzed. The first version uses the dimensions entered by the gardener and spacing data in `src/data/crops.ts` to draw the plan. It is not a .NET or Docker deployment: Vercel is the deployment priority, and it does not provide an official .NET runtime for this API.

## Run locally

```sh
npm install
npm run dev
```

`npm run dev` starts the Vite development server; the API route is available locally through the same planner logic. Run `npm test` and `npm run build` to verify the planner.

## Deploy

Import the repository into Vercel and deploy the `feat/plotwise-app-foundation` branch. Vercel builds the Vite frontend and deploys the TypeScript function from `api/`.
