/* Data from "Two Graphs of One Building: Space Syntax and Sequential
   Experience of the Berkeley City Club" (J. Song, HISTART 192G,
   Dec 2026): the 18 modelled first-floor spaces, Table 1, Table 2, Fig 1.1, Fig 1.2.
   x,y: room centre on img/plan.jpg (2048 x 1306, Morgan's drawing 680-2, June 1929).
   gx,gy: node position in the schematic graphs (Fig 1.1 / 1.2 layout). */
window.BCC = {
  rooms: {
    ROOT: { name: "Vestibule",            x: 935,  y: 985, gx: 397, gy: 727, deg: 1, depth: 0, total: 45, mean: 2.65, control: 0.167, vdeg: 1 },
    ML:   { name: "Main Lobby",           x: 925,  y: 880, gx: 397, gy: 561, deg: 6, depth: 1, total: 29, mean: 1.71, control: 3.23,  vdeg: 7 },
    BC:   { name: "Books / Committee",    x: 835,  y: 985, gx: 301, gy: 681, deg: 2, depth: 2, total: 43, mean: 2.53, control: 0.500, vdeg: 2 },
    N:    { name: "Notice",               x: 1005, y: 985, gx: 491, gy: 681, deg: 1, depth: 2, total: 45, mean: 2.65, control: 0.167, vdeg: 1 },
    GR:   { name: "General Reception",    x: 1165, y: 880, gx: 531, gy: 561, deg: 4, depth: 2, total: 39, mean: 2.29, control: 3.17,  vdeg: 3 },
    G:    { name: "Gallery",              x: 1000, y: 560, gx: 397, gy: 408, deg: 7, depth: 2, total: 31, mean: 1.82, control: 4.67,  vdeg: 5 },
    CRA:  { name: "Club Room A",          x: 640,  y: 895, gx: 243, gy: 561, deg: 3, depth: 2, total: 42, mean: 2.47, control: 1.67,  vdeg: 3 },
    O:    { name: "Office Subdivision",   x: 1160, y: 970, gx: 571, gy: 631, deg: 1, depth: 3, total: 55, mean: 3.24, control: 0.250, vdeg: 1 },
    MN:   { name: "Men's Lounge",         x: 1470, y: 915, gx: 661, gy: 631, deg: 1, depth: 3, total: 55, mean: 3.24, control: 0.250, vdeg: 0 },
    PLS:  { name: "Spectators' Gallery",  x: 1400, y: 828, gx: 657, gy: 528, deg: 1, depth: 3, total: 55, mean: 3.24, control: 0.250, vdeg: 1 },
    EC:   { name: "East Court",           x: 1160, y: 610, gx: 531, gy: 408, deg: 2, depth: 3, total: 46, mean: 2.71, control: 0.643, vdeg: 4 },
    LO:   { name: "Loggia",               x: 1150, y: 420, gx: 531, gy: 278, deg: 2, depth: 3, total: 46, mean: 2.71, control: 0.643, vdeg: 4 },
    DR:   { name: "Dressing Room",        x: 1160, y: 330, gx: 531, gy: 164, deg: 2, depth: 3, total: 45, mean: 2.65, control: 1.14,  vdeg: 2 },
    L1:   { name: "Lavatory 1",           x: 830,  y: 365, gx: 321, gy: 278, deg: 1, depth: 3, total: 47, mean: 2.76, control: 0.143, vdeg: 0 },
    L2:   { name: "Lavatory 2",           x: 905,  y: 330, gx: 321, gy: 208, deg: 1, depth: 3, total: 47, mean: 2.76, control: 0.143, vdeg: 0 },
    CRB:  { name: "Club Room B",          x: 870,  y: 575, gx: 311, gy: 408, deg: 1, depth: 3, total: 47, mean: 2.76, control: 0.143, vdeg: 1 },
    WC:   { name: "West Court",           x: 720,  y: 650, gx: 243, gy: 474, deg: 1, depth: 3, total: 58, mean: 3.41, control: 0.333, vdeg: 1 },
    PL:   { name: "Plunge Room (Pool)",   x: 1390, y: 500, gx: 657, gy: 278, deg: 1, depth: 4, total: 61, mean: 3.59, control: 0.500, vdeg: 2 }
  },
  /* Fig 1.1: a person can move directly between the two spaces. */
  walk: [
    ["ROOT","ML"],["ML","BC"],["ML","N"],["ML","GR"],["ML","G"],["ML","CRA"],
    ["CRA","BC"],["CRA","WC"],["G","CRB"],["G","EC"],["G","L1"],["G","L2"],
    ["G","LO"],["G","DR"],["EC","LO"],["DR","PL"],["GR","PLS"],["GR","O"],["GR","MN"]
  ],
  /* Fig 1.2: the principal activity area of one space is visible from the other.
     kind: door | window | open | clere (clerestory: light, air and sound, not sight). */
  see: [
    ["ROOT","ML","open"],["ML","G","open"],["ML","GR","open"],["ML","CRA","door"],
    ["ML","BC","window"],["ML","N","window"],["ML","EC","window"],["CRA","BC","door"],
    ["CRA","WC","window"],["G","CRB","door"],["G","EC","window"],["G","LO","window"],
    ["G","DR","clere"],["LO","DR","clere"],["LO","EC","window"],["LO","PL","window"],
    ["EC","GR","window"],["GR","O","door"],["PL","PLS","open"]
  ],
  depthColor: ["#b5739d", "#e4e4e4", "#d6e4f5", "#fdf1c8", "#735889"],
  photos: {
    "pool-gallery":  { src: "img/pool-gallery.jpg",  cap: "The Plunge Room from the Spectators' Gallery. Photo: Jacqueline Song." },
    "pool-historic": { src: "img/pool-historic.jpg", cap: "The pool, historic photograph, with the latticed skylights over the side lanes (Mesic 1931)." },
    "pool-use":      { src: "img/pool-use.jpg",      cap: "The springboard below the gallery, historic photograph of the pool in use." },
    "loggia-pool":   { src: "img/loggia-pool.jpg",   cap: "The Loggia's triple-arched window onto the pool, clear again since the 2017–18 restoration. Photo: Jacqueline Song." },
    "east-court-1":  { src: "img/east-court-1.jpg",  cap: "The East Court through the diamond-latticed windows. Photo: Jacqueline Song." },
    "east-court-2":  { src: "img/east-court-2.jpg",  cap: "The East Court. Photo: Jacqueline Song." },
    "west-court-1":  { src: "img/west-court-1.jpg",  cap: "The West Court, glimpsed from its threshold. Photo: Jacqueline Song." },
    "west-court-2":  { src: "img/west-court-2.jpg",  cap: "The West Court. Photo: Jacqueline Song." }
  }
};

/* Breadth-first search over an edge list: shortest path between two rooms. */
window.BCC.path = function (edges, a, b) {
  const adj = {};
  for (const [u, v] of edges) { (adj[u] ||= []).push(v); (adj[v] ||= []).push(u); }
  const prev = { [a]: null }, q = [a];
  while (q.length) {
    const u = q.shift();
    if (u === b) break;
    for (const v of adj[u] || []) if (!(v in prev)) { prev[v] = u; q.push(v); }
  }
  if (!(b in prev)) return null;
  const out = [];
  for (let n = b; n !== null; n = prev[n]) out.unshift(n);
  return out;
};
window.BCC.seeEdges = window.BCC.see.filter(e => e[2] !== "clere").map(e => [e[0], e[1]]);
window.BCC.neighbors = function (edges, a) {
  return edges.filter(e => e[0] === a || e[1] === a).map(e => e[0] === a ? e[1] : e[0]);
};
