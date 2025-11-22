import './styles.css';
import { createScene, startAnimation, setOnProjectClick } from './scene';

const container = document.getElementById('canvasWrap') as HTMLDivElement;
const { renderer, camera, scene } = createScene(container);

startAnimation(renderer, scene, camera);

// small demo projects list
const projects = [
  { id: 'p1', title: '3D Hero', desc: 'Interactive 3D hero with animated shapes', url: '#' },
  { id: 'p2', title: 'Product Viewer', desc: 'Real-time product viewer demo', url: '#' },
  { id: 'p3', title: 'Data Viz', desc: 'Animated 3D data visualizations', url: '#' }
];

const list = document.getElementById('projectList') as HTMLDivElement;
projects.forEach(p => {
  const card = document.createElement('button');
  card.className = 'proj-card';
  card.innerHTML = `<strong>${p.title}</strong><div class="small">${p.desc}</div>`;
  card.onclick = () => openOverlay(p);
  list.appendChild(card);
});

function openOverlay(p: any){
  const ov = document.getElementById('overlay')!;
  (document.getElementById('projTitle')!).textContent = p.title;
  (document.getElementById('projDesc')!).textContent = p.desc;
  (document.getElementById('projLink') as HTMLAnchorElement).href = p.url;
  ov.classList.remove('hidden');
  ov.setAttribute('aria-hidden','false');
}

document.getElementById('closeOverlay')!.onclick = () => {
  const ov = document.getElementById('overlay')!;
  ov.classList.add('hidden');
  ov.setAttribute('aria-hidden','true');
};

document.getElementById('viewProjects')!.addEventListener('click', () => {
  document.getElementById('projects')!.scrollIntoView({ behavior: 'smooth' });
});

// When scene triggers a project click (e.g., clicking a floating object)
setOnProjectClick((id: string) => {
  const p = projects.find(x => x.id === id) || projects[0];
  openOverlay(p);
});
