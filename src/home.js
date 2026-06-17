import * as THREE from "three";
import GUI from "lil-gui";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("canvas#canvas");

/**
 * Scene
 */
const scene = new THREE.Scene();

/**
 * GUI
 */
const gui = new GUI();


/**
 * Groups
 */
const bedGroup = new THREE.Group();
const walls = new THREE.Group();
const tableGroup = new THREE.Group();
const chairGroup = new THREE.Group();
const tableRack = new THREE.Group();

scene.add(walls, bedGroup, tableGroup, chairGroup, tableRack);

const textureLoader = new THREE.TextureLoader();

/**
 * texture
 */
const wallColorTexture = textureLoader.load(
  "./wall/plastered_wall_05_diff_1k.webp",
);

const wallARMTexture = textureLoader.load(
  "./wall/plastered_wall_05_arm_1k.webp",
);

const wallNormalTexture = textureLoader.load(
  "./wall/plastered_wall_05_nor_gl_1k.webp",
);

wallColorTexture.colorSpace = THREE.SRGBColorSpace;

const tableColorTexture = textureLoader.load(
  "./table/jogging_melange_diff_1k.webp",
);

const tableARMTexture = textureLoader.load(
  "./table/jogging_melange_arm_1k.webp",
);

const tableNormalTexture = textureLoader.load(
  "./table/jogging_melange_nor_gl_1k.webp",
);

tableColorTexture.colorSpace = THREE.SRGBColorSpace;

const bedColorTexture = textureLoader.load(
  "./bed-fabric/quatrefoil_jacquard_fabric_diff_1k.webp",
);

const bedARMTexture = textureLoader.load(
  "./bed-fabric/quatrefoil_jacquard_fabric_arm_1k.webp",
);

const bedNormalTexture = textureLoader.load(
  "./bed-fabric/quatrefoil_jacquard_fabric_nor_gl_1k.webp",
);

bedColorTexture.colorSpace = THREE.SRGBColorSpace;

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight("#e7e1e0", 0.2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight("#e7e1e0", 3);
directionalLight.position.set(-4, 5, 2);
scene.add(directionalLight);

directionalLight.castShadow = true;

directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;


gui.add(directionalLight, 'intensity').min(0.1).max(7).step(0.001).name("Direction Light Intensity")

/**
 * Ground
 */
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(8, 8),
  new THREE.MeshStandardMaterial(),
);
ground.rotation.x = -(Math.PI / 2) - 0.01;
scene.add(ground);
ground.receiveShadow = true;

/**
 * Walls
 */
const wallSizes = {
  x: 0.2,
  y: 3,
  z: 5,
};
const wallGeometry = new THREE.BoxGeometry(
  wallSizes.x,
  wallSizes.y,
  wallSizes.z,
  512,
  512,
  512,
);
const wallMaterial = new THREE.MeshStandardMaterial({
  map: wallColorTexture,
  aoMap: wallARMTexture,
  roughnessMap: wallARMTexture,
  metalnessMap: wallARMTexture,
  normalMap: wallNormalTexture,
});

const leftWall = new THREE.Mesh(wallGeometry, wallMaterial);
leftWall.position.y += wallSizes.y / 2;
leftWall.position.x += -2;
walls.add(leftWall);
leftWall.castShadow = true;

const rightWall = new THREE.Mesh(wallGeometry, wallMaterial);
rightWall.position.y += wallSizes.y / 2;
rightWall.position.x += 0.438;
rightWall.position.z += -2.39;

rightWall.rotation.y += 1.54;
walls.add(rightWall);
rightWall.castShadow = true;

/**
 * Bed
 */
const bedMaterial = new THREE.MeshStandardMaterial({
  map: tableColorTexture,
  roughnessMap: tableARMTexture,
  metalnessMap: tableARMTexture,
  aoMap: tableARMTexture,
  normalMap: tableNormalTexture,
  color: "brown",
});

const bottomBed = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 0.5, 2.5),
  bedMaterial,
);
bottomBed.position.y += 0.5 / 2;
bottomBed.position.x += leftWall.position.x + 1;
bottomBed.position.z += rightWall.position.z + 1.6;

