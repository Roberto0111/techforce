"""Compare straight parallel microchannels with a cross-sectional Poisson solve.

Run: python microchannel.py --output microchannel.webp
Dependencies: numpy, scipy, matplotlib, pillow.
Inputs are illustrative. Lengths are in metres unless explicitly labelled.
"""
import argparse
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.colors import Normalize
from matplotlib.lines import Line2D
from matplotlib.cm import ScalarMappable
from scipy.sparse import diags, eye, kron
from scipy.sparse.linalg import spsolve

ARRAY_WIDTH = 3e-3
HEIGHT = 200e-6
RIB = 100e-6
LENGTH = 20e-3
VISCOSITY = 1e-3
DENSITY = 1000.0
FLOW = 10e-6 / 60  # 10 mL/min
MAX_DP = 8e3
COUNTS = (6, 10, 15)


def channel_case(count, step):
    """Solve minus mu times Laplacian(u) = G for a prescribed total flow."""
    # A half rib closes each outer edge of the N repeated pitch cells.
    width = ARRAY_WIDTH / count - RIB
    ny = round(width / step) + 1
    nz = round(HEIGHT / step) + 1
    y = np.linspace(-width / 2, width / 2, ny)
    z = np.linspace(-HEIGHT / 2, HEIGHT / 2, nz)
    dy, dz = y[1] - y[0], z[1] - z[0]

    def negative_second_derivative(n, delta):
        return diags([-1, 2, -1], [-1, 0, 1], shape=(n, n)) / delta**2

    operator = VISCOSITY * (
        kron(eye(nz - 2), negative_second_derivative(ny - 2, dy))
        + kron(negative_second_derivative(nz - 2, dz), eye(ny - 2))
    )
    unit_gradient_field = np.zeros((nz, ny))
    unit_gradient_field[1:-1, 1:-1] = spsolve(
        operator.tocsr(), np.ones((nz - 2) * (ny - 2))
    ).reshape(nz - 2, ny - 2)
    # The wall nodes have zero speed, making tensor trapezoid integration a sum.
    conductance = unit_gradient_field.sum() * dy * dz
    gradient = FLOW / (count * conductance)
    velocity = gradient * unit_gradient_field
    pressure_drop = gradient * LENGTH
    area = count * 2 * (width + HEIGHT) * LENGTH
    hydraulic_diameter = 2 * width * HEIGHT / (width + HEIGHT)
    mean = FLOW / (count * width * HEIGHT)
    reynolds = DENSITY * mean * hydraulic_diameter / VISCOSITY

    # Independent fully developed rectangular-duct conductance series.
    long_side, short_side = max(width, HEIGHT), min(width, HEIGHT)
    odd = np.arange(1, 300, 2, dtype=float)
    correction = 1 - 192 * short_side / (np.pi**5 * long_side) * np.sum(
        np.tanh(odd * np.pi * long_side / (2 * short_side)) / odd**5
    )
    exact_conductance = long_side * short_side**3 / (12 * VISCOSITY) * correction
    exact_dp = LENGTH * FLOW / (count * exact_conductance)
    relative_error = abs(pressure_drop / exact_dp - 1)
    assert np.isclose(count * velocity.sum() * dy * dz, FLOW, rtol=1e-12, atol=1e-20)
    return dict(count=count, width=width, y=y, z=z, velocity=velocity, dp=pressure_drop,
                exact_dp=exact_dp, relative_error=relative_error, area=area, re=reynolds)


def make_figure(cases, output):
    plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11,
                         "text.color": "#162e33", "axes.labelcolor": "#162e33"})
    fig = plt.figure(figsize=(12, 8), dpi=128, facecolor="white")
    fig.text(.065, .918, "Microchannel layout screening", size=25, weight="bold")
    fig.text(.066, .869, "Fully developed water flow  /  Rectangular channel cross-sections",
             size=13, color="#476369")
    fig.add_artist(Line2D([.065, .94], [.838, .838], transform=fig.transFigure,
                          color="#c2d0d1", linewidth=1))
    centers = [.205, .505, .805]
    max_speed = max(c["velocity"].max() for c in cases)
    norm = Normalize(0, np.ceil(max_speed * 10) / 10)
    cmap = plt.get_cmap("viridis")
    for center, case in zip(centers, cases):
        fig.text(center, .767, f'{case["count"]} channels', ha="center", size=16, weight="bold")
        fig.text(center, .726, f'One passage: {case["width"]*1e6:.0f} × {HEIGHT*1e6:.0f} µm',
                 ha="center", size=11, color="#476369")
        ax = fig.add_axes([center - .139, .45, .278, .245])
        y, z, u = case["y"]*1e6, case["z"]*1e6, case["velocity"]
        ax.contourf(y, z, u, levels=np.linspace(0, norm.vmax, 80), cmap=cmap, norm=norm)
        ax.contour(y, z, u, levels=np.arange(.15, u.max(), .15),
                   colors="white", linewidths=.55, alpha=.68)
        ax.add_patch(plt.Rectangle((y[0], z[0]), np.ptp(y), np.ptp(z),
                                   fill=False, edgecolor="#263c4e", linewidth=1.1))
        ax.set(xlim=(-208, 208), ylim=(-107, 107), aspect="equal")
        ax.axis("off")
        fig.text(center, .424, f'Δp  {case["dp"]/1000:.2f} kPa', ha="center",
                 size=16, weight="bold", color="#162e33")
        fig.text(center, .383, f'Wetted area  {case["area"]*1e6:.0f} mm²',
                 ha="center", size=11.5, color="#476369")
    axbar = fig.add_axes([.31, .272, .60, .026])
    cb = fig.colorbar(ScalarMappable(norm=norm, cmap=cmap), cax=axbar,
                      orientation="horizontal", ticks=np.linspace(0, norm.vmax, 5))
    cb.outline.set_linewidth(.5)
    cb.ax.tick_params(labelsize=9, length=3)
    fig.text(.066, .277, "Axial velocity  [m/s]", size=13, weight="bold")
    fig.add_artist(Line2D([.065, .94], [.192, .192], transform=fig.transFigure,
                          color="#c2d0d1", linewidth=1))
    best = max((c for c in cases if c["dp"] <= MAX_DP), key=lambda c: c["area"])
    fig.text(.066, .134, f'{best["count"]} channels give the largest wetted area within the 8 kPa limit.',
             size=14, weight="bold")
    fig.text(.066, .086, "10 mL/min total flow   ·   20 mm passage length   ·   3 mm array width   ·   Equal flow split",
             size=10.5, color="#476369")
    fig.text(.066, .049, "The pressure budget covers the fully developed, straight-channel section.",
             size=10, color="#476369")
    fig.savefig(output, dpi=128, format="webp", pil_kwargs={"quality": 94, "method": 6})
    plt.close(fig)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path(__file__).with_suffix(".webp"))
    args = parser.parse_args()
    for spacing in [2.5e-6, 1.25e-6]:
        cases = [channel_case(n, spacing) for n in COUNTS]
        print(f"Grid step {spacing*1e6:.2f} µm")
        for c in cases:
            print(f'{c["count"]:2d} channels, Δp={c["dp"]:.3f} Pa, exact={c["exact_dp"]:.3f} Pa, '
                  f'error={c["relative_error"]:.4%}, peak speed={c["velocity"].max():.4f} m/s, '
                  f'wetted area={c["area"]*1e6:.2f} mm², Re={c["re"]:.2f}')
    assert max(c["relative_error"] for c in cases) < .001
    make_figure(cases, args.output)


if __name__ == "__main__":
    main()
