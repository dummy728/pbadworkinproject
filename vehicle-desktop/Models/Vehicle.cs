
using System.Text.Json.Serialization;

namespace vehicle_desktop.Models
{
    public class Vehicle
    {
        public int Id { get; set; }

        [JsonPropertyName("plate_number")]
        public string PlateNumber { get; set; } = string.Empty;

        public string Brand { get; set; } = string.Empty;

        public string Model { get; set; } = string.Empty;

        public string Status { get; set; } = string.Empty;

        [JsonPropertyName("officer_note")]
        public string? OfficerNote { get; set; }

        [JsonPropertyName("created_at")]
        public string? CreatedAt { get; set; }

        [JsonPropertyName("image_path")]
        public string? ImagePath { get; set; }
    }

    public class ApiResponse<T>
    {
        public string Message { get; set; } = string.Empty;

        public T? Data { get; set; }
    }
}
