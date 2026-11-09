Add-Type -AssemblyName System.Drawing
$fullPath = (Get-Item "public/royal-frame.png").FullName
$bmp = [System.Drawing.Bitmap]::FromFile($fullPath)

Write-Host "Image size: $($bmp.Width) x $($bmp.Height)"

for ($y = 100; $y -lt 300; $y += 5) {
    $c = $bmp.GetPixel(223, $y)
    if ($c.R -gt 220 -and $c.G -gt 205 -and $c.B -gt 190) {
        Write-Host "Inside arch at center starts around y=$($y) : ($($c.R),$($c.G),$($c.B))"
        break
    }
}

Write-Host "Left chandelier check around x=65:"
for ($y = 200; $y -lt 400; $y += 20) {
    $c = $bmp.GetPixel(65, $y)
    Write-Host "y=$($y) : ($($c.R),$($c.G),$($c.B))"
}

$bmp.Dispose()

