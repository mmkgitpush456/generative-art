import {SvJs} from '../../node_modules/svjs/src/index.js';

const svgSize = window.innerWidth > window.innerHeight ? window.innerHeight : window.innerWidth;
const bgColor = "#181818";

const randomized = {
    hue: random(0, 360),
    rotation: random(-180, 180),
    iterations: random(10, 100)
}

const svg = new SvJs();
svg.addTo(document.getElementById("container"));

svg.set({viewBox: '0 0 1000 1000', width: svgSize, height: svgSize});

const rect = svg.create("rect");
rect.set({
    x: 0,
    y: 0,
    width: 1000,
    height: 1000,
    fill: bgColor
});

for(let i = 0; i < randomized.iterations; i += 1) {
    let center = 500;
    let radiusX = 100 + (i * 3);
    let radiusY = 300 + (i * 2);
    let rotation = randomized.rotation + (i * 2);

    let hue;

    if (randomized.hue < 180) {
        hue = randomized.hue + (i * 3);
    } else {
        hue = randomized.hue - (i * 3);
    }

    let ellipse = svg.create("ellipse");

    ellipse.set ({
        cx: center,
        cy: center,
        rx: radiusX,
        ry: radiusY,
        fill: "none",
        stroke: `hsl(${hue} 80% 80% / 0.6)`,
        transform: `rotate(${rotation} ${center} ${center})`
    });
}

function random(min, max, integer = true) {
    let random = Math.random() * (max - min) + min;
    let number = integer ? Math.floor(random) : random;

    return number;
}
