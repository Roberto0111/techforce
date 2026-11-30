"""Bonding machine crossbeam under an incremental central load.
Run: python -m pip install calfem-python==3.6.16 numpy matplotlib pillow
     python bending.py
Writes the WebP figure next to this script. SI units are used in the solve.
Reference: https://calfem-python-manual.readthedocs.io/en/latest/examples.html#exs-beam1
"""
from pathlib import Path

import calfem.core as cfc
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import Normalize, LinearSegmentedColormap
from matplotlib.cm import ScalarMappable
from matplotlib.patches import Polygon, Circle, Rectangle


def solve(span, width, height, wall, young, load, elements):
    """Solve 1D Euler–Bernoulli beam, positive displacement upward."""
    assert elements % 2 == 0, "The point load must coincide with a node"
    inertia = (width * height**3 - (width - 2*wall) * (height - 2*wall)**3) / 12
    nodes = np.linspace(0, span, elements+1)
    dofs = 2 * len(nodes)
    stiffness = np.zeros((dofs, dofs))
    force = np.zeros((dofs, 1))
    for e in range(elements):
        ids = 2*e + np.arange(4)
        stiffness[np.ix_(ids, ids)] += cfc.beam1e(nodes[e:e+2], [young, inertia])
    force[elements, 0] = -load
    # CALFEM numbers DOFs from one. Constrain only the two end translations.
    u, reactions = cfc.solveq(stiffness, force, np.array([1, dofs-1]))
    x, moment, v = [], [], []
    for e in range(elements):
        ex = nodes[e:e+2]
        forces, disp, xi = cfc.beam1s(ex, [young, inertia], u[2*e:2*e+4],
                                       nep=9)
        selection = slice(1, None) if e else slice(None)
        x.extend(nodes[e] + xi[selection, 0])
        moment.extend(forces[selection, 1])
        v.extend(disp[selection, 0])
    return np.array(x), np.array(moment), np.array(v), reactions[[0,-2],0], inertia