const bedSheet = new THREE.Mesh(
  new THREE.PlaneGeometry(1.4, 2.4),
  new THREE.MeshStandardMaterial({
    map: bedColorTexture,
    roughnessMap: bedARMTexture,
    metalnessMap: bedARMTexture,
    aoMap: bedARMTexture,
    normalMap: bedNormalTexture,
    emissive: new THREE.Color("#ff6600"),
    emissiveIntensity: 0.1,
  }),
);
bedSheet.position.y += bottomBed.position.y + 0.5 / 2 + 0.001;
bedSheet.position.x += bottomBed.position.x;
bedSheet.position.z += bottomBed.position.z;
bedSheet.rotation.x = -(Math.PI / 2);

const bedPillow = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.2, 0.8, 16, 32, 16),
  new THREE.MeshStandardMaterial({
    map: bedColorTexture,
    roughnessMap: bedARMTexture,
    metalnessMap: bedARMTexture,
    aoMap: bedARMTexture,
    normalMap: bedNormalTexture,
  }),
);
bedPillow.position.y += bottomBed.position.y + 0.5 / 2 + 0.1;
bedPillow.position.z += -1.77;
bedPillow.position.x += bottomBed.position.x;

bedPillow.rotation.x = Math.PI / 2;
bedPillow.rotation.z = Math.PI / 2;

bedGroup.add(bottomBed, bedSheet, bedPillow);

/**
 * Table
 */
const tableMaterial = new THREE.MeshStandardMaterial({
  map: tableColorTexture,
  roughnessMap: tableARMTexture,
  metalnessMap: tableARMTexture,
  aoMap: tableARMTexture,
  normalMap: tableNormalTexture,
});
const tableGeometry = new THREE.BoxGeometry(2.4, 0.1, 1.2, 128, 128, 128);

const tableTop = new THREE.Mesh(tableGeometry, tableMaterial);
tableTop.position.y += 1.1;
tableTop.position.x += 1.5;
tableTop.position.z += rightWall.position.z + 1.2 / 2 + 0.1;
tableGroup.add(tableTop);
tableTop.castShadow = true;
tableTop.receiveShadow = true;

/**
 * Wall Rack
 */
const wallRackMaterial = tableMaterial.clone();

const wallRack = new THREE.Mesh(tableGeometry, wallRackMaterial);
wallRackMaterial.color.set("#252350");
wallRack.position.y += 2.2;
wallRack.rotation.y = Math.PI / 2;
wallRack.position.x += leftWall.position.x + 0.55;
wallRack.position.z += leftWall.position.z + 1.2;
scene.add(wallRack);
wallRack.receiveShadow = true;

/**
 * Pen Holder
 */
const decorHolderGeometry = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 32);
const decorHolderMaterial = new THREE.MeshBasicMaterial({ color: "#b9b3b3" });


const decorHolder = new THREE.Mesh(decorHolderGeometry, decorHolderMaterial);
decorHolder.position.y += wallRack.position.y + 0.1 / 2;
decorHolder.position.x += wallRack.position.x;
decorHolder.position.z += wallRack.position.z + 0.8;

const decorHolder2 = new THREE.Mesh(decorHolderGeometry, decorHolderMaterial);
decorHolder2.position.y += decorHolder.position.y;
decorHolder2.position.x += decorHolder.position.x;
decorHolder2.position.z += decorHolder.position.z - 0.8;

const decorHolder3 = new THREE.Mesh(decorHolderGeometry, decorHolderMaterial);
decorHolder3.position.y += decorHolder2.position.y;
decorHolder3.position.x += decorHolder2.position.x;
decorHolder3.position.z += decorHolder2.position.z - 0.8;

scene.add(decorHolder, decorHolder2, decorHolder3);

decorHolder.receiveShadow = true;

/**
 * Icosahedron Geometry
 */
const icosahedronGeometry = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.18, 0),
  new THREE.MeshStandardMaterial({ color: "#ff0000" }),
);
icosahedronGeometry.position.x += decorHolder.position.x;
icosahedronGeometry.position.y += decorHolder.position.y + 0.3;
icosahedronGeometry.position.z += decorHolder.position.z;

icosahedronGeometry.rotation.x += 1.12;

