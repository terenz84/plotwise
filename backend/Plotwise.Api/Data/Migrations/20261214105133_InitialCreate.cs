using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Plotwise.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Crops",
                columns: table => new
                {
                    Id = table.Column<string>(type: "text", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false),
                    Category = table.Column<string>(type: "text", nullable: false),
                    Emoji = table.Column<string>(type: "text", nullable: false),
                    SpacingCm = table.Column<int>(type: "integer", nullable: false),
                    RowSpacingCm = table.Column<int>(type: "integer", nullable: false),
                    Color = table.Column<string>(type: "text", nullable: false),
                    Season = table.Column<string>(type: "text", nullable: false),
                    Tip = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Crops", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Crops",
                columns: new[] { "Id", "Category", "Color", "Emoji", "Name", "RowSpacingCm", "Season", "SpacingCm", "Tip" },
                values: new object[,]
                {
                    { "basilico", "Erbe aromatiche", "#8aa789", "🌿", "Basilico", 30, "Primavera · estate", 25, "Raccogli spesso le cime per farlo infoltire." },
                    { "carota", "Ortaggi", "#e6a054", "🥕", "Carota", 25, "Primavera · autunno", 8, "Preferisce un terreno soffice e senza sassi." },
                    { "fragola", "Frutta", "#d97978", "🍓", "Fragola", 40, "Primavera · estate", 30, "Pacciama il terreno per tenere puliti i frutti." },
                    { "lattuga", "Ortaggi", "#a7bd79", "🥬", "Lattuga", 30, "Quasi tutto l'anno", 25, "Gradisce un po' d'ombra nelle giornate calde." },
                    { "peperone", "Ortaggi", "#d38d59", "🫑", "Peperone", 60, "Primavera · estate", 40, "Scegli una posizione calda e riparata." },
                    { "piselli", "Ortaggi", "#89a67a", "🫛", "Piselli", 45, "Fine inverno · primavera", 10, "Prevedi una rete o un sostegno per i rampicanti." },
                    { "pomodoro", "Ortaggi", "#e87853", "🍅", "Pomodoro", 70, "Primavera · estate", 45, "Ama il sole e ha bisogno di un tutore." },
                    { "zucchina", "Ortaggi", "#8da968", "🥒", "Zucchina", 100, "Primavera · estate", 90, "Lascia spazio alle sue foglie larghe." }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Crops");
        }
    }
}
