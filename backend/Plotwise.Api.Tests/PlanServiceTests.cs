using Microsoft.EntityFrameworkCore;
using Plotwise.Api.Data;
using Plotwise.Api.Services;

namespace Plotwise.Api.Tests;

public sealed class PlanServiceTests
{
    [Fact]
    public async Task CreateAsyncBuildsRowsUsingPersistedCropSpacing()
    {
        await using var db = CreateDbContext();
        var service = new PlanService(db);

        var plan = await service.CreateAsync(
            new PlanRequest(180, 150, ["pomodoro", "lattuga", "basilico"]),
            CancellationToken.None);

        Assert.Equal(2.7, plan.AreaM2);
        Assert.Equal(new[] { 4, 7, 7 }, plan.Rows.Select(row => row.Plants));
        Assert.Equal(18, plan.TotalPlants);
    }

    [Fact]
    public async Task CreateAsyncRejectsRowsThatDoNotFit()
    {
        await using var db = CreateDbContext();
        var service = new PlanService(db);

        var exception = await Assert.ThrowsAsync<PlanValidationException>(() =>
            service.CreateAsync(
                new PlanRequest(180, 100, ["zucchina", "pomodoro"]),
                CancellationToken.None));

        Assert.Contains("Servono almeno 1.70 m", exception.Message);
    }

    [Fact]
    public async Task CreateAsyncRejectsUnknownCropsAndDuplicateSelections()
    {
        await using var db = CreateDbContext();
        var service = new PlanService(db);

        await Assert.ThrowsAsync<PlanValidationException>(() =>
            service.CreateAsync(
                new PlanRequest(180, 150, ["non-esiste"]),
                CancellationToken.None));
        await Assert.ThrowsAsync<PlanValidationException>(() =>
            service.CreateAsync(
                new PlanRequest(180, 150, ["lattuga", "lattuga"]),
                CancellationToken.None));
    }

    private static PlotwiseDbContext CreateDbContext()
    {
        var options = new DbContextOptionsBuilder<PlotwiseDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        var db = new PlotwiseDbContext(options);
        db.Database.EnsureCreated();
        return db;
    }
}