def make_figure(path):
    L, B, H, t = 1.0, 0.100, 0.080, 0.006
    E, P = 200e9, 500.0
    n = 20
    x, M, v, reactions, inertia = solve(L,B,H,t,E,P,n)
    exact_moment = 0.5 * P * np.minimum(x, L-x)
    z_support = np.minimum(x, L-x)
    exact_v = -P * z_support * (3*L**2-4*z_support**2) / (48*E*inertia)
    # Verify the entire numerical moment and deflection curves and both reactions.
    np.testing.assert_allclose(M, exact_moment, rtol=1e-8, atol=1e-6)
    np.testing.assert_allclose(v, exact_v, rtol=1e-8, atol=1e-12)
    np.testing.assert_allclose(reactions, [P/2, P/2], rtol=1e-8)
    sigma_peak = np.max(M) * H / (2 * inertia * 1e6)
    deflection = -np.min(v)*1e6
    x_mm = x*1e3
    z = np.linspace(-H/2, H/2, 61)
    stress = -np.outer(z, M) / (inertia*1e6)
    amplification = 800

    ink, secondary, line, copper = "#15313c","#47616c","#c4d0d3","#c5632c"
    colors = LinearSegmentedColormap.from_list("signed_stress",
                ["#164b92","#3886b6","#bedbe2","#f4f3ed","#f4cd9f","#dc7451","#a53338"])
    norm=Normalize(-sigma_peak,sigma_peak)
    plt.rcParams.update({"font.family":"DejaVu Sans", "font.size":11,
                         "text.color":ink, "axes.labelcolor":secondary,
                         "xtick.color":secondary, "ytick.color":secondary})
    fig=plt.figure(figsize=(12,8),dpi=128,facecolor="white")
    fig.text(.060,.931,"Crossbeam bending stress",fontsize=26,weight="bold")
    fig.text(.061,.887,"Bonding-machine gantry  ·  Simply supported steel box section",fontsize=14,color=secondary)
    fig.add_artist(plt.Line2D([.06,.94],[.858,.858],transform=fig.transFigure,color=line,lw=.8))

    fig.text(.064,.802,"Longitudinal stress in the side wall",fontsize=14,weight="bold")
    fig.text(.064,.770,"Centreline deflection enlarged 800×",fontsize=11,color=secondary)
    ax=fig.add_axes([.06,.472,.585,.296])
    center_mm = v * 1e3 * amplification
    X,Y=np.meshgrid(x_mm,z*1000)
    ax.pcolormesh(X,Y+center_mm,stress,shading="gouraud",cmap=colors,norm=norm,rasterized=True)
    for offset in [-40,40]:
        ax.plot(x_mm,center_mm+offset,color=ink,lw=.8)
    ax.plot(x_mm,center_mm,color=secondary,ls=(0,(4,3)),lw=.65)
    for location in [0,1000]:
        ax.plot([location,location],[-40,40],color=ink,lw=.8)
        ax.add_patch(Polygon([[location,-41],[location-14,-60],[location+14,-60]],
                             fc="white",ec=ink,lw=1))
    ax.plot([-18,18],[-64,-64],color=ink,lw=1)
    for xx in [991,1009]:
        ax.add_patch(Circle((xx,-64),3,fc="white",ec=ink,lw=.8))
    ax.plot([982,1018],[-70,-70],color=ink,lw=1)
    ax.text(0,-85,"Pin",ha="center",fontsize=10)
    ax.text(1000,-85,"Roller",ha="center",fontsize=10)
    ax.annotate(f"{P:.0f} N",xy=(500,40+center_mm[len(x)//2]),
                xytext=(500,84),ha="center",va="bottom",fontsize=12,weight="bold",
                arrowprops=dict(arrowstyle="-|>",color=copper,lw=1.8,shrinkB=3,shrinkA=2))
    ax.set(xlim=(-48,1048),ylim=(-98,110)); ax.axis("off")

    fig.text(.690,.802,"Midspan section",fontsize=14,weight="bold")
    fig.text(.690,.770,"100 × 80 mm  ·  6 mm wall",fontsize=11,color=secondary)
    cross=fig.add_axes([.696,.511,.205,.217])
    yy,xx=np.mgrid[-40:40:241j,-50:50:301j]
    cross.imshow(-yy/40*sigma_peak,origin="lower",extent=(-50,50,-40,40),cmap=colors,norm=norm)
    cross.add_patch(Rectangle((-50,-40),100,80,fill=False,ec=ink,lw=1))
    cross.add_patch(Rectangle((-44,-34),88,68,fc="white",ec=ink,lw=.7))
    cross.plot([-56,56],[0,0],color=secondary,ls=(0,(3,3)),lw=.8)
    cross.set(xlim=(-57,57),ylim=(-50,50),aspect="equal");cross.axis("off")
    fig.text(.69,.482,r"Bending normal stress  $\sigma_x$  (MPa)",fontsize=11.5)
    cax=fig.add_axes([.691,.437,.250,.015])
    cbar=fig.colorbar(ScalarMappable(norm=norm,cmap=colors),cax=cax,
                      orientation="horizontal",ticks=[-sigma_peak,0,sigma_peak])
    cbar.ax.set_xticklabels([f"−{sigma_peak:.2f}","0",f"+{sigma_peak:.2f}"])
    cbar.ax.tick_params(labelsize=10,length=3);cbar.outline.set_visible(False)
    fig.text(.69,.370,"Compression",fontsize=10,color=secondary)
    fig.text(.940,.370,"Tension",fontsize=10,color=secondary,ha="right")

    fig.text(.064,.433,"Bending moment along the span",fontsize=14,weight="bold")
    m_ax=fig.add_axes([.114,.169,.510,.211])
    m_ax.fill_between(x_mm,0,M,color="#d5e8e7")
    m_ax.plot(x_mm,M,lw=2,color="#217a77")
    m_ax.plot([500],[np.max(M)],'o',color="#217a77",ms=5)
    m_ax.set(xlim=(0,1000),ylim=(0,144),xticks=[0,250,500,750,1000],
             yticks=[0,50,100,125],xlabel="Span position (mm)",ylabel="Moment (N·m)")
    m_ax.set_axisbelow(True);m_ax.grid(axis="y",color=line,lw=.6)
    for spine in ["top","right"]:m_ax.spines[spine].set_visible(False)
    for spine in ["left","bottom"]:m_ax.spines[spine].set_color(line)
    m_ax.tick_params(labelsize=10,length=3,color=line)
    fig.text(.69,.284,f"{np.max(M):.0f} N·m",fontsize=22,weight="bold")
    fig.text(.69,.247,"Peak bending moment",fontsize=11,color=secondary)
    fig.text(.69,.179,f"{deflection:.2f} µm",fontsize=22,weight="bold")
    fig.text(.69,.145,"Downward midspan deflection",fontsize=11,color=secondary)
    fig.add_artist(plt.Line2D([.06,.94],[.095,.095],transform=fig.transFigure,color=line,lw=.8))
    fig.text(.06,.049,f"CALFEM  ·  {n} Euler–Bernoulli beam elements  ·  E = {E/1e9:.0f} GPa  ·  Ideal supports, joint compliance omitted",fontsize=10.5,color=secondary)
    fig.savefig(path,format="webp",dpi=128,pil_kwargs={"quality":95,"method":6})
    plt.close(fig)
    print(f"I={inertia:.10g} m^4; reactions={reactions} N; Mmax={np.max(M):.9g} N m; "
          f"stress=+/-{sigma_peak:.8g} MPa; downward wmax={deflection:.8g} um.")


if __name__ == "__main__":
    make_figure(Path(__file__).with_name("bending.webp"))
