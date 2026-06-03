import { useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import { Gauge } from "@mui/x-charts/Gauge";
import { PieChart } from "@mui/x-charts/PieChart";
import { DataGrid } from "@mui/x-data-grid";
import PrintIcon from "@mui/icons-material/Print";
import BarChartIcon from "@mui/icons-material/BarChart";
import PieChartIcon from "@mui/icons-material/PieChart";
import SpeedIcon from "@mui/icons-material/Speed";
import TableChartIcon from "@mui/icons-material/TableChart";

const columns = [
  { field: "id", headerName: "ID", width: 90 },
  { field: "firstName", headerName: "First name", width: 150, editable: true },
  { field: "lastName", headerName: "Last name", width: 150, editable: true },
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 110,
    editable: true,
  },
  {
    field: "fullName",
    headerName: "Full name",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ""} ${row.lastName || ""}`,
  },
];

const rows = [
  { id: 1, lastName: "Alvarez", firstName: "Julian", age: 15 },
  { id: 2, lastName: "Chen", firstName: "Sophia", age: 28 },
  { id: 3, lastName: "Kowalski", firstName: "Leo", age: 42 },
  { id: 4, lastName: "Popova", firstName: "Mia", age: 25 },
  { id: 5, lastName: "Tanaka", firstName: "Chloe", age: null },
  { id: 6, lastName: "Dubois", firstName: null, age: 136 },
  { id: 7, lastName: "Silva", firstName: "Isabella ", age: 40 },
  { id: 8, lastName: "Carter", firstName: "Rossini", age: 22 },
  { id: 9, lastName: "Jordan", firstName: "Maxwell", age: 68 },
];

const statCards = [
  { label: "Total Generated", value: "89", color: "#1565c0", bg: "#e3f2fd" },
  { label: "Total Completed", value: "71", color: "#2e7d32", bg: "#e8f5e9" },
  { label: "Completion Rate", value: "78%", color: "#e65100", bg: "#fff3e0" },
  { label: "Pending Reports", value: "18", color: "#6a1b9a", bg: "#f3e5f5" },
];

// Bar chart SVG built manually so it renders in the print window
const buildBarChartSVG = () => {
  const months = ["January", "February", "March", "April"];
  const generated = [18, 24, 20, 27];
  const completed = [12, 19, 17, 23];
  const maxVal = 30;
  const chartH = 180;
  const chartW = 520;
  const barW = 28;
  const gap = 10;
  const groupW = barW * 2 + gap + 24;
  const padL = 40;
  const padB = 40;

  const bars = months
    .map((month, i) => {
      const x = padL + i * groupW;
      const gH = (generated[i] / maxVal) * chartH;
      const cH = (completed[i] / maxVal) * chartH;
      return `
      <rect x="${x}" y="${chartH - gH + 10}" width="${barW}" height="${gH}" fill="#1976d2" rx="2"/>
      <rect x="${x + barW + gap}" y="${chartH - cH + 10}" width="${barW}" height="${cH}" fill="#ed6c02" rx="2"/>
      <text x="${x + barW}" y="${chartH + padB - 4}" text-anchor="middle" font-size="11" fill="#555">${month.slice(0, 3)}</text>
    `;
    })
    .join("");

  // y-axis labels
  const yLabels = [0, 10, 20, 30]
    .map((v) => {
      const y = chartH - (v / maxVal) * chartH + 10;
      return `<text x="32" y="${y + 4}" text-anchor="end" font-size="10" fill="#888">${v}</text>
            <line x1="38" y1="${y}" x2="${chartW - 10}" y2="${y}" stroke="#eee" stroke-width="1"/>`;
    })
    .join("");

  return `
    <svg width="${chartW}" height="${chartH + padB + 10}" xmlns="http://www.w3.org/2000/svg">
      ${yLabels}
      ${bars}
      <!-- Legend -->
      <rect x="${padL}" y="${chartH + padB - 2}" width="12" height="12" fill="#1976d2" rx="2"/>
      <text x="${padL + 16}" y="${chartH + padB + 9}" font-size="11" fill="#444">Generated</text>
      <rect x="${padL + 90}" y="${chartH + padB - 2}" width="12" height="12" fill="#ed6c02" rx="2"/>
      <text x="${padL + 106}" y="${chartH + padB + 9}" font-size="11" fill="#444">Completed</text>
    </svg>
  `;
};

// Pie chart SVG built manually
const buildPieChartSVG = () => {
  const data = [
    { value: 14, label: "Sales", color: "#1976d2" },
    { value: 10, label: "Users", color: "#9c27b0" },
    { value: 8, label: "Inventory", color: "#ed6c02" },
    { value: 6, label: "Finance", color: "#2e7d32" },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = 100;
  const cy = 100;
  const r = 80;
  let startAngle = -Math.PI / 2;
  const slices = data
    .map((d) => {
      const angle = (d.value / total) * 2 * Math.PI;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      startAngle += angle;
      const x2 = cx + r * Math.cos(startAngle);
      const y2 = cy + r * Math.sin(startAngle);
      const large = angle > Math.PI ? 1 : 0;
      return `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z" fill="${d.color}"/>`;
    })
    .join("");

  const legend = data
    .map(
      (d, i) => `
    <rect x="210" y="${20 + i * 26}" width="14" height="14" fill="${d.color}" rx="2"/>
    <text x="230" y="${32 + i * 26}" font-size="12" fill="#444">${d.label} (${d.value})</text>
  `,
    )
    .join("");

  return `
    <svg width="340" height="200" xmlns="http://www.w3.org/2000/svg">
      ${slices}
      <circle cx="${cx}" cy="${cy}" r="36" fill="white"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#333">${total}</text>
      ${legend}
    </svg>
  `;
};

