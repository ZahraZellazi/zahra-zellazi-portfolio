import * as THREE from "three";
const stage=document.querySelector("#stage");
document.querySelector("#year").textContent=new Date().getFullYear();
// Replace these placeholders before publishing.
const contact={email:"YOUR_EMAIL",linkedin:"https://www.linkedin.com/in/YOUR-LINKEDIN/",github:"https://github.com/YOUR-GITHUB"};
document.querySelector("#email").href=`mailto:${contact.email}`;
document.querySelector("#linkedin").href=contact.linkedin;
document.querySelector("#github").href=contact.github;
const menu=document.querySelector("#menu"),nav=document.querySelector("#nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
if(stage&&!matchMedia("(prefers-reduced-motion: reduce)").matches){try{
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=8.5;
const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setClearColor(0,0);stage.appendChild(renderer.domElement);
const group=new THREE.Group();scene.add(group);
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.12,5),new THREE.MeshPhysicalMaterial({color:0x8dbdff,metalness:.25,roughness:.16,transmission:.48,thickness:1.3,ior:1.25,transparent:true,opacity:.7,clearcoat:1}));
group.add(core);
const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35,2),new THREE.MeshBasicMaterial({color:0x75afff,wireframe:true,transparent:true,opacity:.13}));group.add(shell);
const edges=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15,2)),new THREE.LineBasicMaterial({color:0xb5d6ff,transparent:true,opacity:.3}));group.add(edges);
const pts=[],count=88;
for(let i=0;i<count;i++){const y=1-2*(i+.5)/count,r=Math.sqrt(1-y*y),a=Math.PI*(3-Math.sqrt(5))*i,rad=1.85+.28*Math.sin(i*2.1);pts.push(new THREE.Vector3(Math.cos(a)*r*rad,y*rad,Math.sin(a)*r*rad))}
group.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts),new THREE.PointsMaterial({color:0xa9d1ff,size:.043,transparent:true,opacity:.9})));
const lines=[];pts.forEach((p,i)=>{const near=pts.map((q,j)=>({j,d:p.distanceTo(q)})).filter(x=>x.j!==i).sort((a,b)=>a.d-b.d).slice(0,3);near.forEach(({j,d})=>{if(j>i&&d<1.25)lines.push(...p.toArray(),...pts[j].toArray())})});
const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lines,3));group.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x6ca8f5,transparent:true,opacity:.23})));
const ringMat=new THREE.MeshBasicMaterial({color:0x79b4ff,transparent:true,opacity:.22,side:THREE.DoubleSide});
const ring1=new THREE.Mesh(new THREE.TorusGeometry(2.15,.006,6,150),ringMat);ring1.rotation.set(1,.2,.1);group.add(ring1);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.42,.004,6,150),ringMat.clone());ring2.material.opacity=.12;ring2.rotation.set(.3,1,.6);group.add(ring2);
scene.add(new THREE.AmbientLight(0x9bbfff,1.2));const light=new THREE.PointLight(0x7db5ff,18,14);light.position.set(3,3,4);scene.add(light);
let px=0,py=0,tx=0,ty=0;stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.7;ty=((e.clientY-r.top)/r.height-.5)*.5});stage.addEventListener("pointerleave",()=>{tx=0;ty=0});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w<520?9.2:8.5;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(stage);resize();
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();px+=(tx-px)*.035;py+=(ty-py)*.035;group.rotation.y=t*.08+px;group.rotation.x=Math.sin(t*.17)*.07+py;core.rotation.y=-t*.12;core.rotation.x=Math.sin(t*.2)*.1;shell.rotation.y=-t*.04;shell.rotation.z=t*.03;ring1.rotation.z+=.0007;ring2.rotation.x+=.0003;renderer.render(scene,camera)}animate();
}catch(e){console.warn("3D scene unavailable",e)}}