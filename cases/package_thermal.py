"""Reproduce the TechForce package interface thickness sweep with HotSpot Example 2.

Requirements: git, make, a C compiler, Python with NumPy, Matplotlib and Pillow.
Build the reference solver separately, then run:
    git clone https://github.com/uvahotspot/HotSpot.git
    git -C HotSpot checkout f18831e48cef5d62580585cca0d7fab6c71bc3cc
    make -C HotSpot hotspot
    python package_thermal.py HotSpot
By default the script saves packaging.webp next to itself. --output selects a path.
The unmodified upstream example supplies the materials, floorplan and power trace.
"""
import argparse
from io import BytesIO
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import Normalize
from matplotlib.patches import Rectangle
import numpy as np
from PIL import Image

THICKNESSES_UM = (20, 50, 100)
GRID = 64


def calculate(root, thickness, directory):
    example = root / "examples" / "example2"
    output = directory / f"{thickness}.grid"
    subprocess.run([
        str(root / "hotspot"), "-c", "example.config", "-f", "ev6.flp",
        "-p", "gcc.ptrace", "-materials_file", "example.materials",
        "-model_type", "grid", "-grid_rows", str(GRID), "-grid_cols", str(GRID),
        "-t_interface", f"{thickness}e-6", "-grid_steady_file", str(output),
        "-steady_file", str(directory / f"{thickness}.steady")
    ], cwd=example, check=True)
    lines = output.read_text().splitlines()
    if lines[0].strip() != "Layer 0:" or lines[GRID**2 + 1].strip() != "Layer 1:":
        raise ValueError("Unexpected HotSpot grid layout")
    layer = np.loadtxt(lines[1:GRID**2 + 1])
    np.testing.assert_array_equal(layer[:, 0], np.arange(GRID**2))
    return layer[:, 1].reshape(GRID, GRID) - 273.15


def draw(fields, example, destination):
    blocks = np.loadtxt(example / "ev6.flp", usecols=(1, 2, 3, 4)) * 1000
    width = np.max(blocks[:, 0] + blocks[:, 2])
    height = np.max(blocks[:, 1] + blocks[:, 3])
    power = np.loadtxt(example / "gcc.ptrace", skiprows=1).sum(axis=1).mean()
    peaks = [field.max() for field in fields]
    print(f"Mean trace power: {power:.6f} W")
    for thickness, peak in zip(THICKNESSES_UM, peaks):
        print(f"TIM {thickness:3d} µm: peak silicon temperature {peak:.2f} °C")
    plt.rcParams.update({"font.family": "DejaVu Sans", "text.color": "#172b35",
                         "axes.labelcolor": "#344d56", "xtick.color": "#425966",
                         "ytick.color": "#425966", "axes.edgecolor": "#89999d"})
    fig = plt.figure(figsize=(12, 8), dpi=128, facecolor="white")
    fig.text(.055, .924, "Chip temperature vs. interface thickness", fontsize=25, weight="bold")
    fig.text(.057, .862, "Silicon die  /  thermal interface material (TIM)  /  aluminum spreader and sink",
             fontsize=12.6, color="#475e67")
    norm = Normalize(vmin=np.floor(min(field.min() for field in fields) / 5) * 5,
                     vmax=np.ceil(max(peaks) / 5) * 5)
    for i, (thickness, field, peak) in enumerate(zip(THICKNESSES_UM, fields, peaks)):
        ax = fig.add_axes([.064 + .312 * i, .355, .25, .375])
        im = ax.imshow(field, origin="upper", extent=(0, width, 0, height),
                       cmap="inferno", norm=norm, interpolation="nearest")
        for w, h, x, y in blocks:
            ax.add_patch(Rectangle((x, y), w, h, fill=False, lw=.35, edgecolor="white", alpha=.4))
        ax.set_title(f"{thickness} µm TIM", pad=12, size=16, weight="bold")
        ax.set_xticks([0, width/2, width], labels=["0", f"{width/2:g}", f"{width:g}"])
        ax.set_yticks([0, height/2, height], labels=["0", f"{height/2:g}", f"{height:g}"])
        ax.set_xlabel("x  (mm)")
        if i == 0:
            ax.set_ylabel("y  (mm)")
        fig.text(.189 + .312 * i, .266, f"Peak  {peak:.1f} °C", fontsize=15, ha="center", weight="bold")
    scale = fig.add_axes([.277, .164, .62, .021])
    fig.colorbar(im, cax=scale, orientation="horizontal", ticks=np.arange(norm.vmin, norm.vmax + 1, 10))
    fig.text(.057, .164, "Silicon temperature (°C)", fontsize=13, weight="bold")
    fig.text(.057, .066, f"HotSpot grid model  •  {GRID} × {GRID} cells per layer  •  {power:.2f} W mean input  •  45 °C ambient",
             fontsize=11.8, color="#435c66")
    with BytesIO() as data:
        fig.savefig(data, format="png", dpi=128)
        data.seek(0)
        Image.open(data).convert("RGB").save(destination, format="WEBP", lossless=True, method=6)
    plt.close(fig)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("hotspot", type=Path, help="Built HotSpot source tree")
    parser.add_argument("--output", type=Path, default=Path(__file__).with_name("packaging.webp"))
    args = parser.parse_args()
    root = args.hotspot.resolve()
    with TemporaryDirectory() as directory:
        fields = [calculate(root, t, Path(directory)) for t in THICKNESSES_UM]
    draw(fields, root / "examples" / "example2", args.output)


if __name__ == "__main__":
    main()
