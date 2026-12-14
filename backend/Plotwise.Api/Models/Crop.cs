namespace Plotwise.Api.Models;

public sealed class Crop
{
    public required string Id { get; set; }
    public required string Name { get; set; }
    public required string Category { get; set; }
    public required string Emoji { get; set; }
    public int SpacingCm { get; set; }
    public int RowSpacingCm { get; set; }
    public required string Color { get; set; }
    public required string Season { get; set; }
    public required string Tip { get; set; }
}
