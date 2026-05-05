const species = [
  {
    "id": "american-beech",
    "common": "American Beech",
    "scientific": "Fagus grandifolia",
    "leafType": "Simple broadleaf",
    "margin": "Small toothed margin",
    "venation": "Pinnate",
    "habitat": "Native to eastern North America; commonly found in deciduous forests and shaded woodland areas.",
    "uses": "Beech nuts provide food for wildlife. The wood is valued for flooring, furniture, veneer, containers, tools, and fuelwood.",
    "unique": "Smooth gray bark and simple leaves with small teeth; side veins usually run outward toward the leaf margin.",
    "category": "serrated",
    "accent": "#9fca65",
    "badges": [
      "Wildlife food",
      "Hardwood",
      "Shade tolerant"
    ],
    "texture": "./assets/specimens/american-beech.png",
    "bump": "./assets/specimens/american-beech-bump.png",
    "aspect": 0.5337
  },
  {
    "id": "american-hornbeam",
    "common": "American Hornbeam",
    "scientific": "Carpinus caroliniana",
    "leafType": "Simple broadleaf",
    "margin": "Double-serrated / sharply toothed",
    "venation": "Pinnate with many straight side veins",
    "habitat": "Often found in moist woods, along streams and ponds, and in shaded understory areas.",
    "uses": "The hard, heavy wood has historically been used for tool handles, mallets, levers, bowls, and other durable wooden objects.",
    "unique": "Many straight parallel veins run from the midrib toward the serrated edge, giving the leaf a ribbed look.",
    "category": "serrated",
    "accent": "#8fc65a",
    "badges": [
      "Moist woods",
      "Hard wood",
      "Ribbed veins"
    ],
    "texture": "./assets/specimens/american-hornbeam.png",
    "bump": "./assets/specimens/american-hornbeam-bump.png",
    "aspect": 0.5174
  },
  {
    "id": "american-sycamore",
    "common": "American Sycamore",
    "scientific": "Platanus occidentalis",
    "leafType": "Simple broadleaf",
    "margin": "Coarse toothed lobes",
    "venation": "Palmate",
    "habitat": "Common near rivers, creeks, floodplains, bottomlands, and other moist sites.",
    "uses": "Used as a shade tree and for wildlife value. The wood is used for boxes, crates, veneer, rough lumber, and furniture parts.",
    "unique": "Broad palmate leaf with coarse lobes; the tree is also recognized by patchy, peeling bark.",
    "category": "lobed",
    "accent": "#77b76d",
    "badges": [
      "Floodplains",
      "Shade tree",
      "Palmate"
    ],
    "texture": "./assets/specimens/american-sycamore.png",
    "bump": "./assets/specimens/american-sycamore-bump.png",
    "aspect": 0.7749
  },
  {
    "id": "black-cherry",
    "common": "Black Cherry",
    "scientific": "Prunus serotina",
    "leafType": "Simple broadleaf",
    "margin": "Finely serrated",
    "venation": "Pinnate",
    "habitat": "Common in woodlands and also used in native, edible, butterfly, and pollinator gardens.",
    "uses": "Fruit attracts songbirds, flowers support pollinators, and the wood is valued for furniture and interior woodwork.",
    "unique": "Leaves are usually narrow, glossy, and finely toothed, with a strong midrib and smaller side veins.",
    "category": "serrated",
    "accent": "#6f9f53",
    "badges": [
      "Bird fruit",
      "Pollinators",
      "Fine teeth"
    ],
    "texture": "./assets/specimens/black-cherry.png",
    "bump": "./assets/specimens/black-cherry-bump.png",
    "aspect": 0.5561
  },
  {
    "id": "black-gum",
    "common": "Black Gum (Tupelo)",
    "scientific": "Nyssa sylvatica",
    "leafType": "Simple broadleaf",
    "margin": "Mostly entire",
    "venation": "Pinnate",
    "habitat": "Grows in a range of sites, including moist and wet soils, and is often used as a shade or specimen tree.",
    "uses": "Provides wildlife value and ornamental value, especially because of its strong fall color.",
    "unique": "Leaves are often glossy and oval, with smooth or nearly smooth margins and a clear central vein.",
    "category": "simple",
    "accent": "#4f8e50",
    "badges": [
      "Fall color",
      "Wildlife",
      "Glossy leaf"
    ],
    "texture": "./assets/specimens/black-gum.png",
    "bump": "./assets/specimens/black-gum-bump.png",
    "aspect": 0.4422
  },
  {
    "id": "eastern-redbud",
    "common": "Eastern Redbud",
    "scientific": "Cercis canadensis",
    "leafType": "Simple broadleaf",
    "margin": "Entire",
    "venation": "Palmate",
    "habitat": "Native to eastern North America and often found beneath taller trees, along woodland edges, and in ornamental landscapes.",
    "uses": "Valued as a small ornamental tree for early spring flowers and use in pollinator or native gardens.",
    "unique": "Heart-shaped leaves with veins spreading outward from the leaf base.",
    "category": "simple",
    "accent": "#74c995",
    "badges": [
      "Heart-shaped",
      "Spring flowers",
      "Pollinators"
    ],
    "texture": "./assets/specimens/eastern-redbud.png",
    "bump": "./assets/specimens/eastern-redbud-bump.png",
    "aspect": 0.8129
  },
  {
    "id": "flowering-dogwood",
    "common": "Flowering Dogwood",
    "scientific": "Cornus florida",
    "leafType": "Simple broadleaf",
    "margin": "Mostly entire",
    "venation": "Arcuate / curved veins",
    "habitat": "A small understory tree often found under larger forest trees and along woodland edges.",
    "uses": "Known for spring flowering bracts, wildlife value, and ornamental use in landscapes and woodland gardens.",
    "unique": "Distinctive curved side veins sweep toward the tip.",
    "category": "simple",
    "accent": "#8fc36b",
    "badges": [
      "Understory",
      "Curved veins",
      "Ornamental"
    ],
    "texture": "./assets/specimens/flowering-dogwood.png",
    "bump": "./assets/specimens/flowering-dogwood-bump.png",
    "aspect": 0.4638
  },
  {
    "id": "loblolly-pine",
    "common": "Loblolly Pine",
    "scientific": "Pinus taeda",
    "leafType": "Needleleaf evergreen",
    "margin": "Needles in bundles",
    "venation": "Parallel needle structure",
    "habitat": "Common in the southeastern United States, especially on moist to moderately dry sites and managed pine forests.",
    "uses": "Important timber species and wildlife habitat tree.",
    "unique": "Long pine needles occur in bundles rather than as a flat broadleaf blade.",
    "category": "needles",
    "accent": "#4b9f45",
    "badges": [
      "Needles",
      "Timber",
      "Evergreen"
    ],
    "texture": "./assets/specimens/loblolly-pine.png",
    "bump": "./assets/specimens/loblolly-pine-bump.png",
    "aspect": 0.3433
  },
  {
    "id": "mockernut-hickory",
    "common": "Mockernut Hickory",
    "scientific": "Carya tomentosa",
    "leafType": "Compound leaf",
    "margin": "Serrated leaflets",
    "venation": "Pinnate leaflets",
    "habitat": "Common in dry upland woods and mixed hardwood forests.",
    "uses": "Hickory nuts support wildlife, and the strong wood is valued for tool handles, fuelwood, and smoking meats.",
    "unique": "Compound leaf with several serrated leaflets attached along a central stalk.",
    "category": "compound",
    "accent": "#86bd55",
    "badges": [
      "Compound",
      "Nuts",
      "Strong wood"
    ],
    "texture": "./assets/specimens/mockernut-hickory.png",
    "bump": "./assets/specimens/mockernut-hickory-bump.png",
    "aspect": 0.7411
  },
  {
    "id": "persimmon",
    "common": "Persimmon",
    "scientific": "Diospyros virginiana",
    "leafType": "Simple broadleaf",
    "margin": "Entire",
    "venation": "Pinnate",
    "habitat": "Often found in old fields, woodland edges, roadsides, and open woods.",
    "uses": "The fruit is eaten by wildlife and can be used by people when fully ripe.",
    "unique": "Oval to elliptic leaves, usually smooth-edged and slightly glossy.",
    "category": "simple",
    "accent": "#7bbb58",
    "badges": [
      "Fruit",
      "Wildlife",
      "Smooth edge"
    ],
    "texture": "./assets/specimens/persimmon.png",
    "bump": "./assets/specimens/persimmon-bump.png",
    "aspect": 1.5484
  },
  {
    "id": "post-oak",
    "common": "Post Oak",
    "scientific": "Quercus stellata",
    "leafType": "Simple broadleaf",
    "margin": "Rounded lobes",
    "venation": "Pinnate",
    "habitat": "Often grows on dry, sandy, or rocky upland soils.",
    "uses": "Provides acorns for wildlife and has hard, durable wood historically used for posts and fuel.",
    "unique": "Leaves often have a cross-like shape with rounded lobes and a broad central pair of lobes.",
    "category": "lobed",
    "accent": "#6fa956",
    "badges": [
      "Acorns",
      "Dry soils",
      "Rounded lobes"
    ],
    "texture": "./assets/specimens/post-oak.png",
    "bump": "./assets/specimens/post-oak-bump.png",
    "aspect": 0.6314
  },
  {
    "id": "red-maple",
    "common": "Red Maple",
    "scientific": "Acer rubrum",
    "leafType": "Simple broadleaf",
    "margin": "Serrated lobes",
    "venation": "Palmate",
    "habitat": "Common in wet or moist forests, floodplains, and many landscape settings.",
    "uses": "Valued as a shade and ornamental tree, especially for red flowers and fall color.",
    "unique": "Leaves usually have three to five lobes with serrated edges and palmate veins.",
    "category": "lobed",
    "accent": "#dc5b56",
    "badges": [
      "Red accent",
      "Fall color",
      "Palmate"
    ],
    "texture": "./assets/specimens/red-maple.png",
    "bump": "./assets/specimens/red-maple-bump.png",
    "aspect": 0.8355
  },
  {
    "id": "red-mulberry",
    "common": "Red Mulberry",
    "scientific": "Morus rubra",
    "leafType": "Simple broadleaf",
    "margin": "Serrated",
    "venation": "Pinnate to palmate near base",
    "habitat": "Often found in rich woods, bottomlands, and along streams.",
    "uses": "Fruits are eaten by birds, mammals, and people.",
    "unique": "Leaves are variable and may be unlobed or lobed, with a rough surface and toothed margins.",
    "category": "serrated",
    "accent": "#88c37a",
    "badges": [
      "Edible fruit",
      "Rough leaf",
      "Wildlife"
    ],
    "texture": "./assets/specimens/red-mulberry.png",
    "bump": "./assets/specimens/red-mulberry-bump.png",
    "aspect": 0.6582
  },
  {
    "id": "sassafras",
    "common": "Sassafras",
    "scientific": "Sassafras albidum",
    "leafType": "Simple broadleaf",
    "margin": "Entire to slightly lobed",
    "venation": "Pinnate to palmate depending on leaf form",
    "habitat": "Often found in fields, woodland edges, roadsides, and open forests.",
    "uses": "Provides wildlife value; aromatic bark, roots, and leaves have traditional uses.",
    "unique": "Leaves can be unlobed, mitten-shaped, or three-lobed on the same tree.",
    "category": "lobed",
    "accent": "#81b449",
    "badges": [
      "Aromatic",
      "Variable leaves",
      "Wildlife"
    ],
    "texture": "./assets/specimens/sassafras.png",
    "bump": "./assets/specimens/sassafras-bump.png",
    "aspect": 0.5832
  },
  {
    "id": "shortleaf-pine",
    "common": "Shortleaf Pine",
    "scientific": "Pinus echinata",
    "leafType": "Needleleaf evergreen",
    "margin": "Needles",
    "venation": "Parallel needle structure",
    "habitat": "Common in upland forests and dry to well-drained sites across much of the southeastern and eastern United States.",
    "uses": "Important timber species and wildlife habitat tree.",
    "unique": "Needles are usually held in bundles rather than as a broadleaf blade.",
    "category": "needles",
    "accent": "#4d9b3f",
    "badges": [
      "Needles",
      "Timber",
      "Evergreen"
    ],
    "texture": "./assets/specimens/shortleaf-pine.png",
    "bump": "./assets/specimens/shortleaf-pine-bump.png",
    "aspect": 0.3302
  },
  {
    "id": "southern-red-oak",
    "common": "Southern Red Oak",
    "scientific": "Quercus falcata",
    "leafType": "Simple broadleaf",
    "margin": "Pointed lobes",
    "venation": "Pinnate",
    "habitat": "Common in dry upland forests and mixed hardwood stands in the southeastern United States.",
    "uses": "Provides acorns for wildlife and hardwood timber value.",
    "unique": "Leaves are variable but often have pointed lobes and a longer terminal lobe.",
    "category": "lobed",
    "accent": "#527d48",
    "badges": [
      "Acorns",
      "Pointed lobes",
      "Hardwood"
    ],
    "texture": "./assets/specimens/southern-red-oak.png",
    "bump": "./assets/specimens/southern-red-oak-bump.png",
    "aspect": 0.669
  },
  {
    "id": "sweetgum",
    "common": "Sweetgum",
    "scientific": "Liquidambar styraciflua",
    "leafType": "Simple broadleaf",
    "margin": "Finely serrated lobes",
    "venation": "Palmate",
    "habitat": "Common in moist forests, bottomlands, and disturbed sites, and widely planted as an ornamental tree.",
    "uses": "Provides shade and wildlife value; wood is used for veneer, plywood, and pulpwood.",
    "unique": "Star-shaped leaves with five pointed lobes and palmate veins.",
    "category": "lobed",
    "accent": "#7dc956",
    "badges": [
      "Star-shaped",
      "Shade tree",
      "Palmate"
    ],
    "texture": "./assets/specimens/sweetgum.png",
    "bump": "./assets/specimens/sweetgum-bump.png",
    "aspect": 0.7726
  },
  {
    "id": "tulip-poplar",
    "common": "Tulip Poplar",
    "scientific": "Liriodendron tulipifera",
    "leafType": "Simple broadleaf",
    "margin": "Mostly entire with lobed shape",
    "venation": "Palmate to pinnate pattern",
    "habitat": "Common in rich, moist woods and coves; often grows very tall and straight.",
    "uses": "Valued for timber and ornamental use; flowers support pollinators.",
    "unique": "Leaves have a distinctive squared-off top that helps separate it from maples.",
    "category": "lobed",
    "accent": "#70a95f",
    "badges": [
      "Tall tree",
      "Squared leaf",
      "Timber"
    ],
    "texture": "./assets/specimens/tulip-poplar.png",
    "bump": "./assets/specimens/tulip-poplar-bump.png",
    "aspect": 0.8797
  },
  {
    "id": "white-oak",
    "common": "White Oak",
    "scientific": "Quercus alba",
    "leafType": "Simple broadleaf",
    "margin": "Rounded lobes",
    "venation": "Pinnate",
    "habitat": "Common in upland forests and a wide range of well-drained soils.",
    "uses": "Acorns feed wildlife; wood is highly valued for barrels, flooring, furniture, and construction.",
    "unique": "Leaves have rounded lobes, unlike many red oaks with pointed lobes.",
    "category": "lobed",
    "accent": "#5d8f54",
    "badges": [
      "Acorns",
      "Rounded lobes",
      "Barrel wood"
    ],
    "texture": "./assets/specimens/white-oak.png",
    "bump": "./assets/specimens/white-oak-bump.png",
    "aspect": 0.5476
  },
  {
    "id": "winged-elm",
    "common": "Winged Elm",
    "scientific": "Ulmus alata",
    "leafType": "Simple broadleaf",
    "margin": "Double-serrated",
    "venation": "Pinnate",
    "habitat": "Often found in dry uplands, old fields, roadsides, and woodland edges.",
    "uses": "Provides wildlife value and has been used for wood products, though it is usually a smaller elm.",
    "unique": "Leaves are small to medium, serrated, and asymmetrical at the base; twigs may have corky wings.",
    "category": "serrated",
    "accent": "#6aa84e",
    "badges": [
      "Serrated",
      "Corky wings",
      "Elm"
    ],
    "texture": "./assets/specimens/winged-elm.png",
    "bump": "./assets/specimens/winged-elm-bump.png",
    "aspect": 0.7406
  }
];

