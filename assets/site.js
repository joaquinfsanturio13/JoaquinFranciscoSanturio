(function () {
  var P = window.PROJECTS || [], C = window.CONTACT || {};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function img(src, alt, label){
    return src ? '<img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy">'
               : '<div class="ph" role="img" aria-label="'+esc(alt)+'"><span>'+esc(label||"Imagen")+'</span></div>';
  }
  var page = document.body.getAttribute("data-page");
  var current = new URLSearchParams(location.search).get("p");

  // Sidebar: lista de proyectos + contacto
  var list = document.getElementById("project-list");
  if (list) list.innerHTML = P.map(function(p){
    var on = page==="project" && p.slug===current ? ' class="active"' : '';
    return '<li><a href="proyecto.html?p='+esc(p.slug)+'"'+on+'>'+esc(p.title)+'</a></li>';
  }).join("");
  var social = document.getElementById("social");
  if (social) social.innerHTML =
    '<a href="mailto:'+esc(C.email)+'">Email</a>'+
    '<a href="'+esc(C.linkedin)+'" target="_blank" rel="noopener">LinkedIn</a>'+
    '<a href="'+esc(C.instagram)+'" target="_blank" rel="noopener">Instagram</a>'+
    '<a href="'+esc(C.behance)+'" target="_blank" rel="noopener">Behance</a>';
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  // Menú mobile
  var t = document.querySelector(".nav-toggle");
  if (t) t.addEventListener("click", function(){
    var open = document.body.classList.toggle("nav-open");
    t.setAttribute("aria-expanded", open);
  });

  // Home: grilla
  var grid = document.getElementById("grid");
  if (grid) grid.innerHTML = P.map(function(p){
    return '<a class="tile" href="proyecto.html?p='+esc(p.slug)+'">'+
      '<div class="tile-media">'+img(p.cover, p.title, p.title)+'</div>'+
      '<div class="tile-cap"><span class="t">'+esc(p.title)+'</span><span class="y">'+esc(p.year)+'</span></div></a>';
  }).join("");

  // Página de proyecto
  var art = document.getElementById("project");
  if (art) {
    var i = -1; P.forEach(function(p,k){ if(p.slug===current) i=k; });
    if (i<0) { art.innerHTML = '<h1>Proyecto no encontrado</h1><p><a href="index.html">Volver al inicio</a></p>'; return; }
    var p = P[i], next = P[(i+1)%P.length], prev = P[(i-1+P.length)%P.length];
    document.title = p.title + " — " + C.name;
    var meta = [p.year, p.client && "Cliente: "+p.client, p.materials && "Materiales: "+p.materials, p.role && "Rol: "+p.role]
      .filter(Boolean).map(esc).join(" / ");
    art.innerHTML =
      '<h1>'+esc(p.title)+'</h1><p class="meta">'+meta+'</p><p class="desc">'+esc(p.description)+'</p>'+
      '<div class="gallery">'+(p.images||[]).map(function(s,k){
        if (s && s.text) return '<h2 class="g-title">'+esc(s.text)+'</h2>';
        if (s && s.pair) return '<div class="g-pair">'+s.pair.map(function(x,j){return '<figure>'+img(x, p.title+" — imagen "+(k+1)+"."+(j+1))+'</figure>';}).join("")+'</div>';
        return '<figure>'+img(s, p.title+" — imagen "+(k+1), "Imagen "+(k+1))+'</figure>';}).join("")+'</div>'+
      '<nav class="pager"><a href="proyecto.html?p='+esc(prev.slug)+'">← '+esc(prev.title)+'</a><a href="proyecto.html?p='+esc(next.slug)+'">'+esc(next.title)+' →</a></nav>';
  }
})();
