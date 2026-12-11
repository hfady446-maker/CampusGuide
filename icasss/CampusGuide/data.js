const places = [
  ...["A","C","M","S","U"].map(id => ({ id, name: "Building " + id, type: "Building", about: "" })),
  ...["1","2","5","10"].map(n => ({ id: "G" + n, name: "Gate " + n, type: "Gate", about: "Campus gate" })),
  { id: "Food", name: "Food Court", type: "Facility", about: "Campus food court" }
];
const spots = { A:[65,22], C:[66,68], M:[45,16], S:[25,25], U:[20,69], G1:[10,8], G2:[88,8], G5:[10,91], G10:[85,91], Food:[43,70] };
places.forEach(p => [p.x, p.y] = spots[p.id]);
const links = [["G1","S",2],["S","M",2],["M","A",2],["A","G2",3],["A","C",4],["C","Food",2],["Food","G5",3],["Food","U",2],["U","G5",2],["C","G10",2],["S","U",4]];
const rooms = [{code:"A101",b:"A",floor:1},{code:"A201",b:"A",floor:2},{code:"A205",b:"A",floor:2}];
const updates = [{course:"Sample tutorial",from:"A201",to:"A205",start:"2026-11-24T08:30",end:"2026-11-24T10:00"}];
const facilities = [
  {name:"Food Court",cat:"Food",where:"Campus grounds",about:"Food and drinks"},
  {name:"Library",cat:"Study",where:"Building S",about:"Books and study space"},
  {name:"Study Area",cat:"Study",where:"Building U",about:"Space to study"}
];