const state = { selectedId: 'american-beech', autoRotate: true, depth: 0.08, curve: 0.09, size: 3.8, filter: 'all', fullscreen: false };
const els = {
  viewer: document.getElementById('viewer'), carousel: document.getElementById('leafCarousel'),
  commonName: document.getElementById('commonName'), scientificName: document.getElementById('scientificName'),
  leafType: document.getElementById('leafType'), leafMargin: document.getElementById('leafMargin'), venation: document.getElementById('venation'),
  habitatText: document.getElementById('habitatText'), usesText: document.getElementById('usesText'), uniqueText: document.getElementById('uniqueText'),
  modelStatus: document.getElementById('modelStatus'), loadingOverlay: document.getElementById('loadingOverlay'),
  rotateToggle: document.getElementById('rotateToggle'), resetCamera: document.getElementById('resetCamera'), themeToggle: document.getElementById('themeToggle'),
  fullscreenBtn: document.getElementById('fullscreenBtn'), fullscreenModal: document.getElementById('fullscreenModal'), fullscreenMount: document.getElementById('fullscreenMount'), closeFullscreen: document.getElementById('closeFullscreen'),
  depthSlider: document.getElementById('depthSlider'), curveSlider: document.getElementById('curveSlider'), sizeSlider: document.getElementById('sizeSlider'),
  badges: document.getElementById('badges'), idPoints: document.getElementById('idPoints'),
  compareA: document.getElementById('compareA'), compareB: document.getElementById('compareB'), compareBox: document.getElementById('compareBox'),
  filterChips: document.getElementById('filterChips'), sheetTitle: document.getElementById('sheetTitle'), sheetGrid: document.getElementById('sheetGrid')
};
let scene, camera, renderer, controls, specimenGroup;
let fsScene, fsCamera, fsRenderer, fsControls, fsGroup;
const textureLoader = new THREE.TextureLoader();

