import * as THREE from "three";

const root = document.querySelector("#game");
const loading = document.querySelector("#loading");
const menu = document.querySelector("#menu");
const hud = document.querySelector("#hud");
const mobileControls = document.querySelector("#mobile-controls");
const errorBox = document.querySelector("#error");

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x91c9dc);
  scene.fog = new THREE.Fog(0x91c9dc, 42, 145);

  const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 250);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  root.prepend(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc8efff, 0x315b48, 2.0));
  const sun = new THREE.DirectionalLight(0xfff1d5, 3.1);
  sun.position.set(-28, 45, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  const mat = (color, roughness = .8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const groundMat = mat(0x477e62);
  const island = new THREE.Mesh(new THREE.CylinderGeometry(47, 53, 8, 96, 1), mat(0x263f48));
  island.position.y = -4.4; island.receiveShadow = true; scene.add(island);
  const land = new THREE.Mesh(new THREE.CircleGeometry(46, 96), groundMat);
  land.rotation.x = -Math.PI / 2; land.position.y = -.35; land.receiveShadow = true; scene.add(land);

  // Layered hills and rock formations give the island a readable silhouette.
  for (let i = 0; i < 22; i++) {
    const a = i / 22 * Math.PI * 2, r = 29 + Math.sin(i * 8) * 5;
    const h = 5 + (i % 4) * 2.1;
    const hill = new THREE.Mesh(new THREE.DodecahedronGeometry(h, 1), mat(i % 3 ? 0x47745d : 0x587c72));
    hill.position.set(Math.cos(a) * r, h * .42 - .4, Math.sin(a) * r);
    hill.scale.set(1.4, .75, 1.2); hill.castShadow = true; hill.receiveShadow = true; scene.add(hill);
  }

  const water = new THREE.Mesh(new THREE.CircleGeometry(110, 96), new THREE.MeshPhysicalMaterial({ color: 0x248ba7, roughness: .16, metalness: .28, transparent: true, opacity: .88, clearcoat: 1, clearcoatRoughness: .08 }));
  water.rotation.x = -Math.PI / 2; water.position.y = -8.7; scene.add(water);

  // The luminous boundary marks the current safe area and contracts during a session.
  const zoneRing = new THREE.Mesh(
    new THREE.TorusGeometry(38, .13, 10, 180),
    new THREE.MeshBasicMaterial({ color: 0x65efff, transparent: true, opacity: .78, depthWrite: false })
  );
  zoneRing.rotation.x = Math.PI / 2;
  zoneRing.position.y = .12;
  zoneRing.scale.set(1, 1, 1);
  scene.add(zoneRing);

  // Crystal-blue river pool.
  const pool = new THREE.Mesh(new THREE.CircleGeometry(8, 48), new THREE.MeshPhysicalMaterial({ color: 0x29d5ee, roughness: .12, metalness: .2, transparent: true, opacity: .82, clearcoat: 1 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(10, -.28, -8); scene.add(pool);

  const trunkMat = mat(0x65452d), leafMats = [mat(0x1c684f), mat(0x2c8060), mat(0x3c9367)];
  for (let i = 0; i < 55; i++) {
    const a = i * 2.399, r = 13 + (i % 13) * 2.2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - 10, z + 8) < 11 || Math.hypot(x, z) < 5) continue;
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.22, .36, 2.7, 7), trunkMat);
    trunk.position.y = 1.15; trunk.castShadow = true; tree.add(trunk);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55 + (i % 3) * .25, 1), leafMats[i % 3]);
    crown.position.y = 3; crown.scale.y = 1.15; crown.castShadow = true; tree.add(crown);
    tree.position.set(x, -.3, z); scene.add(tree);
  }

  // Distant crystal spires.
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0x75edff, roughness: .08, metalness: .25, transmission: .22, thickness: 1.2, emissive: 0x087caa, emissiveIntensity: .35 });
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI * 2 / 12, r = 35 + (i % 3) * 3;
    const c = new THREE.Mesh(new THREE.OctahedronGeometry(2 + (i % 4), 0), crystalMat);
    c.scale.y = 2.4; c.position.set(Math.cos(a) * r, 2.2, Math.sin(a) * r); c.rotation.y = a; c.castShadow = true; scene.add(c);
  }

  // Simple stylized third-person player avatar.
  const player = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1b344b, roughness: .42, metalness: .35 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x6beaff, emissive: 0x087b9b, emissiveIntensity: .65, metalness: .5, roughness: .22 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(.48, .9, 5, 10), bodyMat);
  body.position.y = 1.25; body.castShadow = true; player.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.34, 20, 16), mat(0xd7b69a, .7));
  head.position.y = 2.18; head.castShadow = true; player.add(head);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(.48, .13, .12), accentMat);
  visor.position.set(0, 2.2, -.29); player.add(visor);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(.58, .7, .25), mat(0x102431, .45, .5));
  pack.position.set(0, 1.35, .48); player.add(pack);
  const limbMat = mat(0x142b3b, .5, .25);
  function makeLimb(x, y, length, width) {
    const pivot = new THREE.Group(); pivot.position.set(x, y, 0);
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(width, length, 4, 8), limbMat);
    mesh.position.y = -length * .42; mesh.castShadow = true; pivot.add(mesh); player.add(pivot); return pivot;
  }
  const leftLeg = makeLimb(-.2, .78, .72, .17), rightLeg = makeLimb(.2, .78, .72, .17);
  const leftArm = makeLimb(-.57, 1.72, .62, .13), rightArm = makeLimb(.57, 1.72, .62, .13);
  player.position.set(0, 0, 5); scene.add(player);

  const pickups = [];
  const pickupMat = new THREE.MeshPhysicalMaterial({ color: 0x7cf6ff, roughness: .08, metalness: .25, emissive: 0x12b9df, emissiveIntensity: 1.2, transmission: .18, transparent: true, opacity: .94 });
  const positions = [[5,0,1],[-7,0,-4],[15,0,-15],[-18,0,12],[23,0,7],[1,0,-23],[-26,0,-9],[28,0,-19],[ -12,0,24],[18,0,25]];
  for (const [x,y,z] of positions) {
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.72, 0), pickupMat);
    gem.position.set(x, 1.25, z); gem.castShadow = true; scene.add(gem);
    const glow = new THREE.PointLight(0x36dcff, 2.2, 5); glow.position.copy(gem.position); scene.add(glow);
    pickups.push({ mesh: gem, glow, active: true });
  }

  const keys = new Set();
  let started = false, paused = false, yaw = 0, pitch = .18, crystals = 0, verticalVelocity = 0, grounded = true;
  let zoneElapsed = 0, zoneRadius = 38, playerHealth = 100, eliminated = false;
  const zoneDuration = 180, zoneStartRadius = 38, zoneEndRadius = 12;
  const healthFill = document.querySelector("#health-fill");
  const healthValue = document.querySelector("#health-value");
  const zoneStatus = document.querySelector("#zone-status");
  let dragging = false, lastX = 0, lastY = 0, joystick = { x: 0, y: 0 }, jumpQueued = false;
  const countEl = document.querySelector("#crystal-count");
  const toast = document.querySelector("#toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
  }

  function startGame() {
    started = true; paused = false; eliminated = false;
    document.querySelector("#eliminated").classList.add("hidden");
    zoneElapsed = 0; zoneRadius = zoneStartRadius; playerHealth = 100;
    zoneRing.scale.set(zoneRadius / zoneStartRadius, zoneRadius / zoneStartRadius, 1);
    healthFill.style.width = "100%"; healthValue.textContent = "100%";
    zoneStatus.textContent = "SAFE ZONE · 03:00";
    menu.classList.add("hidden"); document.querySelector("#pause-menu").classList.add("hidden"); hud.classList.remove("hidden");
    if (matchMedia("(pointer: coarse)").matches) mobileControls.classList.remove("hidden");
    notify("WELCOME TO CRYSTAL ISLAND");
  }
  document.querySelector("#play").addEventListener("click", startGame);
  // Deployment cards are selectable; they are lobby UI only until matchmaking is implemented.
  document.querySelectorAll(".mode").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".mode").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
  const pauseMenu = document.querySelector("#pause-menu");
  function setPaused(value) {
    if (!started) return;
    paused = value; pauseMenu.classList.toggle("hidden", !paused);
    if (paused) mobileControls.classList.add("hidden");
    else if (matchMedia("(pointer: coarse)").matches) mobileControls.classList.remove("hidden");
  }
  document.querySelector("#pause").addEventListener("click", () => setPaused(true));
  document.querySelector("#resume").addEventListener("click", () => setPaused(false));
  function resetSession() {
    player.position.set(0, 0, 5); player.rotation.set(0, 0, 0);
    crystals = 0; countEl.textContent = "00";
    zoneElapsed = 0; zoneRadius = zoneStartRadius; playerHealth = 100; eliminated = false;
    zoneRing.scale.set(zoneRadius / zoneStartRadius, zoneRadius / zoneStartRadius, 1);
    healthFill.style.width = "100%"; healthValue.textContent = "100%";
    zoneStatus.textContent = "SAFE ZONE · 03:00";
    document.querySelector("#eliminated").classList.add("hidden");
    pickups.forEach(p => { p.active = true; scene.add(p.mesh); scene.add(p.glow); });
  }
  document.querySelector("#restart").addEventListener("click", () => {
    resetSession(); setPaused(false); notify("SESSION RESTARTED");
  });
  document.querySelector("#retry").addEventListener("click", () => {
    resetSession(); started = true; paused = false; hud.classList.remove("hidden");
    if (matchMedia("(pointer: coarse)").matches) mobileControls.classList.remove("hidden");
    notify("REDEPLOYED · GOOD LUCK");
  });
  document.querySelector("#exit-match").addEventListener("click", () => {
    resetSession(); started = false; paused = false; hud.classList.add("hidden");
    mobileControls.classList.add("hidden"); menu.classList.remove("hidden");
  });
  document.querySelector("#main-menu").addEventListener("click", () => {
    setPaused(false); started = false; hud.classList.add("hidden"); mobileControls.classList.add("hidden"); menu.classList.remove("hidden");
  });
  addEventListener("keydown", e => { if (e.code === "Escape") setPaused(!paused); });
  addEventListener("keydown", e => { keys.add(e.code); if (e.code === "Space") jumpQueued = true; });
  addEventListener("keyup", e => keys.delete(e.code));
  renderer.domElement.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
  addEventListener("pointerup", () => dragging = false);
  addEventListener("pointermove", e => {
    if (!dragging || !started) return;
    yaw -= (e.clientX - lastX) * .005;
    pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastY) * .003, -.15, .8);
    lastX = e.clientX; lastY = e.clientY;
  });

  const joy = document.querySelector("#joystick"), stick = document.querySelector("#stick");
  joy.addEventListener("pointerdown", e => { joy.setPointerCapture(e.pointerId); moveStick(e); });
  joy.addEventListener("pointermove", e => { if (e.buttons) moveStick(e); });
  function moveStick(e) {
    const r = joy.getBoundingClientRect(), dx = e.clientX - (r.left + r.width/2), dy = e.clientY - (r.top + r.height/2);
    const len = Math.min(39, Math.hypot(dx,dy)), angle = Math.atan2(dy,dx);
    joystick.x = Math.cos(angle) * len / 39; joystick.y = Math.sin(angle) * len / 39;
    stick.style.transform = `translate(${joystick.x*39}px,${joystick.y*39}px)`;
  }
  function resetStick(){joystick={x:0,y:0};stick.style.transform="translate(0,0)";}
  joy.addEventListener("pointerup", resetStick); joy.addEventListener("pointercancel", resetStick);
  document.querySelector("#jump").addEventListener("pointerdown", () => jumpQueued = true);

  const clock = new THREE.Clock();
  const cameraOffset = new THREE.Vector3();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), .04), t = clock.elapsedTime;
    pickups.forEach((p,i) => { if(p.active){p.mesh.rotation.y += dt*.9;p.mesh.position.y=1.25+Math.sin(t*2+i)*.18;p.glow.intensity=1.8+Math.sin(t*3+i)*.45;} });
    if (started && !paused) {
      zoneElapsed = Math.min(zoneDuration, zoneElapsed + dt);
      const zoneProgress = zoneElapsed / zoneDuration;
      zoneRadius = THREE.MathUtils.lerp(zoneStartRadius, zoneEndRadius, zoneProgress);
      zoneRing.scale.set(zoneRadius / zoneStartRadius, zoneRadius / zoneStartRadius, 1);
      zoneRing.material.opacity = .62 + Math.sin(t * 2.4) * .12;
      const remaining = Math.max(0, Math.ceil(zoneDuration - zoneElapsed));
      const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
      const seconds = (remaining % 60).toString().padStart(2, "0");
      zoneStatus.textContent = "SAFE ZONE · " + minutes + ":" + seconds;
      const outsideZone = Math.hypot(player.position.x, player.position.z) > zoneRadius;
      if (outsideZone) playerHealth = Math.max(0, playerHealth - 8 * dt);
      healthFill.style.width = playerHealth + "%";
      healthValue.textContent = Math.ceil(playerHealth) + "%";
      if (playerHealth <= 0 && !eliminated) {
        eliminated = true; paused = true;
        document.querySelector("#eliminated").classList.remove("hidden");
        mobileControls.classList.add("hidden");
      }
      let forward = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - joystick.y;
      let side = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0) + joystick.x;
      const input = new THREE.Vector2(side, forward);
      if(input.length()>1) input.normalize();
      const direction = new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
      const right = new THREE.Vector3(direction.z,0,-direction.x);
      const sprinting = keys.has("ShiftLeft") || keys.has("ShiftRight");
      const moveSpeed = sprinting ? 12 : 8;
      player.position.addScaledVector(direction, input.y * moveSpeed * dt);
      player.position.addScaledVector(right, input.x * moveSpeed * dt);
      const moving = input.length() > .05;
      const stride = moving ? Math.sin(t * (sprinting ? 14 : 9)) : 0;
      leftLeg.rotation.x = stride * .62; rightLeg.rotation.x = -stride * .62;
      leftArm.rotation.x = -stride * .42; rightArm.rotation.x = stride * .42;
      body.position.y = 1.25 + (moving && grounded ? Math.abs(stride) * .055 : 0);
      const edge = Math.hypot(player.position.x, player.position.z);
      if (edge > 40) { player.position.x *= 40 / edge; player.position.z *= 40 / edge; }
      player.position.x = THREE.MathUtils.clamp(player.position.x,-40,40);
      player.position.z = THREE.MathUtils.clamp(player.position.z,-40,40);
      if(input.length()>.05) player.rotation.y = Math.atan2(input.x, input.y) + yaw;
      if(jumpQueued && grounded){verticalVelocity=7.5;grounded=false;} jumpQueued=false;
      verticalVelocity -= 18*dt; player.position.y += verticalVelocity*dt;
      if(player.position.y<=0){player.position.y=0;verticalVelocity=0;grounded=true;}
      const target = player.position.clone().add(new THREE.Vector3(0,1.55,0));
      cameraOffset.set(Math.sin(yaw)*Math.cos(pitch)*8, 3.2+pitch*5, Math.cos(yaw)*Math.cos(pitch)*8);
      camera.position.lerp(target.clone().add(cameraOffset), 1-Math.exp(-7*dt));
      camera.lookAt(target);
      for(const p of pickups) if(p.active && player.position.distanceTo(p.mesh.position)<2.1){
        p.active=false;scene.remove(p.mesh);scene.remove(p.glow);crystals++;countEl.textContent=String(crystals).padStart(2,"0");notify("CRYSTAL ENERGY +1");
      }
    } else if (!started) {
      camera.position.set(Math.sin(t*.08)*24,13,Math.cos(t*.08)*24);camera.lookAt(0,0,0);
    }
    renderer.render(scene,camera);
  }
  animate();
  loading.classList.add("hidden"); menu.classList.remove("hidden");
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
} catch (error) {
  loading.classList.add("hidden"); errorBox.classList.remove("hidden");
  errorBox.textContent = "The 3D scene could not start. Try a modern browser with WebGL enabled. Details: " + error.message;
  console.error(error);
}