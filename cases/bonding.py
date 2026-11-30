"""Predict cooldown bow of a free, perfectly bonded silicon/glass coupon.

Run: python bonding.py [path/to/bonding.webp]
Requires: numpy, matplotlib, pillow (with WebP support).
The model uses equibiaxial, linear thermoelastic classical laminate theory.
Positive bow is toward the silicon side relative to the coupon edge plane.
"""
from pathlib import Path
import argparse
import numpy as np
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from matplotlib.patches import Circle
from PIL import Image

RADIUS_M = 10e-3
DELTA_T_K = 25 - 105
SILICON_CTE = 2.9e-6
GLASS_CTES_PPM = (3.1, 3.5, 4.0)
BOW_LIMIT_UM = 3.0
INK = "#18323d"
MUTED = "#49616b"


def solve_bond(glass_cte_ppm, delta_t=DELTA_T_K):
    """Return axial strain gradient (1/m) for vanishing membrane force and moment."""
    bounds = (-400e-6, 0.0, 300e-6)  # positive z toward glass
    modulus = np.array([180.5e9, 80.0e9])  # layer biaxial moduli, Pa
    alpha = np.array([SILICON_CTE, glass_cte_ppm * 1e-6])
    z0, z1 = np.array(bounds[:-1]), np.array(bounds[1:])
    thickness = z1 - z0
    first_moment = (z1**2 - z0**2) / 2
    second_moment = (z1**3 - z0**3) / 3
    a, b, d = (modulus @ v for v in (thickness, first_moment, second_moment))
    thermal_stress_scale = modulus * alpha * delta_t
    loads = [thermal_stress_scale @ thickness, thermal_stress_scale @ first_moment]
    strain, gradient = np.linalg.solve([[a, b], [b, d]], loads)

    # Integrate resultant force and moment independently at two Gauss points per layer.
    gauss = np.array([-1.0, 1.0]) / np.sqrt(3.)
    z = (z1 + z0)[:, None] / 2 + thickness[:, None] * gauss / 2
    stress = modulus[:, None] * (strain + gradient * z - alpha[:, None] * delta_t)
    assert abs(np.sum(stress * thickness[:, None] / 2)) < 1.e-7  # N/m
    assert abs(np.sum(stress * z * thickness[:, None] / 2)) < 1.e-10  # N
    return gradient


def bow_um(gradient_per_m, radius_m):
    return -0.5 * gradient_per_m * (RADIUS_M**2 - radius_m**2) * 1.e6