initUI(); initThree(false); initThree(true); initScrollAnimations(); selectSpecies('american-beech'); animate();


function initScrollAnimations(){
  const items = document.querySelectorAll('.scroll-reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) {
        el.classList.add('in-view');
        el.classList.remove('leaving-up');
      } else {
        const movedAbove = entry.boundingClientRect.top < 0;
        el.classList.remove('in-view');
        if (movedAbove) el.classList.add('leaving-up');
        else el.classList.remove('leaving-up');
      }
    });
  }, { threshold: 0.18, rootMargin: '-4% 0px -8% 0px' });

  items.forEach(el => observer.observe(el));
}

function initUI(){
  renderFilterChips(); renderCarousel(); renderCompareSelectors();
  els.rotateToggle.addEventListener('click',()=>{state.autoRotate=!state.autoRotate;els.rotateToggle.textContent=state.autoRotate?'Pause rotation':'Auto rotate';});
  els.resetCamera.addEventListener('click',()=>resetCamera(false));
  els.themeToggle.addEventListener('click',()=>{document.body.classList.toggle('light');els.themeToggle.textContent=document.body.classList.contains('light')?'Dark mode':'Light mode';renderer.setClearColor(document.body.classList.contains('light')?0xf6f3e8:0x06110c,0);});
  els.fullscreenBtn.addEventListener('click',()=>{state.fullscreen=true;els.fullscreenModal.classList.add('open');selectSpecies(state.selectedId,false);});
  els.closeFullscreen.addEventListener('click',()=>{state.fullscreen=false;els.fullscreenModal.classList.remove('open');clearGroup(fsGroup);});
  [els.depthSlider,els.curveSlider,els.sizeSlider].forEach(slider=>{slider.addEventListener('input',()=>{state.depth=parseFloat(els.depthSlider.value);state.curve=parseFloat(els.curveSlider.value);state.size=parseFloat(els.sizeSlider.value);selectSpecies(state.selectedId,false);});});
  els.compareA.addEventListener('change',renderCompareBox); els.compareB.addEventListener('change',renderCompareBox);
}

