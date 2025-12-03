document.getElementById("ano").textContent = new Date().getFullYear();

const projetos = [
  {titulo:"Dashboard UI",desc:"Interface moderna com gráficos animados."},
  {titulo:"Landing Page",desc:"Página responsiva com transições suaves."},
  {titulo:"E‑commerce Front‑End",desc:"Catálogo, filtros e carrinho funcional."}
];

const grid = document.getElementById("gridProjetos");
projetos.forEach(p=>{
  const div=document.createElement("div");
  div.className="projeto";
  div.innerHTML=`<h3>${p.titulo}</h3><p>${p.desc}</p>`;
  grid.appendChild(div);
});
