using System.Diagnostics;
using System.Net.Http.Json;
using System.Text.Json;
using vehicle_desktop.Models;

namespace vehicle_desktop;

public partial class MainForm : Form
{

    // Sesuaikan port dan prefix URL dengan server Express.js Anda 
    private static readonly HttpClient _httpClient = new HttpClient
    {
        BaseAddress = new Uri("http://localhost:3000/api/")
    };

    // Menjembatani camelCase (Node.js) dengan PascalCase (C#) 
    private static readonly JsonSerializerOptions _jsonOptions =
        new JsonSerializerOptions(JsonSerializerDefaults.Web);

    // Menyimpan ID kendaraan yang sedang dipilih pada tabel (0 = mode tambah baru) 
    private int _selectedVehicleId = 0;

    public MainForm()
    {
        InitializeComponent();
    }

    private async Task LoadVehiclesAsync()
    {
        try
        {
            btnRefresh.Enabled = false;
            btnRefresh.Text = "Memuat...";

            Debug.WriteLine("========== API REQUEST ==========");
            Debug.WriteLine("GET: " + _httpClient.BaseAddress + "vehicles");

            var response = await _httpClient.GetFromJsonAsync<ApiResponse<List<Vehicle>>>("vehicles/all", _jsonOptions);

            // Log hasil response
            Debug.WriteLine("========== API RESPONSE ==========");
            Debug.WriteLine($"Message: {response?.Message}");
            Debug.WriteLine($"Total Data: {response?.Data?.Count ?? 0}");

            if (response?.Data != null)
            {
                foreach (var vehicle in response.Data)
                {
                    Debug.WriteLine(
                        $"ID: {vehicle.Id} | " +
                        $"Plate: {vehicle.PlateNumber} | " +
                        $"Brand: {vehicle.Brand} | " +
                        $"Model: {vehicle.Model} | " +
                        $"Status: {vehicle.Status}"
                    );
                }
            }

            dgvVehicles.DataSource = response?.Data ?? new List<Vehicle>();
        }
        catch (HttpRequestException ex)
        {
            MessageBox.Show(
            $"Gagal terhubung ke server REST API.\nPastikan server Express berjalan.\nDetail: {ex.Message}",
            "Koneksi Gagal",
            MessageBoxButtons.OK,
            MessageBoxIcon.Error
        );
        }
        finally
        {
            btnRefresh.Enabled = true;
            btnRefresh.Text = "Refresh Data";
        }
    }

    private async void MainForm_Load(object sender, EventArgs e)
    {
        if (cmbStatus.Items.Count > 0) cmbStatus.SelectedIndex = 0;

        await LoadVehiclesAsync();
    }

    private async void dgvVehicles_CellClick(object sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;

        if (dgvVehicles.Rows[e.RowIndex].DataBoundItem is Vehicle rowItem)
        {
            try
            {
                var response = await _httpClient.GetFromJsonAsync<ApiResponse<Vehicle>>(
                    $"vehicles/single/{rowItem.Id}",
                    _jsonOptions
                );

                var detail = response?.Data;
                if (detail != null)
                {
                    _selectedVehicleId = detail.Id;

                    // Perbarui Panel Pratinjau Detail di samping (Kanan Atas)
                    lblDetailId.Text = $"ID Unit: {detail.Id}";
                    lblDetailPlate.Text = $"Nomor Polisi: {detail.PlateNumber}";
                    lblDetailBrandModel.Text = $"Kendaraan: {detail.Brand} {detail.Model}";
                    LblDetailStatus.Text = $"Status: {detail.Status.ToUpper()}";
                    lblDetailImage.Text = $"Image Path: {detail.ImagePath ?? "(Tidak ada gambar)"}";

                    using var stream = await _httpClient.GetStreamAsync("http://localhost:3000" + detail.ImagePath);

                    using var image = Image.FromStream(stream);

                    pcbUnit.Image = new Bitmap(image);


                    // Isi Formulir Input di bawahnya untuk persiapan Update / Delete
                    txtPlateNumber.Text = detail.PlateNumber;
                    txtBrand.Text = detail.Brand;
                    txtModel.Text = detail.Model;
                    cmbStatus.SelectedItem = detail.Status;
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Gagal mengambil detail kendaraan: {ex.Message}", "Error");
            }
        }
    }
}
