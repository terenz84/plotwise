FROM node:22-alpine AS frontend-build
WORKDIR /frontend
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS api-build
WORKDIR /src
COPY backend/Plotwise.Api/Plotwise.Api.csproj backend/Plotwise.Api/
RUN dotnet restore backend/Plotwise.Api/Plotwise.Api.csproj
COPY backend/Plotwise.Api/ backend/Plotwise.Api/
RUN dotnet publish backend/Plotwise.Api/Plotwise.Api.csproj \
    --configuration Release \
    --no-restore \
    --output /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_HTTP_PORTS=8080
COPY --from=api-build /app/publish .
COPY --from=frontend-build /frontend/dist ./wwwroot
EXPOSE 8080
ENTRYPOINT ["dotnet", "Plotwise.Api.dll"]
