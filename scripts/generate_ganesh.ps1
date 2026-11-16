Add-Type -AssemblyName System.Drawing

$size = 256
$bmp = New-Object System.Drawing.Bitmap $size, $size
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.Clear([System.Drawing.Color]::Transparent)

# Outer metallic gold circle ring
$rectOuter = New-Object System.Drawing.Rectangle 8, 8, ($size - 16), ($size - 16)
$goldPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 212, 175, 55)), 4
$g.DrawEllipse($goldPen, $rectOuter)

# Inner gold thin ring
$rectInner = New-Object System.Drawing.Rectangle 16, 16, ($size - 32), ($size - 32)
$innerPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(180, 197, 160, 89)), 2
$g.DrawEllipse($innerPen, $rectInner)

# Warm cream ivory background inside inner ring
$brushBg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(245, 255, 253, 249))
$g.FillEllipse($brushBg, $rectInner)

# Sacred traditional Ganesha motif in royal maroon #721B27
$maroonPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 114, 27, 39)), 5
$maroonPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$maroonPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

# Crown / Mukut at top
$mukutBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 212, 175, 55))
[System.Drawing.Point[]]$pts = @(
    (New-Object System.Drawing.Point 128, 48),
    (New-Object System.Drawing.Point 112, 72),
    (New-Object System.Drawing.Point 144, 72)
)
$g.FillPolygon($mukutBrush, $pts)

# Central red tilak dot on crown
$redBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 180, 20, 30))
$g.FillEllipse($redBrush, 124, 78, 8, 8)

# Ganesh Ears and Head (Graceful calligraphic curves)
# Right ear curve
$g.DrawBezier($maroonPen, 128, 76, 170, 78, 175, 120, 150, 136)
# Left ear curve
$g.DrawBezier($maroonPen, 128, 76, 86, 78, 81, 120, 106, 136)

# Trunk (Sond) curving gracefully to the left
$g.DrawBezier($maroonPen, 128, 92, 136, 125, 142, 160, 120, 182)
$g.DrawBezier($maroonPen, 120, 182, 102, 198, 85, 175, 96, 158)
$g.DrawBezier($maroonPen, 96, 158, 105, 148, 115, 156, 110, 164)

# Modak held in hand / trunk tip
$modakBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 212, 175, 55))
$g.FillEllipse($modakBrush, 88, 158, 14, 14)

# Auspicious eye & tilak
$eyeBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 114, 27, 39))
$g.FillEllipse($eyeBrush, 135, 105, 6, 6)

# Tusk (Dant)
$tuskPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 230, 210, 170)), 3
$g.DrawLine($tuskPen, 142, 128, 152, 132)

$bmp.Save("public/assets/ganesh-symbol.png", [System.Drawing.Imaging.ImageFormat]::Png)
if (-not (Test-Path "src/assets")) {
    New-Item -ItemType Directory -Path "src/assets" | Out-Null
}
$bmp.Save("src/assets/ganesh-symbol.png", [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()
Write-Host "Created public/assets/ganesh-symbol.png and src/assets/ganesh-symbol.png cleanly"