function initThree(fullscreen){
  const mount = fullscreen ? els.fullscreenMount : els.viewer;
  const sc = new THREE.Scene(); sc.fog=new THREE.FogExp2(0x07110d,0.032);
  const cam = new THREE.PerspectiveCamera(42, mount.clientWidth / Math.max(mount.clientHeight,1), 0.01, 1000); cam.position.set(0,0.6,6);
  const rend = new THREE.WebGLRenderer({antialias:true,alpha:true}); rend.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); rend.setSize(mount.clientWidth, mount.clientHeight); rend.outputEncoding=THREE.sRGBEncoding; rend.shadowMap.enabled=true; rend.shadowMap.type=THREE.PCFSoftShadowMap; rend.setClearColor(0x06110c,0); mount.appendChild(rend.domElement);
  const ctr = new THREE.OrbitControls(cam,rend.domElement); ctr.enableDamping=true; ctr.dampingFactor=0.075; ctr.enablePan=false; ctr.minDistance=2.2; ctr.maxDistance=10; ctr.target.set(0,0.05,0);
  sc.add(new THREE.AmbientLight(0xffffff,0.78));
  const key=new THREE.DirectionalLight(0xfff2d0,1.45); key.position.set(4,7,5); key.castShadow=true; sc.add(key);
  const fill=new THREE.DirectionalLight(0xbaffc8,0.45); fill.position.set(-5,2.2,3); sc.add(fill);
  const rim=new THREE.DirectionalLight(0xdff7ff,1.05); rim.position.set(0,3,-6); sc.add(rim);
  const geo=new THREE.CircleGeometry(3.3,64); const mat=new THREE.MeshBasicMaterial({color:0x8fb374,transparent:true,opacity:0.08,side:THREE.DoubleSide}); const floor=new THREE.Mesh(geo,mat); floor.rotation.x=-Math.PI/2; floor.position.y=-2.05; sc.add(floor);
  const grp=new THREE.Group(); sc.add(grp);
  if(fullscreen){fsScene=sc;fsCamera=cam;fsRenderer=rend;fsControls=ctr;fsGroup=grp;}else{scene=sc;camera=cam;renderer=rend;controls=ctr;specimenGroup=grp;}
  window.addEventListener('resize',onResize);
}