// Gauge SVG built manually
const buildGaugeSVG = (value) => {
  const pct = value / 100;
  const r = 70;
  const cx = 100;
  const cy = 100;
  const startAngle = Math.PI;
  const endAngle = startAngle + pct * Math.PI;
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);
  const color = value >= 80 ? "#2e7d32" : value >= 60 ? "#ed6c02" : "#d32f2f";
  return `
    <svg width="200" height="120" xmlns="http://www.w3.org/2000/svg">
      <path d="M${cx - r},${cy} A${r},${r} 0 0,1 ${cx + r},${cy}" fill="none" stroke="#e0e0e0" stroke-width="16" stroke-linecap="round"/>
      <path d="M${x1},${y1} A${r},${r} 0 ${pct > 0.5 ? 1 : 0},1 ${x2},${y2}" fill="none" stroke="${color}" stroke-width="16" stroke-linecap="round"/>
      <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="26" font-weight="700" fill="${color}">${value}%</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#888">Completion Rate</text>
    </svg>
  `;
};

// Table HTML built manually
const buildTableHTML = () => {
  const headers = ["ID", "First Name", "Last Name", "Age", "Full Name"];
  const headerRow = headers.map((h) => `<th>${h}</th>`).join("");
  const dataRows = rows
    .map(
      (r, i) => `
    <tr style="background:${i % 2 === 0 ? "#f9fafb" : "#fff"}">
      <td>${r.id}</td>
      <td>${r.firstName ?? "—"}</td>
      <td>${r.lastName ?? "—"}</td>
      <td>${r.age ?? "—"}</td>
      <td>${[r.firstName, r.lastName].filter(Boolean).join(" ")}</td>
    </tr>
  `,
    )
    .join("");
  return `
    <table>
      <thead><tr>${headerRow}</tr></thead>
      <tbody>${dataRows}</tbody>
    </table>
  `;
};

