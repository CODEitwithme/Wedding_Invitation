Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::FromFile("public/royal-frame.png")
Write-Host "Width: $($bmp.Width), Height: $($bmp.Height)"

# Sample colors at various points
Write-Host "Top-left outer (x=5, y=5): $($bmp.GetPixel(5,5).ToString())"
Write-Host "Center top velvet (x=223, y=50): $($bmp.GetPixel(223,50).ToString())"
Write-Host "Center inside arch (x=223, y=250): $($bmp.GetPixel(223,250).ToString())"
Write-Host "Center middle blank (x=223, y=400): $($bmp.GetPixel(223,400).ToString())"
Write-Host "Center middle blank (x=223, y=450): $($bmp.GetPixel(223,450).ToString())"
Write-Host "Left border at y=400 (x=5): $($bmp.GetPixel(5,400).ToString())"
Write-Host "Left border at y=400 (x=15): $($bmp.GetPixel(15,400).ToString())"
Write-Host "Left border at y=400 (x=30): $($bmp.GetPixel(30,400).ToString())"
Write-Host "Left border at y=400 (x=45): $($bmp.GetPixel(45,400).ToString())"
Write-Host "Right border at y=400 (x=400): $($bmp.GetPixel(400,400).ToString())"
Write-Host "Right border at y=400 (x=415): $($bmp.GetPixel(415,400).ToString())"
Write-Host "Right border at y=400 (x=430): $($bmp.GetPixel(430,400).ToString())"
Write-Host "Right border at y=400 (x=440): $($bmp.GetPixel(440,400).ToString())"
$bmp.Dispose()

