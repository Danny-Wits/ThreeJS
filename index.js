import { TIFFLoader } from "jsm/loaders/TIFFLoader.js";
import * as THREE from "three";
const width = window.innerWidth;
const height = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(width, height);

document.body.appendChild(renderer.domElement);

const fov = 90;
const aspect = width / height;
const near = 0.1;
const far = 1000;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 2;
const scene = new THREE.Scene();
// const controls = new OrbitControls(camera, renderer.domElement);

const loader = new THREE.TextureLoader();
const tiffLoader = new TIFFLoader();
const geometry = new THREE.SphereGeometry(1, 64, 64);

const material = new THREE.MeshStandardMaterial({
  map: loader.load("earth.jpg"),
});
tiffLoader.load("normal.tif", (texture) => {
  material.normalMap = texture;
});
const cloudMaterial = new THREE.MeshStandardMaterial({
  map: loader.load("clouds.jpg"),
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending,
});

const earth = new THREE.Mesh(geometry, material);
const cloud = new THREE.Mesh(geometry, cloudMaterial);
cloud.scale.setScalar(1.01);

const earthGroup = new THREE.Group();
earthGroup.add(earth);
earthGroup.add(cloud);

const light = new THREE.DirectionalLight();
light.position.set(1, 0, 5);

scene.add(earthGroup);
scene.add(light);

const animate = (t = 0) => {
  requestAnimationFrame(animate);
  earth.rotation.y = t / 25000;
  cloud.rotation.y = t / 20000;
  renderer.render(scene, camera);
};

animate();

window.addEventListener("wheel", (e) => {
  earthGroup.rotateOnAxis(new THREE.Vector3(0, 1, 0), e.deltaY / 1000);
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
