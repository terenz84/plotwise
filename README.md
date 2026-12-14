# Plotwise

Plotwise is a mobile-first Italian gardening planner. It lets you preview a photo of a balcony, garden, or plot, enter its dimensions, choose crops, and generate a planting-row plan.

## Stack

- React + TypeScript with Vite
- ASP.NET Core 10 API; planning rules and crop catalog are implemented in C#
- PostgreSQL with Entity Framework Core 10
- Docker image serves the React build and API together

## Run locally

Start PostgreSQL and apply database migrations with Docker Compose:

```sh
cp .env.example .env
# Set POSTGRES_PASSWORD in .env
docker compose up --build
```

The application is available at <http://localhost:8080>.

For frontend development with Vite, start only the database:

```sh
docker compose up database -d
```

In one terminal, run the API with a PostgreSQL connection configured as `ConnectionStrings__Database`:

```sh
ConnectionStrings__Database='Host=localhost;Port=5432;Database=plotwise;Username=plotwise;Password=change-this-password' \
  dotnet run --project backend/Plotwise.Api
```

In another terminal, run:

```sh
npm ci
npm run dev
```

Run frontend checks with `npm test` and `npm run build`. Run backend tests with:

```sh
dotnet test backend/Plotwise.Api.Tests/Plotwise.Api.Tests.csproj
```