/**
 * sphere Geometry
 */
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 8, 8),
  new THREE.MeshBasicMaterial({ color: "green", wireframe: true }),
);
sphere.position.x += decorHolder2.position.x;
sphere.position.y += decorHolder2.position.y + 0.3;
sphere.position.z += decorHolder2.position.z;

/**
 * Octahedron Geometry
 */
const octahedron = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.2, 0),
  new THREE.MeshStandardMaterial({ color: "#edf10e" }),
);
octahedron.position.x = decorHolder3.position.x;
octahedron.position.y = decorHolder3.position.y + 0.3;
octahedron.position.z = decorHolder3.position.z;

scene.add(icosahedronGeometry, sphere, octahedron);

/**
 * TableRack
 */
const tableRackBoxMaterial = new THREE.MeshStandardMaterial({
  map: tableColorTexture,
  roughnessMap: tableARMTexture,
  metalnessMap: tableARMTexture,
  aoMap: tableARMTexture,
  normalMap: tableNormalTexture,
  emissive: new THREE.Color("#7a7474"),
  emissiveIntensity: 0.4,
});
const tableRackBox = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1.4, 1, 64, 64, 64),
  tableRackBoxMaterial,
);

tableRackBox.position.y += 1.4 / 2;
tableRackBox.position.x = bottomBed.position.x - 0.25;
tableRackBox.position.z = leftWall.position.z + 1.8;

const tableRackBoxRackMaterial = tableRackBoxMaterial.clone();

const tableRackBoxRack1 = new THREE.Mesh(
  new THREE.PlaneGeometry(0.8, 0.3),
  tableRackBoxRackMaterial,
);

const tableRackBoxRackRotation = Math.PI / 2;
const tableRackBoxRackColor = new THREE.Color("#000000");
const tableRackBoxRackPositionZ = tableRackBox.position.z;
const tableRackBoxRackPositionX = tableRackBox.position.x + 0.515;

tableRackBoxRack1.rotation.y = tableRackBoxRackRotation;
tableRackBoxRack1.material.emissive = tableRackBoxRackColor;
tableRackBoxRack1.position.y += 0.8 + 0.4;
tableRackBoxRack1.position.x = tableRackBoxRackPositionX;
tableRackBoxRack1.position.z = tableRackBoxRackPositionZ;

//----------------------
const tableRackBoxRack2 = new THREE.Mesh(
  new THREE.PlaneGeometry(0.8, 0.3),
  tableRackBoxRackMaterial,
);
tableRackBoxRack2.rotation.y = tableRackBoxRackRotation;
tableRackBoxRack2.material.emissive = tableRackBoxRackColor;
tableRackBoxRack2.position.y += 0.8;
tableRackBoxRack2.position.x = tableRackBoxRackPositionX;
tableRackBoxRack2.position.z = tableRackBoxRackPositionZ;

//---------------------------
const tableRackBoxRack3 = new THREE.Mesh(
  new THREE.PlaneGeometry(0.8, 0.3),
  tableRackBoxRackMaterial,
);
tableRackBoxRack3.rotation.y = tableRackBoxRackRotation;
tableRackBoxRack3.material.emissive = tableRackBoxRackColor;
tableRackBoxRack3.position.y += 0.8 - 0.4;
tableRackBoxRack3.position.x = tableRackBoxRackPositionX;
tableRackBoxRack3.position.z = tableRackBoxRackPositionZ;

tableRack.add(
  tableRackBox,
  tableRackBoxRack1,
  tableRackBoxRack2,
  tableRackBoxRack3,
);

tableRackBox.castShadow = true;
tableRackBox.receiveShadow = true;
tableRackBoxRack1.receiveShadow = true;
tableRackBoxRack2.receiveShadow = true;
tableRackBoxRack3.receiveShadow = true;

/**
 * Chair
 */
const chairMaterial = new THREE.MeshStandardMaterial({
  map: tableColorTexture,
  roughnessMap: tableARMTexture,
  metalnessMap: tableARMTexture,
  aoMap: tableARMTexture,
  normalMap: tableNormalTexture,
  color: "brown",
});
const chairGeometry = new THREE.BoxGeometry(1, 1, 1, 32, 32, 32);

