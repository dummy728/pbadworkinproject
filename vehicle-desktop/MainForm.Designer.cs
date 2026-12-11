namespace vehicle_desktop;

partial class MainForm
{
    /// <summary>
    ///  Required designer variable.
    /// </summary>
    private System.ComponentModel.IContainer components = null;

    /// <summary>
    ///  Clean up any resources being used.
    /// </summary>
    /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
    protected override void Dispose(bool disposing)
    {
        if (disposing && (components != null))
        {
            components.Dispose();
        }
        base.Dispose(disposing);
    }

    #region Windows Form Designer generated code

    /// <summary>
    ///  Required method for Designer support - do not modify
    ///  the contents of this method with the code editor.
    /// </summary>
    private void InitializeComponent()
    {
        btnRefresh = new Button();
        dgvVehicles = new DataGridView();
        label1 = new Label();
        panel1 = new Panel();
        grpForm = new GroupBox();
        btnClear = new Button();
        btnDelete = new Button();
        btnUpdate = new Button();
        btnAdd = new Button();
        cmbStatus = new ComboBox();
        txtModel = new TextBox();
        txtBrand = new TextBox();
        txtPlateNumber = new TextBox();
        label6 = new Label();
        label5 = new Label();
        label4 = new Label();
        label3 = new Label();
        grpDetail = new GroupBox();
        lblDetailImage = new Label();
        LblDetailStatus = new Label();
        lblDetailBrandModel = new Label();
        lblDetailPlate = new Label();
        lblDetailId = new Label();
        label2 = new Label();
        pcbUnit = new PictureBox();
        groupBox1 = new GroupBox();
        lblVehicleTotal = new Label();
        ((System.ComponentModel.ISupportInitialize)dgvVehicles).BeginInit();
        panel1.SuspendLayout();
        grpForm.SuspendLayout();
        grpDetail.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)pcbUnit).BeginInit();
        groupBox1.SuspendLayout();
        SuspendLayout();
        // 
        // btnRefresh
        // 
        btnRefresh.Location = new Point(12, 12);
        btnRefresh.Name = "btnRefresh";
        btnRefresh.Size = new Size(75, 23);
        btnRefresh.TabIndex = 0;
        btnRefresh.Text = "Refresh Data";
        btnRefresh.UseVisualStyleBackColor = true;
        // 
        // dgvVehicles
        // 
        dgvVehicles.AllowUserToAddRows = false;
        dgvVehicles.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvVehicles.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.AutoSize;
        dgvVehicles.Location = new Point(6, 22);
        dgvVehicles.MultiSelect = false;
        dgvVehicles.Name = "dgvVehicles";
        dgvVehicles.ReadOnly = true;
        dgvVehicles.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvVehicles.Size = new Size(559, 298);
        dgvVehicles.TabIndex = 1;
        dgvVehicles.CellClick += dgvVehicles_CellClick;
        // 
        // label1
        // 
        label1.AutoSize = true;
        label1.Location = new Point(12, 38);
        label1.Name = "label1";
        label1.Size = new Size(115, 15);
        label1.TabIndex = 2;
        label1.Text = "Koneksi : Terhubung";
        // 
        // panel1
        // 
        panel1.Controls.Add(grpForm);
        panel1.Controls.Add(grpDetail);
        panel1.Controls.Add(groupBox1);
        panel1.Location = new Point(12, 56);
        panel1.Name = "panel1";
        panel1.Size = new Size(1010, 493);
        panel1.TabIndex = 3;
        // 
        // grpForm
        // 
        grpForm.Controls.Add(btnClear);
        grpForm.Controls.Add(btnDelete);
        grpForm.Controls.Add(btnUpdate);
        grpForm.Controls.Add(btnAdd);
        grpForm.Controls.Add(cmbStatus);
        grpForm.Controls.Add(txtModel);
        grpForm.Controls.Add(txtBrand);
        grpForm.Controls.Add(txtPlateNumber);
        grpForm.Controls.Add(label6);
        grpForm.Controls.Add(label5);
        grpForm.Controls.Add(label4);
        grpForm.Controls.Add(label3);
        grpForm.Location = new Point(593, 250);
        grpForm.Name = "grpForm";
        grpForm.Size = new Size(417, 221);
        grpForm.TabIndex = 4;
        grpForm.TabStop = false;
        grpForm.Text = "Kelola Kendaraan";
        // 
        // btnClear
        // 
        btnClear.Location = new Point(309, 192);
        btnClear.Name = "btnClear";
        btnClear.Size = new Size(93, 23);
        btnClear.TabIndex = 11;
        btnClear.Text = "Clear";
        btnClear.UseVisualStyleBackColor = true;
        // 
        // btnDelete
        // 
        btnDelete.Location = new Point(210, 192);
        btnDelete.Name = "btnDelete";
        btnDelete.Size = new Size(93, 23);
        btnDelete.TabIndex = 11;
        btnDelete.Text = "Delete";
        btnDelete.UseVisualStyleBackColor = true;
        // 
        // btnUpdate
        // 
        btnUpdate.Location = new Point(111, 192);
        btnUpdate.Name = "btnUpdate";
        btnUpdate.Size = new Size(93, 23);
        btnUpdate.TabIndex = 11;
        btnUpdate.Text = "Update";
        btnUpdate.UseVisualStyleBackColor = true;
        // 
        // btnAdd
        // 
        btnAdd.Location = new Point(12, 192);
        btnAdd.Name = "btnAdd";
        btnAdd.Size = new Size(93, 23);
        btnAdd.TabIndex = 11;
        btnAdd.Text = "Tambah Baru";
        btnAdd.UseVisualStyleBackColor = true;
        // 
        // cmbStatus
        // 
        cmbStatus.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbStatus.FormattingEnabled = true;
        cmbStatus.Items.AddRange(new object[] { "available", "rented", "maintenance" });
        cmbStatus.Location = new Point(98, 134);
        cmbStatus.Name = "cmbStatus";
        cmbStatus.Size = new Size(313, 23);
        cmbStatus.TabIndex = 10;
        // 
        // txtModel
        // 
        txtModel.Location = new Point(97, 94);
        txtModel.Name = "txtModel";
        txtModel.Size = new Size(314, 23);
        txtModel.TabIndex = 9;
        // 
        // txtBrand
        // 
        txtBrand.Location = new Point(97, 60);
        txtBrand.Name = "txtBrand";
        txtBrand.Size = new Size(314, 23);
        txtBrand.TabIndex = 8;
        // 
        // txtPlateNumber
        // 
        txtPlateNumber.Location = new Point(97, 25);
        txtPlateNumber.Name = "txtPlateNumber";
        txtPlateNumber.Size = new Size(314, 23);
        txtPlateNumber.TabIndex = 7;
        // 
        // label6
        // 
        label6.AutoSize = true;
        label6.Location = new Point(6, 130);
        label6.Name = "label6";
        label6.Size = new Size(48, 15);
        label6.TabIndex = 6;
        label6.Text = "Status : ";
        // 
        // label5
        // 
        label5.AutoSize = true;
        label5.Location = new Point(6, 94);
        label5.Name = "label5";
        label5.Size = new Size(50, 15);
        label5.TabIndex = 5;
        label5.Text = "Model : ";
        // 
        // label4
        // 
        label4.AutoSize = true;
        label4.Location = new Point(6, 60);
        label4.Name = "label4";
        label4.Size = new Size(49, 15);
        label4.TabIndex = 4;
        label4.Text = "Merek : ";
        // 
        // label3
        // 
        label3.AutoSize = true;
        label3.Location = new Point(6, 28);
        label3.Name = "label3";
        label3.Size = new Size(85, 15);
        label3.TabIndex = 3;
        label3.Text = "Nomor Polisi : ";
        // 
        // grpDetail
        // 
        grpDetail.Controls.Add(lblDetailImage);
        grpDetail.Controls.Add(LblDetailStatus);
        grpDetail.Controls.Add(lblDetailBrandModel);
        grpDetail.Controls.Add(lblDetailPlate);
        grpDetail.Controls.Add(lblDetailId);
        grpDetail.Controls.Add(label2);
        grpDetail.Controls.Add(pcbUnit);
        grpDetail.Location = new Point(590, 13);
        grpDetail.Name = "grpDetail";
        grpDetail.Size = new Size(417, 221);
        grpDetail.TabIndex = 3;
        grpDetail.TabStop = false;
        grpDetail.Text = "Pratinjau Detail Kendaraan";
        // 
        // lblDetailImage
        // 
        lblDetailImage.AutoSize = true;
        lblDetailImage.Location = new Point(190, 126);
        lblDetailImage.Name = "lblDetailImage";
        lblDetailImage.Size = new Size(81, 15);
        lblDetailImage.TabIndex = 9;
        lblDetailImage.Text = "Image Path : -";
        // 
        // LblDetailStatus
        // 
        LblDetailStatus.AutoSize = true;
        LblDetailStatus.Location = new Point(190, 101);
        LblDetailStatus.Name = "LblDetailStatus";
        LblDetailStatus.Size = new Size(53, 15);
        LblDetailStatus.TabIndex = 8;
        LblDetailStatus.Text = "Status : -";
        // 
        // lblDetailBrandModel
        // 
        lblDetailBrandModel.AutoSize = true;
        lblDetailBrandModel.Location = new Point(190, 73);
        lblDetailBrandModel.Name = "lblDetailBrandModel";
        lblDetailBrandModel.Size = new Size(77, 15);
        lblDetailBrandModel.TabIndex = 7;
        lblDetailBrandModel.Text = "Kendaraan : -";
        // 
        // lblDetailPlate
        // 
        lblDetailPlate.AutoSize = true;
        lblDetailPlate.Location = new Point(190, 48);
        lblDetailPlate.Name = "lblDetailPlate";
        lblDetailPlate.Size = new Size(90, 15);
        lblDetailPlate.TabIndex = 6;
        lblDetailPlate.Text = "Nomor Polisi : -";
        // 
        // lblDetailId
        // 
        lblDetailId.AutoSize = true;
        lblDetailId.Location = new Point(190, 22);
        lblDetailId.Name = "lblDetailId";
        lblDetailId.Size = new Size(57, 15);
        lblDetailId.TabIndex = 5;
        lblDetailId.Text = "ID Unit : -";
        // 
        // label2
        // 
        label2.AutoSize = true;
        label2.Location = new Point(63, 186);
        label2.Name = "label2";
        label2.Size = new Size(56, 15);
        label2.TabIndex = 4;
        label2.Text = "Foto Unit";
        // 
        // pcbUnit
        // 
        pcbUnit.BackgroundImageLayout = ImageLayout.None;
        pcbUnit.BorderStyle = BorderStyle.FixedSingle;
        pcbUnit.Cursor = Cursors.No;
        pcbUnit.Location = new Point(6, 22);
        pcbUnit.Name = "pcbUnit";
        pcbUnit.Size = new Size(178, 150);
        pcbUnit.SizeMode = PictureBoxSizeMode.Zoom;
        pcbUnit.TabIndex = 0;
        pcbUnit.TabStop = false;
        // 
        // groupBox1
        // 
        groupBox1.Controls.Add(dgvVehicles);
        groupBox1.Location = new Point(13, 13);
        groupBox1.Name = "groupBox1";
        groupBox1.Size = new Size(571, 336);
        groupBox1.TabIndex = 2;
        groupBox1.TabStop = false;
        groupBox1.Text = "Daftar Kendaraan";
        // 
        // lblVehicleTotal
        // 
        lblVehicleTotal.AutoSize = true;
        lblVehicleTotal.Location = new Point(12, 557);
        lblVehicleTotal.Name = "lblVehicleTotal";
        lblVehicleTotal.Size = new Size(115, 15);
        lblVehicleTotal.TabIndex = 2;
        lblVehicleTotal.Text = "Koneksi : Terhubung";
        // 
        // MainForm
        // 
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        ClientSize = new Size(1034, 581);
        Controls.Add(panel1);
        Controls.Add(lblVehicleTotal);
        Controls.Add(label1);
        Controls.Add(btnRefresh);
        Name = "MainForm";
        StartPosition = FormStartPosition.CenterScreen;
        Text = " ";
        Load += MainForm_Load;
        ((System.ComponentModel.ISupportInitialize)dgvVehicles).EndInit();
        panel1.ResumeLayout(false);
        grpForm.ResumeLayout(false);
        grpForm.PerformLayout();
        grpDetail.ResumeLayout(false);
        grpDetail.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)pcbUnit).EndInit();
        groupBox1.ResumeLayout(false);
        ResumeLayout(false);
        PerformLayout();
    }

    #endregion

    private Button btnRefresh;
    private DataGridView dgvVehicles;
    private Label label1;
    private Panel panel1;
    private GroupBox groupBox1;
    private GroupBox grpForm;
    private GroupBox grpDetail;
    private Label label2;
    private PictureBox pcbUnit;
    private Label lblDetailImage;
    private Label LblDetailStatus;
    private Label lblDetailBrandModel;
    private Label lblDetailPlate;
    private Label lblDetailId;
    private TextBox txtModel;
    private TextBox txtBrand;
    private TextBox txtPlateNumber;
    private Label label6;
    private Label label5;
    private Label label4;
    private Label label3;
    private ComboBox cmbStatus;
    private Button btnClear;
    private Button btnDelete;
    private Button btnUpdate;
    private Button btnAdd;
    private Label lblVehicleTotal;
}