function renderFilterChips(){
  const filters=[['all','All'],['simple','Simple'],['compound','Compound'],['needles','Needles'],['lobed','Lobed'],['serrated','Serrated']];
  els.filterChips.innerHTML='';
  filters.forEach(([key,label])=>{const b=document.createElement('button');b.type='button';b.className=`filter-chip ${state.filter===key?'active':''}`;b.textContent=label;b.addEventListener('click',()=>{state.filter=key;renderFilterChips();renderCarousel();});els.filterChips.appendChild(b);});
}

function renderCarousel(){
  els.carousel.innerHTML='';
  const visible=species.filter(item=>state.filter==='all'||item.category===state.filter);
  visible.forEach(item=>{const card=document.createElement('button');card.type='button';card.className=`specimen-card ${item.id===state.selectedId?'active':''} ${item.texture?'':'disabled'}`;card.style.setProperty('--accent', item.accent || '#74d35c');card.innerHTML=`<div class="thumb">${item.texture?`<img src="${item.texture}" alt="${item.common} specimen">`:''}</div><h3>${item.common}</h3><p><em>${item.scientific}</em></p><span class="badge">${item.texture?'Specimen':'Add later'}</span>`;card.addEventListener('click',()=>selectSpecies(item.id));els.carousel.appendChild(card);});
}