const ReportsPage = () => {
  const printRef = useRef(null);

  const handlePrint = () => {
    const exportedAt = new Intl.DateTimeFormat("en-US", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date());

    const printWindow = window.open("", "_blank", "width=1200,height=900");
    if (!printWindow) {
      alert(
        "Pop-up was blocked. Please allow pop-ups for this site and try again.",
      );
      return;
    }

    printWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Reports Summary</title>
  <style>
    @page { size: A4; margin: 14mm 16mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
      background: #fff;
      color: #1a1a2e;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* ── Cover ── */
    .cover {
      background: linear-gradient(135deg, #1565c0 0%, #0d47a1 55%, #1a237e 100%);
      color: #fff;
      padding: 28px 32px 24px;
      border-radius: 0 0 14px 14px;
      margin-bottom: 24px;
    }
    .cover-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
    .cover h1 { font-size: 28px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 4px; }
    .cover .sub { font-size: 13px; opacity: 0.82; line-height: 1.5; max-width: 500px; }
    .cover .badge {
      background: rgba(255,255,255,0.18);
      border: 1px solid rgba(255,255,255,0.35);
      border-radius: 20px;
      padding: 4px 14px;
      font-size: 12px;
      white-space: nowrap;
    }
    .cover .meta {
      font-size: 11.5px;
      opacity: 0.72;
      border-top: 1px solid rgba(255,255,255,0.2);
      padding-top: 10px;
    }

    /* ── Stat row ── */
    .stat-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 22px; }
    .stat-card { border-radius: 10px; padding: 14px 16px; border: 1px solid #e8eaf6; }
    .stat-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.8px; color: #757575; margin-bottom: 4px; }
    .stat-value { font-size: 26px; font-weight: 700; line-height: 1.1; }

    /* ── Section card ── */
    .section { border: 1px solid #e0e0e0; border-radius: 10px; padding: 18px 20px; margin-bottom: 16px; break-inside: avoid; page-break-inside: avoid; }
    .section-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .section-title { font-size: 15px; font-weight: 700; color: #1a1a2e; }
    .section-desc { font-size: 12px; color: #78909c; margin-bottom: 14px; line-height: 1.5; }

    /* ── Two-column row ── */
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }

    /* ── Table ── */
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    thead tr { background: #1565c0; color: #fff; }
    th { padding: 9px 12px; text-align: left; font-weight: 600; font-size: 12px; }
    td { padding: 8px 12px; border-bottom: 1px solid #f0f0f0; }

    /* ── Footer ── */
    .footer {
      margin-top: 24px;
      padding-top: 10px;
      border-top: 1px solid #e0e0e0;
      font-size: 11px;
      color: #9e9e9e;
      display: flex;
      justify-content: space-between;
    }

    /* ── Chart centering ── */
    .chart-center { display: flex; justify-content: center; }

    /* ── Gauge row ── */
    .gauge-row { display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 8px; }
    .gauge-chips { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
    .chip {
      border: 1px solid #bdbdbd;
      border-radius: 16px;
      padding: 3px 12px;
      font-size: 11.5px;
      color: #555;
    }
    .chip-warning { background: #fff3e0; border-color: #ffb74d; color: #e65100; }
  </style>
</head>
<body>

<!-- Cover -->
<div class="cover">
  <div class="cover-top">
    <div>
      <h1>Reports Summary</h1>
      <p class="sub">Analytics overview for generated reports, category breakdown, and current completion performance.</p>
    </div>
    <span class="badge">Laboratory 5</span>
  </div>
  <div class="meta">Prepared on ${exportedAt} &nbsp;·&nbsp; Confidential — Internal Use Only</div>
</div>

<!-- Stat cards -->
<div class="stat-row">
  <div class="stat-card" style="background:#e3f2fd;">
    <div class="stat-label">Total Generated</div>
    <div class="stat-value" style="color:#1565c0;">89</div>
  </div>
  <div class="stat-card" style="background:#e8f5e9;">
    <div class="stat-label">Total Completed</div>
    <div class="stat-value" style="color:#2e7d32;">71</div>
  </div>
  <div class="stat-card" style="background:#fff3e0;">
    <div class="stat-label">Completion Rate</div>
    <div class="stat-value" style="color:#e65100;">78%</div>
  </div>
  <div class="stat-card" style="background:#f3e5f5;">
    <div class="stat-label">Pending Reports</div>
    <div class="stat-value" style="color:#6a1b9a;">18</div>
  </div>
</div>

<!-- Bar chart -->
<div class="section">
  <div class="section-head">
    <span style="font-size:18px;">📊</span>
    <span class="section-title">Monthly Report Output</span>
  </div>
  <p class="section-desc">Compares how many reports were generated vs. completed across the last four months.</p>
  <div class="chart-center">${buildBarChartSVG()}</div>
</div>

<!-- Pie + Gauge -->
<div class="two-col">
  <div class="section" style="margin-bottom:0;">
    <div class="section-head">
      <span style="font-size:18px;">🥧</span>
      <span class="section-title">Report Category Share</span>
    </div>
    <p class="section-desc">Distribution of report requests by category for the current reporting period.</p>
    <div class="chart-center">${buildPieChartSVG()}</div>
  </div>

  <div class="section" style="margin-bottom:0;">
    <div class="section-head">
      <span style="font-size:18px;">⚡</span>
      <span class="section-title">Completion Rate</span>
    </div>
    <p class="section-desc">Current percentage of reports completed on time based on the latest reporting cycle.</p>
    <div class="gauge-row">
      ${buildGaugeSVG(78)}
      <div class="gauge-chips">
        <span class="chip">Target: 80%</span>
        <span class="chip chip-warning">Current: 78%</span>
      </div>
    </div>
  </div>
</div>

<!-- Table -->
<div class="section" style="margin-top:16px;">
  <div class="section-head">
    <span style="font-size:18px;">📋</span>
    <span class="section-title">Report Records</span>
  </div>
  <p class="section-desc">Full list of report entries with names and age data.</p>
  ${buildTableHTML()}
</div>

<!-- Footer -->
<div class="footer">
  <span>Reports Summary — Generated by ReportsPage · Laboratory 5</span>
  <span>${exportedAt}</span>
</div>

</body>
</html>`);

    printWindow.document.close();
    printWindow.focus();
    // Small delay so content renders before print dialog opens
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  return (
    <Box>
      {/* Page header */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" gutterBottom>
            Reports
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Analytics overview showing generated reports, category breakdown,
            and current completion performance.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          <Button variant="contained">Generate</Button>
          <Button
            variant="outlined"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
          >
            Export PDF
          </Button>
          <Button variant="outlined">Filter</Button>
        </Stack>
      </Stack>

      {/* Summary stat cards (on-screen) */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 4 }}
        flexWrap="wrap"
        useFlexGap
      >
        {statCards.map((s) => (
          <Card
            key={s.label}
            sx={{
              flex: 1,
              minWidth: 150,
              background: s.bg,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <CardContent>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ textTransform: "uppercase", letterSpacing: 1 }}
              >
                {s.label}
              </Typography>
              <Typography variant="h4" sx={{ color: s.color, fontWeight: 700 }}>
                {s.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>

      {/* On-screen charts (these use MUI/React rendering — only for display) */}
      <Stack ref={printRef} spacing={3}>
        <Card>
          <CardContent>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 0.5 }}
            >
              <BarChartIcon color="primary" fontSize="small" />
              <Typography variant="h6">Monthly Report Output</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Compares how many reports were generated vs. completed across the
              last four months.
            </Typography>
            <BarChart
              series={[
                { data: [18, 24, 20, 27], label: "Generated" },
                { data: [12, 19, 17, 23], label: "Completed" },
              ]}
              height={300}
              xAxis={[
                {
                  data: ["January", "February", "March", "April"],
                  scaleType: "band",
                  label: "Months",
                },
              ]}
            />
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 0.5 }}
              >
                <PieChartIcon color="secondary" fontSize="small" />
                <Typography variant="h6">Report Category Share</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Distribution of report requests by category for the current
                reporting period.
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <PieChart
                  series={[
                    {
                      data: [
                        { id: 0, value: 14, label: "Sales" },
                        { id: 1, value: 10, label: "Users" },
                        { id: 2, value: 8, label: "Inventory" },
                        { id: 3, value: 6, label: "Finance" },
                      ],
                    },
                  ]}
                  width={280}
                  height={220}
                />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 0.5 }}
              >
                <SpeedIcon color="warning" fontSize="small" />
                <Typography variant="h6">Completion Rate</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Current percentage of reports completed on time based on the
                latest reporting cycle.
              </Typography>
              <Box
                sx={{
                  minHeight: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                <Gauge width={180} height={180} value={78} />
                <Stack
                  direction="row"
                  spacing={1}
                  flexWrap="wrap"
                  justifyContent="center"
                >
                  <Chip size="small" label="Target: 80%" variant="outlined" />
                  <Chip size="small" label="Current: 78%" color="warning" />
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Stack>

        <Card>
          <CardContent>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <TableChartIcon color="action" fontSize="small" />
              <Typography variant="h6">Report Records</Typography>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <DataGrid
              rows={rows}
              columns={columns}
              experimentalFeatures={{ newEditingApi: true }}
              initialState={{
                pagination: { paginationModel: { pageSize: 5 } },
              }}
              pageSizeOptions={[5]}
              checkboxSelection
              disableRowSelectionOnClick
            />
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default ReportsPage;
