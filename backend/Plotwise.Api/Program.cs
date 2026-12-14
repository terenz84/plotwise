using Microsoft.EntityFrameworkCore;
using Plotwise.Api.Data;
using Plotwise.Api.Services;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Database")
    ?? throw new InvalidOperationException("Connection string 'Database' is not configured.");

builder.Services.AddDbContext<PlotwiseDbContext>(options =>
    options.UseNpgsql(connectionString));
builder.Services.AddScoped<PlanService>();

var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/crops", async (PlotwiseDbContext db, CancellationToken cancellationToken) =>
    Results.Ok(await db.Crops.OrderBy(crop => crop.Name).ToListAsync(cancellationToken)));

app.MapPost("/api/plans", async (
    PlanRequest request,
    PlanService planService,
    CancellationToken cancellationToken) =>
{
    try
    {
        return Results.Ok(await planService.CreateAsync(request, cancellationToken));
    }
    catch (PlanValidationException exception)
    {
        return Results.BadRequest(new { error = exception.Message });
    }
});

app.MapGet("/api/plans/example", async (
    PlanService planService,
    CancellationToken cancellationToken) =>
    Results.Ok(await planService.CreateAsync(
        new PlanRequest(180, 150, ["pomodoro", "lattuga", "basilico"]),
        cancellationToken)));

app.MapGet("/health", () => Results.Ok(new { status = "Healthy" }));
app.MapFallbackToFile("index.html");

await using (var scope = app.Services.CreateAsyncScope())
{
    var db = scope.ServiceProvider.GetRequiredService<PlotwiseDbContext>();
    await db.Database.MigrateAsync();
}

app.Run();
