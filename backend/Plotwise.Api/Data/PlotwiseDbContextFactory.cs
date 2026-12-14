using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Plotwise.Api.Data;

public sealed class PlotwiseDbContextFactory : IDesignTimeDbContextFactory<PlotwiseDbContext>
{
    public PlotwiseDbContext CreateDbContext(string[] args)
    {
        var connectionString = Environment.GetEnvironmentVariable("ConnectionStrings__Database")
            ?? "Host=localhost;Database=plotwise;Username=plotwise;Password=plotwise";
        var options = new DbContextOptionsBuilder<PlotwiseDbContext>()
            .UseNpgsql(connectionString)
            .Options;

        return new PlotwiseDbContext(options);
    }
}
