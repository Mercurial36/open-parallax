# Open Parallax

Explore 4 to 32 dimensions in two ways. Walk through a curved space as a three-dimensional observer, or examine a polytope from the outside.

## Run locally

Download the repository with **Code → Download ZIP**, extract it, and open **index.html** in a modern browser. Both modes run offline in one file. No build step or server is needed.

Use **Dimensions** in the top bar to select a dimension. Switch between **Inside manifold** and **Polytopes** there. The viewing guide changes with the mode.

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

With Node.js installed, run `node test.cjs` from the repository root to check polytope counts, edge lengths, rotations and sections. Node.js is optional for viewing the app.