function renderCompareSelectors(){
  const opts=species.filter(s=>s.texture).map(s=>`<option value="${s.id}">${s.common}</option>`).join('');
  els.compareA.innerHTML=opts; els.compareB.innerHTML=opts;
  els.compareA.value='red-maple'; els.compareB.value='sweetgum';
  renderCompareBox();
}

function renderCompareBox(){
  const a=species.find(s=>s.id===els.compareA.value)||species[0];
  const b=species.find(s=>s.id===els.compareB.value)||species[1];

  const card = (s) => `
    <div class="compare-card" style="--accent:${s.accent || '#74d35c'}">
      <div class="compare-preview">
        ${s.texture ? `<img src="${s.texture}" alt="${s.common} preview">` : ''}
      </div>
      <div>
        <h4>${s.common}</h4>
        <p><strong>Type:</strong> ${s.leafType||'Coming soon'}</p>
        <p><strong>Margin:</strong> ${s.margin||'Coming soon'}</p>
        <p><strong>Venation:</strong> ${s.venation||'Coming soon'}</p>
      </div>
    </div>
  `;

  els.compareBox.innerHTML = card(a) + card(b);
}

function selectSpecies(id,reset=true){
  const item=species.find(entry=>entry.id===id)||species[0]; state.selectedId=item.id; document.documentElement.style.setProperty('--accent', item.accent || '#74d35c');
  renderCarousel(); updateInfo(item);
  els.viewer.classList.add('is-changing'); document.querySelector('.info-card').classList.add('is-changing');
  setTimeout(()=>{loadSpecimen(item,specimenGroup,false,reset); if(state.fullscreen) loadSpecimen(item,fsGroup,true,true); els.viewer.classList.remove('is-changing'); document.querySelector('.info-card').classList.remove('is-changing');},180);
}

