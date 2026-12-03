const reading = [ 
    { name: "Monstera", moisture: 22}, 
    { name: "SnakePlant", moisture: 15},
    { name: "Pothos", moisture: 64}
];

function needsWater(list) {
    return list.filter((p) => p.moisture < 30); 
}

console.log("Water these: ", needsWater(reading).map((p) => p.name));