def render(destination):
    gradients = [solve_bond(a) for a in GLASS_CTES_PPM]
    centers = [bow_um(g, 0.) for g in gradients]
    assert abs(bow_um(solve_bond(2.9), 0.)) < 1.e-10
    assert abs(bow_um(solve_bond(3.5, delta_t=0.), 0.)) < 1.e-10
    for alpha, center in zip(GLASS_CTES_PPM, centers):
        print(f"Glass {alpha:.1f} ppm/K: center bow {center:.6f} µm toward Si")

    plt.rcParams.update({
        "font.family": "DejaVu Sans", "font.size": 11.5, "text.color": INK,
        "axes.labelcolor": INK, "xtick.color": MUTED, "ytick.color": MUTED,
        "axes.edgecolor": "#a2b1b5", "axes.unicode_minus": True
    })
    fig = plt.figure(figsize=(12, 8), dpi=128, facecolor="white")
    fig.text(.052, .92, "Post-bond thermal warpage", fontsize=27, weight="bold")
    fig.text(.054, .868, "Free Si–glass coupon after uniform cooldown from 105 °C to 25 °C",
             fontsize=15, color=MUTED)
    fig.add_artist(plt.Line2D([.054, .948], [.828, .828], transform=fig.transFigure, color="#b9c8c9"))
    fig.text(.054, .764, "Surface bow", fontsize=17, weight="bold")
    fig.text(.054, .726, "Plan view  ·  glass CTE 3.5 ppm/K", fontsize=12, color=MUTED)
    fig.text(.535, .764, "Diameter profiles", fontsize=17, weight="bold")
    fig.text(.535, .726, "Three candidate glass CTEs", fontsize=12, color=MUTED)

    field = fig.add_axes([.067, .271, .366, .423])
    field.set_aspect("equal")
    position = np.linspace(-10., 10., 351)
    x, y = np.meshgrid(position, position)
    r2 = x**2 + y**2
    values = np.ma.masked_where(r2 > 100, bow_um(gradients[1], np.sqrt(r2) * 1.e-3))
    cmap = LinearSegmentedColormap.from_list("bow",
        ["#153b65", "#0f7296", "#2aa8a5", "#9bc995", "#f7ce7b", "#e57e50", "#af3c40"])
    raster = field.pcolormesh(x, y, values, shading="auto", cmap=cmap, vmin=0, vmax=centers[1])
    field.add_patch(Circle((0., 0.), 10., fill=False, linewidth=0.9, edgecolor=INK))
    field.contour(x, y, values, levels=[1., 2., 3., 4.], colors="white",
                  linewidths=.8, alpha=.78)
    field.plot(0, 0, ".", ms=7, color="white")
    field.set_xlim(-10.35, 10.35)
    field.set_ylim(-10.35, 10.35)
    field.set_axis_off()

    cb_ax = fig.add_axes([.078, .236, .345, .017])
    colorbar = fig.colorbar(raster, cax=cb_ax, orientation="horizontal",
                            ticks=[0, 1, 2, 3, 4, centers[1]])
    colorbar.ax.set_xticklabels(["0", "1", "2", "3", "4", f"{centers[1]:.2f}"])
    colorbar.outline.set_visible(False)
    colorbar.ax.tick_params(labelsize=9.5, length=3)
    colorbar.set_label("Bow toward silicon (µm)", fontsize=11)

    profiles = fig.add_axes([.575, .296, .365, .377])
    colors = ("#166f74", "#3f679b", "#a84925")
    for alpha, gradient, center, color in zip(GLASS_CTES_PPM, gradients, centers, colors):
        values = bow_um(gradient, position * 1.e-3)
        profiles.plot(position, values, linewidth=2.3, color=color)
        profiles.plot(0., center, marker="o", ms=4.8, color=color)
        profiles.annotate(f"{alpha:.1f} ppm/K  ·  {center:.2f} µm", xy=(0., center),
                          xytext=(0, 6), textcoords="offset points", ha="center",
                          fontsize=9.8, weight="bold", color=color)
    profiles.axhline(BOW_LIMIT_UM, ls=(0, (3, 3)), color="#727f84", lw=1)
    profiles.text(-9.9, BOW_LIMIT_UM+.17, "3 µm target", fontsize=9, color=MUTED,
                  bbox={"edgecolor":"none","facecolor":"white","pad":.1})
    profiles.set(xticks=[-10,-5,0,5,10], yticks=[0,2,4,6,8], xlim=(-10,10),
                 ylim=(0,9.7), xlabel="Across diameter (mm)", ylabel="Bow toward silicon (µm)")
    profiles.grid(axis="y", color="#dce4e3", linewidth=.65)
    profiles.set_axisbelow(True)
    profiles.spines[["top","right"]].set_visible(False)
    profiles.tick_params(labelsize=10, length=3)
    fig.add_artist(plt.Line2D([.054, .948], [.126, .126], transform=fig.transFigure, color="#b9c8c9"))
    fig.text(.054, .084, "20 mm diameter  ·  400 µm silicon + 300 µm glass  ·  free edge",
             fontsize=11.5, weight="bold")
    fig.text(.054, .044, "Displacement is relative to the rim plane. The plan view shows the original footprint.",
             fontsize=10.8, color=MUTED)
    fig.canvas.draw()
    Image.fromarray(np.asarray(fig.canvas.buffer_rgba())).convert("RGB").save(
        destination, format="WEBP", quality=94, method=6)
    plt.close(fig)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, nargs="?", default=Path(__file__).with_suffix(".webp"))
    render(parser.parse_args().output)
