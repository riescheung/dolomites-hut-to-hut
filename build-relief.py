"""Render the diagram's georeferenced relief from two Copernicus GLO-30 tiles.

Requires NumPy and Pillow. Pass the directory containing the COGs.
Source: https://copernicus-dem-30m.s3.amazonaws.com/readme.html
"""

from math import cos, radians, sin
from pathlib import Path
import sys

import numpy as np
from PIL import Image


# Match the projection and image extent in route-diagram.js.
width, height = 720, 930
north, west, units_per_degree = 46.726, 11.82, 2000
samples = 2
pixel_y = (np.arange(height * samples) + 0.5) / samples
pixel_x = (np.arange(width * samples) + 0.5) / samples
lat = north - pixel_y / units_per_degree
lon = west + pixel_x / (units_per_degree * cos(radians(46.49)))

tiles = Path(sys.argv[1])
elevation = np.empty((lat.size, lon.size), dtype=np.float32)
for east in (11, 12):
    use = (lon >= east) & (lon < east + 1)
    tile = f"Copernicus_DSM_COG_10_N46_00_E{east:03d}_00_DEM.tif"
    with Image.open(tiles / tile) as raster:
        grid = np.asarray(raster, dtype=np.float32)
    y = np.clip((47 - lat) * 3600 - 0.5, 0, grid.shape[0] - 1)
    x = np.clip((lon[use] - east) * 3600 - 0.5, 0, grid.shape[1] - 1)
    j, i = y.astype(int), x.astype(int)
    upper_y = np.minimum(j + 1, grid.shape[0] - 1)
    upper_x = np.minimum(i + 1, grid.shape[1] - 1)
    near = grid[j[:, None], i] * (1 - x + i) + grid[j[:, None], upper_x] * (x - i)
    far = grid[upper_y[:, None], i] * (1 - x + i) + grid[upper_y[:, None], upper_x] * (x - i)
    elevation[:, use] = near * (1 - y + j)[:, None] + far * (y - j)[:, None]

dy, dx = np.gradient(elevation, 111195 / (samples * units_per_degree))
length = np.sqrt(1 + dx ** 2 + dy ** 2)
altitude, azimuth = radians(37), radians(315)
light = (sin(altitude) - dx * sin(azimuth) * cos(altitude)
         + dy * cos(azimuth) * cos(altitude)) / length

# Warm limestone at elevation; muted greens in the valleys and across the basins.
heights = [400, 1100, 1700, 2150, 2650, 3350]
ramp = [(45, 63, 53), (56, 77, 63), (72, 91, 72), (103, 113, 88),
        (139, 133, 107), (171, 155, 130)]
color = np.stack([np.interp(elevation, heights, channel) for channel in zip(*ramp)], axis=-1)
shade = 0.54 + 0.69 * np.clip(light, -0.18, 1)
grade = np.hypot(dx, dy)
contour = np.abs((elevation + 125) % 250 - 125)
shade *= 1 - 0.13 * np.exp(-((contour / (3 + grade * 9)) ** 2))
image = Image.fromarray(np.clip(color * shade[..., None], 0, 255).astype(np.uint8))
image.save(Path(__file__).with_name("terrain-relief.webp"), "WEBP", quality=88, method=6)
