Add-Type -AssemblyName System.Drawing
$fullPath = (Get-Item "public/royal-frame.png").FullName
$bmp = [System.Drawing.Bitmap]::FromFile($fullPath)

Write-Host "Checking bottom palace from y=480 to 740 at center x=223:"
for ($y = 480; $y -lt 740; $y += 10) {
    $c = $bmp.GetPixel(223, $y)
    Write-Host "y=$($y) : ($($c.R),$($c.G),$($c.B))"
}

$bmp.Dispose()

