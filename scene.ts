import * as THREE from 'three';

let onProjectClick: (id: string) => void = () => {};

export function setOnProjectClick(cb: (id: string) => void){ onProjectClick = cb }

export function createScene(container: HTMLElement){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf7fbff);

  const w = Math.max(320, container.clientWidth);
  const h = Math.max(240, container.clientHeight || 480);

  const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
  camera.position.set(0, 1.6, 4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);

  // lights
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.9);
  hemi.position.set(0, 20, 0);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xffffff, 0.6);
  dir.position.set(5, 10, 7.5);
  scene.add(dir);

  // animated objects: floating torus + box + clickable project objects
  const mat = new THREE.MeshStandardMaterial({ color: 0x0b7cff, metalness: 0.2, roughness: 0.25 });
  const torus = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.24, 32, 64), mat);
  torus.position.set(-1.2, 0.6, 0);
  scene.add(torus);

  const boxMat = new THREE.MeshStandardMaterial({ color: 0xff7a7a, metalness: 0.3, roughness: 0.3 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), boxMat);
  box.position.set(1.0, 0.4, 0);
  scene.add(box);

  // clickable project spheres
  const sphereGeo = new THREE.SphereGeometry(0.22, 32, 24);
  const projColors = [0x6aefb1, 0xffcc66, 0x8fb0ff];
  const projObjs: THREE.Mesh[] = [];
  for(let i=0;i<3;i++){
    const m = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: projColors[i] }));
    m.position.set(-0.2 + i * 0.8, -0.2 + (i%2)*0.6, 0);
    m.userData = { projectId: `p${i+1}` };
    scene.add(m);
    projObjs.push(m);
  }

  // subtle ground grid
  const grid = new THREE.GridHelper(10, 10, 0xdddddd, 0xeeeeee);
  grid.position.y = -1.2;
  scene.add(grid);

  // resize handling
  window.addEventListener('resize', () => {
    const W = Math.max(320, container.clientWidth);
    const H = Math.max(240, container.clientHeight || 480);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H);
  });

  // pointer interaction
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function onPointerMove(e: PointerEvent){
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  renderer.domElement.addEventListener('pointermove', onPointerMove);

  renderer.domElement.addEventListener('pointerdown', (ev) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(pointer, camera);
    const hits = ray.intersectObjects(projObjs, false);
    if(hits.length > 0){
      const id = hits[0].object.userData.projectId as string;
      onProjectClick(id);
    }
  });

  // expose some for renderer loop
  return { scene, camera, renderer, torus, box };
}

export function startAnimation(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera){
  const clock = new THREE.Clock();
  function tick(){
    const t = clock.getElapsedTime();
    // rotate scene objects
    scene.traverse((o:any) => {
      if(o.isMesh && o.geometry.type === 'TorusGeometry') o.rotation.x = t * 0.4, o.rotation.y = t * 0.6;
      if(o.isMesh && o.geometry.type === 'BoxGeometry') o.rotation.y = t * 0.5, o.rotation.x = Math.sin(t) * 0.2;
      if(o.isMesh && o.geometry.type === 'SphereGeometry') o.position.y = Math.sin(t * 1.2 + o.position.x) * 0.15 + 0.1;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
}
