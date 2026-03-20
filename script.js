const container = document.getElementById('cube-container');
const spacing = 6; // espaço entre cubinhos
const cubieSize = 50;
const positions = [-1, 0, 1];

// Criar 27 cubinhos
for (let x of positions) {
    for (let y of positions) {
        for (let z of positions) {
            const cubie = document.createElement('div');
            cubie.classList.add('cubie');

            const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
            faces.forEach(faceName => {
                const face = document.createElement('div');
                face.classList.add('face', faceName);
                cubie.appendChild(face);
            });

            cubie.style.transform = `
                translateX(${x * (cubieSize + spacing)}px)
                translateY(${y * (cubieSize + spacing)}px)
                translateZ(${z * (cubieSize + spacing)}px)
            `;

            container.appendChild(cubie);
        }
    }
}

// Rotação com mouse
let rotateX = -25;
let rotateY = 25;

document.addEventListener('mousemove', (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    rotateY = 25 + deltaX * 0.15; 
    rotateX = -25 - deltaY * 0.15; 

    container.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});