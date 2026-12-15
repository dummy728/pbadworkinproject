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
        DataGridViewCellStyle dataGridViewCellStyle1 = new DataGridViewCellStyle();
        DataGridViewCellStyle dataGridViewCellStyle2 = new DataGridViewCellStyle();
        DataGridViewCellStyle dataGridViewCellStyle3 = new DataGridViewCellStyle();
        pnlHeader = new Panel();
        lblAppSubtitle = new Label();
        lblAppTitle = new Label();
        btnRefresh = new Button();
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
        dgvVehicles = new DataGridView();
        pnlFooter = new Panel();
        lblVehicleTotal = new Label();
        pnlHeader.SuspendLayout();
        panel1.SuspendLayout();
        grpForm.SuspendLayout();
        grpDetail.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)pcbUnit).BeginInit();
        groupBox1.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvVehicles).BeginInit();
        pnlFooter.SuspendLayout();
        SuspendLayout();
        // 
        // pnlHeader
        // 
        pnlHeader.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        pnlHeader.BackColor = Color.FromArgb(15, 23, 42);
        pnlHeader.Controls.Add(lblAppSubtitle);
        pnlHeader.Controls.Add(lblAppTitle);
        pnlHeader.Controls.Add(btnRefresh);
        pnlHeader.Controls.Add(label1);
        pnlHeader.Location = new Point(0, 0);
        pnlHeader.Name = "pnlHeader";
        pnlHeader.Size = new Size(1100, 66);
        pnlHeader.TabIndex = 0;
        // 
        // lblAppSubtitle
        // 
        lblAppSubtitle.AutoSize = true;
        lblAppSubtitle.Font = new Font("Segoe UI", 8.5F);
        lblAppSubtitle.ForeColor = Color.FromArgb(148, 163, 184);
        lblAppSubtitle.Location = new Point(22, 38);
        lblAppSubtitle.Name = "lblAppSubtitle";
        lblAppSubtitle.Size = new Size(216, 15);
        lblAppSubtitle.TabIndex = 4;
        lblAppSubtitle.Text = "Dashboard Monitoring & Inventaris Unit";
        // 
        // lblAppTitle
        // 
        lblAppTitle.AutoSize = true;
        lblAppTitle.Font = new Font("Segoe UI", 13F, FontStyle.Bold);
        lblAppTitle.ForeColor = Color.White;
        lblAppTitle.Location = new Point(20, 12);
        lblAppTitle.Name = "lblAppTitle";
        lblAppTitle.Size = new Size(292, 25);
        lblAppTitle.TabIndex = 3;
        lblAppTitle.Text = "MANAJEMEN ARMADA KENDARAAN";
        // 
        // btnRefresh
        // 
        btnRefresh.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        btnRefresh.BackColor = Color.FromArgb(79, 70, 229);
        btnRefresh.Cursor = Cursors.Hand;
        btnRefresh.FlatAppearance.BorderSize = 0;
        btnRefresh.FlatAppearance.MouseOverBackColor = Color.FromArgb(67, 56, 202);
        btnRefresh.FlatStyle = FlatStyle.Flat;
        btnRefresh.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        btnRefresh.ForeColor = Color.White;
        btnRefresh.Location = new Point(946, 16);
        btnRefresh.Name = "btnRefresh";
        btnRefresh.Size = new Size(132, 34);
        btnRefresh.TabIndex = 0;
        btnRefresh.Text = "↻  Refresh Data";
        btnRefresh.UseVisualStyleBackColor = false;
        // 
        // label1
        // 
        label1.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        label1.AutoSize = true;
        label1.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        label1.ForeColor = Color.FromArgb(52, 211, 153);
        label1.Location = new Point(772, 24);
        label1.Name = "label1";
        label1.Size = new Size(146, 17);
        label1.TabIndex = 2;
        label1.Text = "●  Koneksi : Terhubung";
        // 
        // panel1
        // 
        panel1.Anchor = AnchorStyles.Top | AnchorStyles.Bottom | AnchorStyles.Left | AnchorStyles.Right;
        panel1.BackColor = Color.Transparent;
        panel1.Controls.Add(grpForm);
        panel1.Controls.Add(grpDetail);
        panel1.Controls.Add(groupBox1);
        panel1.Location = new Point(16, 78);
        panel1.Name = "panel1";
        panel1.Size = new Size(1068, 518);
        panel1.TabIndex = 3;
        // 
        // grpForm
        // 
        grpForm.Anchor = AnchorStyles.Top | AnchorStyles.Bottom | AnchorStyles.Right;
        grpForm.BackColor = Color.White;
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
        grpForm.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        grpForm.ForeColor = Color.FromArgb(30, 41, 59);
        grpForm.Location = new Point(624, 254);
        grpForm.Name = "grpForm";
        grpForm.Size = new Size(440, 260);
        grpForm.TabIndex = 4;
        grpForm.TabStop = false;
        grpForm.Text = "  Kelola Kendaraan  ";
        // 
        // btnClear
        // 
        btnClear.BackColor = Color.FromArgb(226, 232, 240);
        btnClear.Cursor = Cursors.Hand;
        btnClear.FlatAppearance.BorderSize = 0;
        btnClear.FlatAppearance.MouseOverBackColor = Color.FromArgb(203, 213, 225);
        btnClear.FlatStyle = FlatStyle.Flat;
        btnClear.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnClear.ForeColor = Color.FromArgb(51, 65, 85);
        btnClear.Location = new Point(332, 202);
        btnClear.Name = "btnClear";
        btnClear.Size = new Size(90, 36);
        btnClear.TabIndex = 14;
        btnClear.Text = "Clear";
        btnClear.UseVisualStyleBackColor = false;
        // 
        // btnDelete
        // 
        btnDelete.BackColor = Color.FromArgb(239, 68, 68);
        btnDelete.Cursor = Cursors.Hand;
        btnDelete.FlatAppearance.BorderSize = 0;
        btnDelete.FlatAppearance.MouseOverBackColor = Color.FromArgb(220, 38, 38);
        btnDelete.FlatStyle = FlatStyle.Flat;
        btnDelete.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnDelete.ForeColor = Color.White;
        btnDelete.Location = new Point(234, 202);
        btnDelete.Name = "btnDelete";
        btnDelete.Size = new Size(90, 36);
        btnDelete.TabIndex = 13;
        btnDelete.Text = "Delete";
        btnDelete.UseVisualStyleBackColor = false;
        // 
        // btnUpdate
        // 
        btnUpdate.BackColor = Color.FromArgb(59, 130, 246);
        btnUpdate.Cursor = Cursors.Hand;
        btnUpdate.FlatAppearance.BorderSize = 0;
        btnUpdate.FlatAppearance.MouseOverBackColor = Color.FromArgb(37, 99, 235);
        btnUpdate.FlatStyle = FlatStyle.Flat;
        btnUpdate.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnUpdate.ForeColor = Color.White;
        btnUpdate.Location = new Point(136, 202);
        btnUpdate.Name = "btnUpdate";
        btnUpdate.Size = new Size(90, 36);
        btnUpdate.TabIndex = 12;
        btnUpdate.Text = "Update";
        btnUpdate.UseVisualStyleBackColor = false;
        // 
        // btnAdd
        // 
        btnAdd.BackColor = Color.FromArgb(16, 185, 129);
        btnAdd.Cursor = Cursors.Hand;
        btnAdd.FlatAppearance.BorderSize = 0;
        btnAdd.FlatAppearance.MouseOverBackColor = Color.FromArgb(5, 150, 105);
        btnAdd.FlatStyle = FlatStyle.Flat;
        btnAdd.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnAdd.ForeColor = Color.White;
        btnAdd.Location = new Point(16, 202);
        btnAdd.Name = "btnAdd";
        btnAdd.Size = new Size(112, 36);
        btnAdd.TabIndex = 11;
        btnAdd.Text = "Tambah Baru";
        btnAdd.UseVisualStyleBackColor = false;
        // 
        // cmbStatus
        // 
        cmbStatus.BackColor = Color.FromArgb(248, 250, 252);
        cmbStatus.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbStatus.FlatStyle = FlatStyle.Flat;
        cmbStatus.Font = new Font("Segoe UI", 10F);
        cmbStatus.ForeColor = Color.FromArgb(15, 23, 42);
        cmbStatus.FormattingEnabled = true;
        cmbStatus.Items.AddRange(new object[] { "available", "rented", "maintenance" });
        cmbStatus.Location = new Point(122, 150);
        cmbStatus.Name = "cmbStatus";
        cmbStatus.Size = new Size(300, 25);
        cmbStatus.TabIndex = 10;
        // 
        // txtModel
        // 
        txtModel.BackColor = Color.FromArgb(248, 250, 252);
        txtModel.BorderStyle = BorderStyle.FixedSingle;
        txtModel.Font = new Font("Segoe UI", 10F);
        txtModel.ForeColor = Color.FromArgb(15, 23, 42);
        txtModel.Location = new Point(122, 111);
        txtModel.Name = "txtModel";
        txtModel.Size = new Size(300, 25);
        txtModel.TabIndex = 9;
        // 
        // txtBrand
        // 
        txtBrand.BackColor = Color.FromArgb(248, 250, 252);
        txtBrand.BorderStyle = BorderStyle.FixedSingle;
        txtBrand.Font = new Font("Segoe UI", 10F);
        txtBrand.ForeColor = Color.FromArgb(15, 23, 42);
        txtBrand.Location = new Point(122, 72);
        txtBrand.Name = "txtBrand";
        txtBrand.Size = new Size(300, 25);
        txtBrand.TabIndex = 8;
        // 
        // txtPlateNumber
        // 
        txtPlateNumber.BackColor = Color.FromArgb(248, 250, 252);
        txtPlateNumber.BorderStyle = BorderStyle.FixedSingle;
        txtPlateNumber.Font = new Font("Segoe UI", 10F);
        txtPlateNumber.ForeColor = Color.FromArgb(15, 23, 42);
        txtPlateNumber.Location = new Point(122, 33);
        txtPlateNumber.Name = "txtPlateNumber";
        txtPlateNumber.Size = new Size(300, 25);
        txtPlateNumber.TabIndex = 7;
        // 
        // label6
        // 
        label6.AutoSize = true;
        label6.Font = new Font("Segoe UI", 9.5F);
        label6.ForeColor = Color.FromArgb(71, 85, 105);
        label6.Location = new Point(16, 153);
        label6.Name = "label6";
        label6.Size = new Size(51, 17);
        label6.TabIndex = 6;
        label6.Text = "Status :";
        // 
        // label5
        // 
        label5.AutoSize = true;
        label5.Font = new Font("Segoe UI", 9.5F);
        label5.ForeColor = Color.FromArgb(71, 85, 105);
        label5.Location = new Point(16, 114);
        label5.Name = "label5";
        label5.Size = new Size(53, 17);
        label5.TabIndex = 5;
        label5.Text = "Model :";
        // 
        // label4
        // 
        label4.AutoSize = true;
        label4.Font = new Font("Segoe UI", 9.5F);
        label4.ForeColor = Color.FromArgb(71, 85, 105);
        label4.Location = new Point(16, 75);
        label4.Name = "label4";
        label4.Size = new Size(52, 17);
        label4.TabIndex = 4;
        label4.Text = "Merek :";
        // 
        // label3
        // 
        label3.AutoSize = true;
        label3.Font = new Font("Segoe UI", 9.5F);
        label3.ForeColor = Color.FromArgb(71, 85, 105);
        label3.Location = new Point(16, 36);
        label3.Name = "label3";
        label3.Size = new Size(92, 17);
        label3.TabIndex = 3;
        label3.Text = "Nomor Polisi :";
        // 
        // grpDetail
        // 
        grpDetail.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        grpDetail.BackColor = Color.White;
        grpDetail.Controls.Add(lblDetailImage);
        grpDetail.Controls.Add(LblDetailStatus);
        grpDetail.Controls.Add(lblDetailBrandModel);
        grpDetail.Controls.Add(lblDetailPlate);
        grpDetail.Controls.Add(lblDetailId);
        grpDetail.Controls.Add(label2);
        grpDetail.Controls.Add(pcbUnit);
        grpDetail.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        grpDetail.ForeColor = Color.FromArgb(30, 41, 59);
        grpDetail.Location = new Point(624, 4);
        grpDetail.Name = "grpDetail";
        grpDetail.Size = new Size(440, 238);
        grpDetail.TabIndex = 3;
        grpDetail.TabStop = false;
        grpDetail.Text = "  Pratinjau Detail Kendaraan  ";
        // 
        // lblDetailImage
        // 
        lblDetailImage.AutoSize = true;
        lblDetailImage.Font = new Font("Segoe UI", 8.5F);
        lblDetailImage.ForeColor = Color.FromArgb(100, 116, 139);
        lblDetailImage.Location = new Point(204, 148);
        lblDetailImage.MaximumSize = new Size(222, 50);
        lblDetailImage.Name = "lblDetailImage";
        lblDetailImage.Size = new Size(81, 15);
        lblDetailImage.TabIndex = 9;
        lblDetailImage.Text = "Image Path : -";
        // 
        // LblDetailStatus
        // 
        LblDetailStatus.AutoSize = true;
        LblDetailStatus.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        LblDetailStatus.ForeColor = Color.FromArgb(79, 70, 229);
        LblDetailStatus.Location = new Point(204, 118);
        LblDetailStatus.Name = "LblDetailStatus";
        LblDetailStatus.Size = new Size(60, 17);
        LblDetailStatus.TabIndex = 8;
        LblDetailStatus.Text = "Status : -";
        // 
        // lblDetailBrandModel
        // 
        lblDetailBrandModel.AutoSize = true;
        lblDetailBrandModel.Font = new Font("Segoe UI", 9.5F);
        lblDetailBrandModel.ForeColor = Color.FromArgb(51, 65, 85);
        lblDetailBrandModel.Location = new Point(204, 89);
        lblDetailBrandModel.Name = "lblDetailBrandModel";
        lblDetailBrandModel.Size = new Size(82, 17);
        lblDetailBrandModel.TabIndex = 7;
        lblDetailBrandModel.Text = "Kendaraan : -";
        // 
        // lblDetailPlate
        // 
        lblDetailPlate.AutoSize = true;
        lblDetailPlate.Font = new Font("Segoe UI", 10.5F, FontStyle.Bold);
        lblDetailPlate.ForeColor = Color.FromArgb(15, 23, 42);
        lblDetailPlate.Location = new Point(204, 59);
        lblDetailPlate.Name = "lblDetailPlate";
        lblDetailPlate.Size = new Size(112, 19);
        lblDetailPlate.TabIndex = 6;
        lblDetailPlate.Text = "Nomor Polisi : -";
        // 
        // lblDetailId
        // 
        lblDetailId.AutoSize = true;
        lblDetailId.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblDetailId.ForeColor = Color.FromArgb(100, 116, 139);
        lblDetailId.Location = new Point(204, 32);
        lblDetailId.Name = "lblDetailId";
        lblDetailId.Size = new Size(63, 15);
        lblDetailId.TabIndex = 5;
        lblDetailId.Text = "ID Unit : -";
        // 
        // label2
        // 
        label2.AutoSize = true;
        label2.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        label2.ForeColor = Color.FromArgb(100, 116, 139);
        label2.Location = new Point(73, 203);
        label2.Name = "label2";
        label2.Size = new Size(57, 15);
        label2.TabIndex = 4;
        label2.Text = "Foto Unit";
        // 
        // pcbUnit
        // 
        pcbUnit.BackColor = Color.FromArgb(241, 245, 249);
        pcbUnit.BackgroundImageLayout = ImageLayout.None;
        pcbUnit.BorderStyle = BorderStyle.FixedSingle;
        pcbUnit.Cursor = Cursors.Hand;
        pcbUnit.Location = new Point(14, 30);
        pcbUnit.Name = "pcbUnit";
        pcbUnit.Size = new Size(176, 165);
        pcbUnit.SizeMode = PictureBoxSizeMode.Zoom;
        pcbUnit.TabIndex = 0;
        pcbUnit.TabStop = false;
        // 
        // groupBox1
        // 
        groupBox1.Anchor = AnchorStyles.Top | AnchorStyles.Bottom | AnchorStyles.Left | AnchorStyles.Right;
        groupBox1.BackColor = Color.White;
        groupBox1.Controls.Add(dgvVehicles);
        groupBox1.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        groupBox1.ForeColor = Color.FromArgb(30, 41, 59);
        groupBox1.Location = new Point(4, 4);
        groupBox1.Name = "groupBox1";
        groupBox1.Size = new Size(608, 510);
        groupBox1.TabIndex = 2;
        groupBox1.TabStop = false;
        groupBox1.Text = "  Daftar Kendaraan  ";
        // 
        // dgvVehicles
        // 
        dgvVehicles.AllowUserToAddRows = false;
        dgvVehicles.AllowUserToDeleteRows = false;
        dgvVehicles.AllowUserToResizeRows = false;
        dataGridViewCellStyle1.BackColor = Color.FromArgb(248, 250, 252);
        dgvVehicles.AlternatingRowsDefaultCellStyle = dataGridViewCellStyle1;
        dgvVehicles.Anchor = AnchorStyles.Top | AnchorStyles.Bottom | AnchorStyles.Left | AnchorStyles.Right;
        dgvVehicles.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvVehicles.BackgroundColor = Color.White;
        dgvVehicles.BorderStyle = BorderStyle.None;
        dgvVehicles.CellBorderStyle = DataGridViewCellBorderStyle.SingleHorizontal;
        dgvVehicles.ColumnHeadersBorderStyle = DataGridViewHeaderBorderStyle.None;
        dataGridViewCellStyle2.Alignment = DataGridViewContentAlignment.MiddleLeft;
        dataGridViewCellStyle2.BackColor = Color.FromArgb(30, 41, 59);
        dataGridViewCellStyle2.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        dataGridViewCellStyle2.ForeColor = Color.White;
        dataGridViewCellStyle2.Padding = new Padding(8, 0, 8, 0);
        dataGridViewCellStyle2.SelectionBackColor = Color.FromArgb(30, 41, 59);
        dataGridViewCellStyle2.SelectionForeColor = Color.White;
        dataGridViewCellStyle2.WrapMode = DataGridViewTriState.True;
        dgvVehicles.ColumnHeadersDefaultCellStyle = dataGridViewCellStyle2;
        dgvVehicles.ColumnHeadersHeight = 40;
        dgvVehicles.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dataGridViewCellStyle3.Alignment = DataGridViewContentAlignment.MiddleLeft;
        dataGridViewCellStyle3.BackColor = Color.White;
        dataGridViewCellStyle3.Font = new Font("Segoe UI", 9.5F);
        dataGridViewCellStyle3.ForeColor = Color.FromArgb(51, 65, 85);
        dataGridViewCellStyle3.Padding = new Padding(8, 4, 8, 4);
        dataGridViewCellStyle3.SelectionBackColor = Color.FromArgb(224, 231, 255);
        dataGridViewCellStyle3.SelectionForeColor = Color.FromArgb(30, 27, 75);
        dataGridViewCellStyle3.WrapMode = DataGridViewTriState.False;
        dgvVehicles.DefaultCellStyle = dataGridViewCellStyle3;
        dgvVehicles.EnableHeadersVisualStyles = false;
        dgvVehicles.GridColor = Color.FromArgb(226, 232, 240);
        dgvVehicles.Location = new Point(12, 30);
        dgvVehicles.MultiSelect = false;
        dgvVehicles.Name = "dgvVehicles";
        dgvVehicles.ReadOnly = true;
        dgvVehicles.RowHeadersVisible = false;
        dgvVehicles.RowTemplate.Height = 36;
        dgvVehicles.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvVehicles.Size = new Size(584, 468);
        dgvVehicles.TabIndex = 1;
        dgvVehicles.CellClick += dgvVehicles_CellClick;
        // 
        // pnlFooter
        // 
        pnlFooter.Anchor = AnchorStyles.Bottom | AnchorStyles.Left | AnchorStyles.Right;
        pnlFooter.BackColor = Color.FromArgb(226, 232, 240);
        pnlFooter.Controls.Add(lblVehicleTotal);
        pnlFooter.Location = new Point(0, 606);
        pnlFooter.Name = "pnlFooter";
        pnlFooter.Size = new Size(1100, 34);
        pnlFooter.TabIndex = 4;
        // 
        // lblVehicleTotal
        // 
        lblVehicleTotal.AutoSize = true;
        lblVehicleTotal.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblVehicleTotal.ForeColor = Color.FromArgb(71, 85, 105);
        lblVehicleTotal.Location = new Point(20, 9);
        lblVehicleTotal.Name = "lblVehicleTotal";
        lblVehicleTotal.Size = new Size(124, 15);
        lblVehicleTotal.TabIndex = 2;
        lblVehicleTotal.Text = "Total Kendaraan : 0";
        // 
        // MainForm
        // 
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(241, 245, 249);
        ClientSize = new Size(1100, 640);
        Controls.Add(pnlFooter);
        Controls.Add(panel1);
        Controls.Add(pnlHeader);
        MinimumSize = new Size(960, 600);
        Name = "MainForm";
        StartPosition = FormStartPosition.CenterScreen;
        Text = "Vehicle Fleet Manager";
        Load += MainForm_Load;
        pnlHeader.ResumeLayout(false);
        pnlHeader.PerformLayout();
        panel1.ResumeLayout(false);
        grpForm.ResumeLayout(false);
        grpForm.PerformLayout();
        grpDetail.ResumeLayout(false);
        grpDetail.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)pcbUnit).EndInit();
        groupBox1.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)dgvVehicles).EndInit();
        pnlFooter.ResumeLayout(false);
        pnlFooter.PerformLayout();
        ResumeLayout(false);
    }

    #endregion

    private Panel pnlHeader;
    private Label lblAppTitle;
    private Label lblAppSubtitle;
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
    private Panel pnlFooter;
    private Label lblVehicleTotal;
}