function loadSpecimen(item,group,fullscreen,reset=true){
  clearGroup(group);
  if(!item.texture){els.modelStatus.textContent=`${item.common} is ready for a specimen image.`; els.loadingOverlay.classList.add('hidden'); return;}
  if(!fullscreen) els.loadingOverlay.classList.remove('hidden');
  Promise.all([loadTexture(item.texture),loadTexture(item.bump)]).then(([texture,bumpTexture])=>{const mesh=createPhotoLeafMesh(item,texture,bumpTexture); group.add(mesh); if(reset)resetCamera(fullscreen); if(!fullscreen){els.modelStatus.textContent=`${item.common} specimen ready.`; els.loadingOverlay.classList.add('hidden');} }).catch(error=>{console.error(error); if(!fullscreen){els.modelStatus.textContent='Could not load specimen texture.'; els.loadingOverlay.classList.add('hidden');} });
}

function loadTexture(path){return new Promise((resolve,reject)=>{textureLoader.load(path,texture=>{texture.encoding=THREE.sRGBEncoding; texture.anisotropy=(renderer||fsRenderer).capabilities.getMaxAnisotropy(); texture.wrapS=THREE.ClampToEdgeWrapping; texture.wrapT=THREE.ClampToEdgeWrapping; resolve(texture);},undefined,reject);});}

function createPhotoLeafMesh(item,texture,bumpTexture){
  const group=new THREE.Group(); const aspect=item.aspect||0.75; let width,height; if(aspect>=1){width=state.size;height=state.size/aspect;}else{height=state.size;width=state.size*aspect;}
  const geo=new THREE.PlaneGeometry(width,height,160,160); curveGeometry(geo,item.id,state.curve,state.depth); geo.computeVertexNormals();
  const mat=new THREE.MeshPhysicalMaterial({map:texture,bumpMap:bumpTexture,bumpScale:0.055,displacementMap:bumpTexture,displacementScale:state.depth*0.14,transparent:true,alphaTest:0.08,roughness:0.82,metalness:0,clearcoat:0.05,clearcoatRoughness:0.95,side:THREE.DoubleSide,depthWrite:true});
  const leaf=new THREE.Mesh(geo,mat); leaf.castShadow=true; leaf.receiveShadow=true; group.add(leaf);
  group.rotation.x=-0.035; group.rotation.z=item.id.includes('hornbeam')?0.02:item.id.includes('sycamore')?-0.02:0; return group;
}

