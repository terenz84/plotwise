using Microsoft.EntityFrameworkCore;
using Plotwise.Api.Models;

namespace Plotwise.Api.Data;

public sealed class PlotwiseDbContext(DbContextOptions<PlotwiseDbContext> options)
    : DbContext(options)
{
    public DbSet<Crop> Crops => Set<Crop>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Crop>(entity =>
        {
            entity.HasKey(crop => crop.Id);
            entity.Property(crop => crop.Name).IsRequired();
            entity.Property(crop => crop.Category).IsRequired();
            entity.Property(crop => crop.Emoji).IsRequired();
            entity.Property(crop => crop.Color).IsRequired();
            entity.Property(crop => crop.Season).IsRequired();
            entity.Property(crop => crop.Tip).IsRequired();

            entity.HasData(
                new Crop { Id = "pomodoro", Name = "Pomodoro", Category = "Ortaggi", Emoji = "🍅", SpacingCm = 45, RowSpacingCm = 70, Color = "#e87853", Season = "Primavera · estate", Tip = "Ama il sole e ha bisogno di un tutore." },
                new Crop { Id = "zucchina", Name = "Zucchina", Category = "Ortaggi", Emoji = "🥒", SpacingCm = 90, RowSpacingCm = 100, Color = "#8da968", Season = "Primavera · estate", Tip = "Lascia spazio alle sue foglie larghe." },
                new Crop { Id = "lattuga", Name = "Lattuga", Category = "Ortaggi", Emoji = "🥬", SpacingCm = 25, RowSpacingCm = 30, Color = "#a7bd79", Season = "Quasi tutto l'anno", Tip = "Gradisce un po' d'ombra nelle giornate calde." },
                new Crop { Id = "carota", Name = "Carota", Category = "Ortaggi", Emoji = "🥕", SpacingCm = 8, RowSpacingCm = 25, Color = "#e6a054", Season = "Primavera · autunno", Tip = "Preferisce un terreno soffice e senza sassi." },
                new Crop { Id = "fragola", Name = "Fragola", Category = "Frutta", Emoji = "🍓", SpacingCm = 30, RowSpacingCm = 40, Color = "#d97978", Season = "Primavera · estate", Tip = "Pacciama il terreno per tenere puliti i frutti." },
                new Crop { Id = "basilico", Name = "Basilico", Category = "Erbe aromatiche", Emoji = "🌿", SpacingCm = 25, RowSpacingCm = 30, Color = "#8aa789", Season = "Primavera · estate", Tip = "Raccogli spesso le cime per farlo infoltire." },
                new Crop { Id = "peperone", Name = "Peperone", Category = "Ortaggi", Emoji = "🫑", SpacingCm = 40, RowSpacingCm = 60, Color = "#d38d59", Season = "Primavera · estate", Tip = "Scegli una posizione calda e riparata." },
                new Crop { Id = "piselli", Name = "Piselli", Category = "Ortaggi", Emoji = "🫛", SpacingCm = 10, RowSpacingCm = 45, Color = "#89a67a", Season = "Fine inverno · primavera", Tip = "Prevedi una rete o un sostegno per i rampicanti." });
        });
    }
}
