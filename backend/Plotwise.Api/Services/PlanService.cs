using System.Globalization;
using Microsoft.EntityFrameworkCore;
using Plotwise.Api.Data;
using Plotwise.Api.Models;

namespace Plotwise.Api.Services;

public sealed class PlanService(PlotwiseDbContext db)
{
    public async Task<PlantingPlan> CreateAsync(
        PlanRequest request,
        CancellationToken cancellationToken)
    {
        if (!double.IsFinite(request.WidthCm) || request.WidthCm is < 30 or > 2000)
        {
            throw new PlanValidationException("La larghezza deve essere compresa tra 0,3 e 20 metri.");
        }

        if (!double.IsFinite(request.LengthCm) || request.LengthCm is < 30 or > 2000)
        {
            throw new PlanValidationException("La lunghezza deve essere compresa tra 0,3 e 20 metri.");
        }

        if (request.CropIds is not { Length: > 0 and <= 8 })
        {
            throw new PlanValidationException("Scegli da 1 a 8 colture per creare il piano.");
        }

        if (request.CropIds.Distinct(StringComparer.Ordinal).Count() != request.CropIds.Length)
        {
            throw new PlanValidationException("La selezione contiene colture duplicate.");
        }

        var crops = await db.Crops
            .Where(crop => request.CropIds.Contains(crop.Id))
            .ToDictionaryAsync(crop => crop.Id, cancellationToken);

        if (crops.Count != request.CropIds.Length)
        {
            throw new PlanValidationException("Una o più colture selezionate non sono disponibili.");
        }

        var selectedCrops = request.CropIds.Select(id => crops[id]).ToArray();
        var totalRowSpace = selectedCrops.Sum(crop => crop.RowSpacingCm);
        if (totalRowSpace > request.LengthCm)
        {
            throw new PlanValidationException(
                $"Servono almeno {(totalRowSpace / 100d).ToString("F2", CultureInfo.InvariantCulture)} m di lunghezza per queste colture. Aumenta lo spazio o scegli meno varietà.");
        }

        var yCm = 0;
        var rows = selectedCrops.Select(crop =>
        {
            var row = new PlantingRow(
                crop.Id,
                crop.Name,
                crop.Emoji,
                crop.Color,
                crop.SpacingCm,
                crop.RowSpacingCm,
                (int)Math.Floor(request.WidthCm / crop.SpacingCm),
                yCm + crop.RowSpacingCm / 2d);
            yCm += crop.RowSpacingCm;
            return row;
        }).ToArray();

        return new PlantingPlan(
            request.WidthCm,
            request.LengthCm,
            request.WidthCm * request.LengthCm / 10_000,
            rows,
            rows.Sum(row => row.Plants));
    }
}

public sealed record PlanRequest(double WidthCm, double LengthCm, string[]? CropIds);

public sealed record PlantingRow(
    string CropId,
    string CropName,
    string Emoji,
    string Color,
    int SpacingCm,
    int RowSpacingCm,
    int Plants,
    double YCm);

public sealed record PlantingPlan(
    double WidthCm,
    double LengthCm,
    double AreaM2,
    IReadOnlyList<PlantingRow> Rows,
    int TotalPlants);

public sealed class PlanValidationException(string message) : Exception(message);
