FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080
EXPOSE 8081

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src

COPY ["PedidosApp.API/PedidosApp.API.csproj", "PedidosApp.API/"]
COPY ["PedidosApp.Application/PedidosApp.Application.csproj", "PedidosApp.Application/"]
COPY ["PedidosApp.Domain/PedidosApp.Domain.csproj", "PedidosApp.Domain/"]
COPY ["PedidosApp.Infrastructure/PedidosApp.Infrastructure.csproj", "PedidosApp.Infrastructure/"]
RUN dotnet restore "PedidosApp.API/PedidosApp.API.csproj"

COPY . .
WORKDIR "/src/PedidosApp.API"
RUN dotnet build "PedidosApp.API.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "PedidosApp.API.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "PedidosApp.API.dll"]
