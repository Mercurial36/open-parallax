# Open Parallax

Explore geometry through ten interactive experiments, a first-person manifold viewer and a polytope explorer.

## Run locally

Download the repository with **Code → Download ZIP**, extract it, and open **index.html** in a modern browser. All three modes run offline in one file. No build step or server is needed.

The app opens in **Lab**. In **Inside manifold** and **Polytopes**, use **Dimensions** in the top bar to select 4D through 32D. The viewing guide changes with the mode.

## Geometry Lab

Open the **Lab** tab. Choose an experiment beside the diagram or below it on small screens. Press **Play** to run it, or move the slider to inspect a particular moment. Drag a 3D diagram to orbit it. Each experiment uses the dimension shown in its heading.

| Experiment | What to look for |
| --- | --- |
| Dimensional prison | Compare the XYZ projection with the X–W path. The point passes the wall at a different W. |
| Chirality reversal | A half-turn in XW reverses the orientation of a three-dimensional tripod. |
| Unknot a trefoil | A fourth coordinate separates strands that appear to cross in three dimensions. |
| Hypersphere transit | A 3D section grows from a point, shrinks and disappears. |
| Double rotation | Two independent plane rotations can leave only the origin fixed. |
| Toroidal universe | A single beacon appears along multiple sight lines in a flat three-torus. |
| Parallel transport | An arrow follows a spherical triangle and returns rotated by 90°. |
| Volume concentration | Compare the volume inside a radius with the fraction in an outer shell, up to 1,000 dimensions. |
| Unroll a cylinder | Switch between the intrinsic map and the 3D embedding. Bending changes the chord length and preserves surface distances. |
| Variable curvature | Trace a meridian across a surface whose Gaussian curvature changes sign. |

The trefoil experiment uses an ideal curve. Its starting polar angle is 2t, its radius is 0.78 + 0.28 cos(3t), and its height is 0.32 sin(3t). First W rises to sin(t). During the change of height to cos(t), equal XY coordinates can occur only for distinct parameters separated by π. Their W values differ except when sin(t) vanishes, where their radii differ. Next the ZW pair uniquely identifies the parameter as XY changes to (sin(t), 0). Finally XZ identifies the parameter while W returns to zero.

The surface experiments use a two-dimensional metric. The variable-curvature profile uses numerical integration for its displayed height and an analytic expression for its curvature. The torus shows paths up to 3.5 periods long.

## Inside Manifold

Start in 5D spherical space. From Home, press **+15°** three times. An amber landmark enters the view as the forward direction turns toward W. Press **Home** and try **Travel**. After a straight journey of 2π units on the unit sphere, the home distance returns to zero.

| Control | Action |
| --- | --- |
| Drag or arrow keys | Look around |
| W A S D | Move forward, left, back or right |
| R / F | Rise or descend |
| Q / E | Turn forward toward either sign of the selected extra axis |
| Travel / Home | Move continuously or return to the starting frame |

The scene supports spherical, Euclidean and hyperbolic spaces of constant sectional curvature +1, 0 and −1. The observer carries an orthonormal frame. Rays follow geodesics in the span of the three viewing directions and intersect geodesic spheres. Moving parallel-transports the frame. Turning into an extra direction changes the 3D space the observer can access.

This is one model of higher-dimensional vision. Shading and the grid are visual aids. The spherical renderer traces up to half a great circle. Hyperbolic travel stops six units from home to limit numerical error.

## Polytopes

Choose a regular polytope and switch between perspective, parallel projection and a section at a fixed final coordinate. Drag to orbit the 3D camera. Choose two axes and adjust the angle or press **Play** to rotate the object. **Spread** mixes extra axes into the visible directions.

All six convex regular 4-polytopes are available in 4D. Simplices and cross-polytopes extend to 32D. Hypercubes stop at 10D because the vertex count doubles with every added dimension. Sections above 4D still require projection to fit into 3D.

## Geometry checks

With Node.js installed, run `node test.cjs` from the repository root to check polytope counts, edge lengths, rotations, sections and selected Lab calculations. Node.js is optional for viewing the app.