function curveGeometry(geometry,id,curve,depth){const pos=geometry.attributes.position; const halfW=geometry.parameters.width/2; const halfH=geometry.parameters.height/2; for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),nx=x/Math.max(0.001,halfW),ny=y/Math.max(0.001,halfH); let z; if(id.includes('sycamore')||id.includes('redbud')||id.includes('maple')||id.includes('sweetgum')||id.includes('tulip')){z=curve*(0.33*Math.sin(ny*Math.PI*0.9)+0.16*Math.cos(nx*Math.PI*1.4));}else if(id.includes('hornbeam')||id.includes('cherry')||id.includes('hickory')||id.includes('mulberry')||id.includes('elm')){z=curve*(0.44*Math.sin(ny*Math.PI*0.85)-0.18*nx*nx)+0.012*Math.sin(nx*24);}else if(id.includes('dogwood')||id.includes('persimmon')||id.includes('gum')||id.includes('oak')){z=curve*(0.38*Math.sin(ny*Math.PI*0.8)-0.12*nx*nx);}else{z=curve*(0.42*Math.sin(ny*Math.PI*0.8)-0.20*nx*nx);} z+=depth*0.08*Math.exp(-(nx*nx*4.0)); pos.setZ(i,z);} pos.needsUpdate=true;}

function updateInfo(item){
  els.commonName.textContent=item.common; els.scientificName.innerHTML=`<em>${item.scientific}</em>`; els.leafType.textContent=item.leafType||'Coming soon'; els.leafMargin.textContent=item.margin||'Coming soon'; els.venation.textContent=item.venation||'Coming soon'; els.habitatText.textContent=item.habitat||'Add habitat after this specimen is added.'; els.usesText.textContent=item.uses||'Add uses after this specimen is added.'; els.uniqueText.textContent=item.unique||'Add identification notes after this specimen is added.';
  els.badges.innerHTML=(item.badges||[]).map(x=>`<span class="info-badge">${x}</span>`).join('');
  els.idPoints.innerHTML=[`Leaf type: ${item.leafType||'Coming soon'}`,`Margin: ${item.margin||'Coming soon'}`,`Venation: ${item.venation||'Coming soon'}`].map(x=>`<div>${x}</div>`).join('');
  els.sheetTitle.textContent=`${item.common} specimen sheet`;
  els.sheetGrid.innerHTML=[
    ['Common name',item.common],['Scientific name',item.scientific],['Leaf type',item.leafType||'Coming soon'],['Margin',item.margin||'Coming soon'],['Venation',item.venation||'Coming soon'],['Category',item.category||'All'],['Habitat',item.habitat||'Coming soon'],['Key note',item.unique||'Coming soon']
  ].map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('');
}

function clearGroup(group){if(!group)return; while(group.children.length){const child=group.children.pop(); disposeObject(child);}}
function disposeObject(object){object.traverse?.(child=>{if(child.geometry)child.geometry.dispose(); if(child.material){if(Array.isArray(child.material))child.material.forEach(disposeMaterial); else disposeMaterial(child.material);}});}
function disposeMaterial(material){Object.keys(material).forEach(key=>{if(material[key]&&material[key].isTexture)material[key].dispose();}); material.dispose?.();}
function resetCamera(fullscreen=false){const cam=fullscreen?fsCamera:camera, ctr=fullscreen?fsControls:controls, grp=fullscreen?fsGroup:specimenGroup; cam.position.set(0,0.6,6); ctr.target.set(0,0.05,0); ctr.update(); grp.rotation.set(0,0,0);}
function onResize(){if(renderer&&camera){const w=els.viewer.clientWidth,h=els.viewer.clientHeight; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);} if(fsRenderer&&fsCamera){const w=els.fullscreenMount.clientWidth||window.innerWidth,h=els.fullscreenMount.clientHeight||window.innerHeight; fsCamera.aspect=w/h; fsCamera.updateProjectionMatrix(); fsRenderer.setSize(w,h);}}
function animate(){requestAnimationFrame(animate); if(state.autoRotate&&specimenGroup)specimenGroup.rotation.y+=0.004; if(state.autoRotate&&fsGroup)fsGroup.rotation.y+=0.004; controls?.update(); fsControls?.update(); renderer?.render(scene,camera); if(state.fullscreen) fsRenderer?.render(fsScene,fsCamera);}