const chairSit = new THREE.Mesh(chairGeometry, chairMaterial);
chairSit.scale.set(0.8, 0.1, 0.8);
chairSit.position.x = tableTop.position.x;
chairSit.position.z = tableTop.position.z / 2 + 0.2;
chairSit.position.y = tableTop.position.y - 0.3;

const chairBackRest = new THREE.Mesh(chairGeometry, chairMaterial);
chairBackRest.scale.set(0.8, 0.1, 0.8);

chairBackRest.rotation.x += Math.PI / 2;

chairBackRest.position.x = tableTop.position.x;
chairBackRest.position.z = chairSit.position.z + 0.3439;
chairBackRest.position.y = tableTop.position.y + 0.15;

/**
 * Chair Stand
 */
const chairStand1 = new THREE.Mesh(chairGeometry, chairMaterial);
chairStand1.scale.set(0.1, 0.8, 0.1);
chairStand1.position.y += 0.8 / 2;
chairStand1.position.x = chairSit.position.x - 0.29;
chairStand1.position.z = chairSit.position.z + 0.3325;

const chairStand2 = new THREE.Mesh(chairGeometry, chairMaterial);
chairStand2.scale.set(0.1, 0.8, 0.1);
chairStand2.position.y += 0.8 / 2;

chairStand2.position.x = chairSit.position.x + 0.29;
chairStand2.position.z = chairSit.position.z + 0.3325;

const chairStand3 = new THREE.Mesh(chairGeometry, chairMaterial);
chairStand3.scale.set(0.1, 0.8, 0.1);
chairStand3.position.y += 0.8 / 2;
chairStand3.position.x += chairStand1.position.x;
chairStand3.position.z += chairSit.position.z - 0.3325;

const chairStand4 = new THREE.Mesh(chairGeometry, chairMaterial);
chairStand4.scale.set(0.1, 0.8, 0.1);
chairStand4.position.y += 0.8 / 2;
chairStand4.position.x += chairStand2.position.x;
chairStand4.position.z += chairSit.position.z - 0.3325;

const extraChair = new THREE.Mesh(
  new THREE.CylinderGeometry(0.3, 0.3, 0.6, 16, 16),
  new THREE.MeshStandardMaterial({ color: "yellow" }),
);
extraChair.position.y += 0.6 / 2;
extraChair.position.x += chairStand4.position.x + 1;
extraChair.position.z += chairStand4.position.z - 0.5;

chairGroup.add(
  chairSit,
  chairBackRest,
  chairStand1,
  chairStand2,
  chairStand3,
  chairStand4,
  extraChair,
);
chairSit.castShadow = true;
chairBackRest.castShadow = true;
chairStand1.castShadow = true;
chairStand2.castShadow = true;
chairStand3.castShadow = true;
chairStand4.castShadow = true;
extraChair.receiveShadow = true;
/**
 * Mat
 */
const mainMat = new THREE.Mesh(
  new THREE.CircleGeometry(1.8, 128),
  new THREE.MeshStandardMaterial({
    map: bedColorTexture,
    roughnessMap: bedARMTexture,
    metalnessMap: bedARMTexture,
    aoMap: bedARMTexture,
    normalMap: bedNormalTexture,
    emissive: new THREE.Color("#ff6600"),
    emissiveIntensity: 0.5,
  }),
);
mainMat.rotation.x = -(Math.PI / 2);
mainMat.position.y += 0.05;
mainMat.position.x += 1.7;
mainMat.position.z += 1.7;
scene.add(mainMat);
mainMat.receiveShadow = true;

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};
/**
 *  Resizing window
 */
window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
});

/**
 * Prespective Camera
 */
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.set(5, 3, 2);
scene.add(camera);

/**
 * Control
 */
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.maxDistance = 20;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: false,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setClearColor("#e7e1e0");
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

/**
 * Timer
 */
const timer = new THREE.Timer();

/**
 * tick function
 */
const tick = () => {
  timer.update();

  const elapsedTime = timer.getElapsed();

  icosahedronGeometry.rotation.y = elapsedTime;
  sphere.rotation.y = elapsedTime;
  octahedron.rotation.y = elapsedTime;

  controls.update();

  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
