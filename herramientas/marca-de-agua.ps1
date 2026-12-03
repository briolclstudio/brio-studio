# =========================================================
# BRIO_STUDIO — Marca de agua para los flyers del portafolio
#
# Toma los ORIGINALES (que se quedan en tu computador, sin tocar)
# y crea en herramientas\marcadas\ versiones para la web
# (luego optimizar-imagenes.mjs las pasa a WebP dentro de img/):
#   - más pequeñas (máx. 1200 px): sirven para ver, no para imprimir
#   - con "© BRIO_STUDIO" repetido en diagonal
#   - con una firma en la esquina
#
# Cómo usarlo (desde la carpeta del portafolio):
#   powershell -ExecutionPolicy Bypass -File herramientas\marca-de-agua.ps1
#   node herramientas\optimizar-imagenes.mjs
#
# Para agregar un flyer nuevo: súmalo a la lista $piezas de abajo.
# =========================================================

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing, System.IO.Compression.FileSystem

$raiz    = Split-Path $PSScriptRoot -Parent
$destino = Join-Path $PSScriptRoot 'marcadas'   # paso intermedio (no se sube a GitHub)
New-Item -ItemType Directory -Force $destino | Out-Null

# ---------- Configuración (variables) ----------
$ladoMaximo  = 1200                     # tamaño máximo en píxeles
$textoMarca  = '© BRIO_STUDIO'
$firma       = '© BRIO_STUDIO · Lucas Chavarro López · Uso exclusivo de portafolio'
$opacidad    = 38                       # 0–255: qué tan visible es la marca diagonal
$calidadJpg  = 92                       # alta: el WebP final se comprime después

# ---------- Lista de piezas (origen → archivo web) ----------
$piezas = @(
  @{ origen = 'Barberias\Barber King.png';                         salida = 'barber-king.jpg' },
  @{ origen = 'Fruteria tio rico\Fruteria tio rico (2).png';         salida = 'fruteria-1.jpg' },
  @{ origen = 'Fruteria tio rico\Copia de Fruteria tio rico (1).png';salida = 'fruteria-2.jpg' },
  @{ origen = 'Ropa\1.png';                                         salida = 'ropa-1.jpg' },
  @{ origen = '1.png';                                              salida = 'black-burger.jpg' }
)
# Las 14 páginas del brand book de VIPER se leen directo del .zip
$zipViper = Join-Path $raiz 'Brand Book (2).zip'

# ---------- Funciones ----------
$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$parametros = New-Object Drawing.Imaging.EncoderParameters 1
$parametros.Param[0] = New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality, [long]$calidadJpg)

function Get-Fuente([float]$tam, [Drawing.FontStyle]$estilo = 'Regular') {
  foreach ($nombre in 'Bodoni MT', 'Georgia', 'Times New Roman') {
    $f = New-Object Drawing.Font($nombre, $tam, $estilo, [Drawing.GraphicsUnit]::Pixel)
    if ($f.Name -eq $nombre) { return $f }
  }
  return New-Object Drawing.Font('Arial', $tam, $estilo, [Drawing.GraphicsUnit]::Pixel)
}

function Save-Protegida([Drawing.Image]$imagen, [string]$archivoSalida) {
  # 1) Reducir tamaño
  $escala = [Math]::Min([double]1.0, [double]$ladoMaximo / [Math]::Max($imagen.Width, $imagen.Height))
  $w = [int]($imagen.Width * $escala); $h = [int]($imagen.Height * $escala)
  $lienzo = New-Object Drawing.Bitmap $w, $h
  $g = [Drawing.Graphics]::FromImage($lienzo)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([Drawing.Color]::Black)
  $g.DrawImage($imagen, 0, 0, $w, $h)

  # 2) Marca diagonal repetida (bucle de filas y columnas)
  $tamMarca = [Math]::Max(18, [int]($w / 14))
  $fuente = Get-Fuente $tamMarca
  $medida = $g.MeasureString($textoMarca, $fuente)
  $pasoX = $medida.Width + $tamMarca * 1.6
  $pasoY = $medida.Height * 2.6
  $claro  = New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb($opacidad, 255, 255, 255))
  $oscuro = New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb([int]($opacidad * 0.8), 0, 0, 0))
  $estado = $g.Save()
  $g.TranslateTransform($w / 2, $h / 2)
  $g.RotateTransform(-30)
  $diagonal = [Math]::Sqrt($w * $w + $h * $h)
  $fila = 0
  for ($y = -$diagonal; $y -lt $diagonal; $y += $pasoY) {
    $desfase = if ($fila % 2) { $pasoX / 2 } else { 0 }   # filas alternadas, como ladrillos
    for ($x = -$diagonal; $x -lt $diagonal; $x += $pasoX) {
      # sombra oscura + texto claro: se ve tanto en fondos claros como oscuros
      $g.DrawString($textoMarca, $fuente, $oscuro, [float]($x + $desfase + 1.5), [float]($y + 1.5))
      $g.DrawString($textoMarca, $fuente, $claro,  [float]($x + $desfase), [float]$y)
    }
    $fila++
  }
  $g.Restore($estado)

  # 3) Firma en la esquina inferior, sobre una franja oscura
  $tamFirma = [Math]::Max(11, [int]($w / 60))
  $fuenteFirma = Get-Fuente $tamFirma
  $mf = $g.MeasureString($firma, $fuenteFirma)
  $margen = [int]($tamFirma * 0.8)
  $fx = $w - $mf.Width - $margen * 2; $fy = $h - $mf.Height - $margen * 2
  $g.FillRectangle((New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(170, 0, 0, 0))), [float]$fx, [float]$fy, [float]($mf.Width + $margen * 2), [float]($mf.Height + $margen * 2))
  $g.DrawString($firma, $fuenteFirma, (New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(230, 255, 255, 255))), [float]($fx + $margen), [float]($fy + $margen))

  # 4) Guardar
  $ruta = Join-Path $destino $archivoSalida
  $lienzo.Save($ruta, $codec, $parametros)
  $g.Dispose(); $lienzo.Dispose(); $fuente.Dispose(); $fuenteFirma.Dispose()
  "  ✓ {0}  {1}x{2}  {3} KB" -f $archivoSalida, $w, $h, [int]((Get-Item $ruta).Length / 1KB)
}

# ---------- Proceso ----------
"Flyers:"
foreach ($p in $piezas) {
  $origen = Join-Path $raiz $p.origen
  if (-not (Test-Path $origen)) { "  ✗ No encontré $($p.origen)"; continue }   # condicional: avisa y sigue
  $img = [Drawing.Image]::FromFile($origen)
  Save-Protegida $img $p.salida
  $img.Dispose()
}

if (Test-Path $zipViper) {
  "Brand book VIPER:"
  $zip = [IO.Compression.ZipFile]::OpenRead($zipViper)
  for ($i = 1; $i -le 14; $i++) {
    $entrada = $zip.GetEntry("$i.jpg")
    if ($null -eq $entrada) { "  ✗ Falta $i.jpg en el zip"; continue }
    $flujo = $entrada.Open()
    $memoria = New-Object IO.MemoryStream
    $flujo.CopyTo($memoria); $flujo.Dispose()
    $img = [Drawing.Image]::FromStream($memoria)
    Save-Protegida $img "viper-$i.jpg"
    $img.Dispose(); $memoria.Dispose()
  }
  $zip.Dispose()
} else {
  "  ✗ No encontré el zip del brand book de VIPER"
}
"Listo."
