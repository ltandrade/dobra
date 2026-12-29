/* DOBRA — painel. Roda dentro do Photoshop (UXP) e também no navegador, como prévia. */
(function () {
  "use strict";

  var PS = null, UXP = null;
  try { PS = require("photoshop"); UXP = require("uxp"); } catch (e) { PS = null; }
  var WEB = !PS;

  var estado = { efeito: "onda", forca: 0.5, tamanho: 0.5, angulo: 0, semente: 7, mono: false, quadros: 12, duracao: 1.2, lado: 720 };
  var fonte = null;            /* imagem pequena para a prévia: {dados,w,h,comps} */
  var imgWeb = null;           /* imagem aberta no navegador */
  var prev = [], iPrev = 0, relogio = null, espera = null, ocupado = false, refazer = false;

  function $(id) { return document.getElementById(id); }
  function status(t) { $("status").textContent = t; }
  function nota(t, erro) { var n = $("nota"); n.textContent = t || ""; n.className = erro ? "nota erro" : "nota"; }
  function params(fase) { return { efeito: estado.efeito, forca: estado.forca, tamanho: estado.tamanho, angulo: estado.angulo, fase: fase, semente: estado.semente, mono: estado.mono }; }
  function pausa() { return new Promise(function (ok) { setTimeout(ok, 0); }); }

  /* ---------- interface ---------- */
  function chips(id, opcoes, chave, rotulo) {
    var caixa = $(id);
    opcoes.forEach(function (v) {
      var c = document.createElement("div"); c.className = "chip" + (estado[chave] === v ? " ativo" : ""); c.textContent = rotulo(v);
      c.addEventListener("click", function () {
        estado[chave] = v;
        Array.prototype.forEach.call(caixa.children, function (x) { x.className = "chip"; });
        c.className = "chip ativo"; agendar();
      });
      caixa.appendChild(c);
    });
  }
  function montar() {
    var cx = $("efeitos");
    Dobra.NOMES.forEach(function (nome) {
      var b = document.createElement("div"), s = document.createElement("span");
      b.className = "efeito" + (nome === estado.efeito ? " ativo" : ""); s.textContent = nome; b.appendChild(s);
      b.addEventListener("click", function () {
        estado.efeito = nome;
        Array.prototype.forEach.call(cx.children, function (x) { x.className = "efeito"; });
        b.className = "efeito ativo"; agendar();
      });
      cx.appendChild(b);
    });
    [["forca", 100, ""], ["tamanho", 100, ""], ["angulo", 1, "°"]].forEach(function (d) {
      var el = $(d[0]);
      function muda() { estado[d[0]] = Number(el.value) / d[1]; $("v-" + d[0]).textContent = el.value + d[2]; agendar(); }
      el.addEventListener("input", muda); el.addEventListener("change", muda);
    });
    $("mono").addEventListener("click", function () { estado.mono = !estado.mono; $("mono").className = estado.mono ? "chip ativo" : "chip"; agendar(); });
    $("sortear").addEventListener("click", function () { estado.semente = Math.floor(Math.random() * 9999); agendar(); });
    chips("g-quadros", [8, 12, 16, 24], "quadros", function (v) { return String(v); });
    chips("g-duracao", [0.8, 1.2, 2, 3], "duracao", function (v) { return String(v).replace(".", ",") + " s"; });
    chips("g-lado", [480, 720, 1080, 0], "lado", function (v) { return v ? v + " px" : "Original"; });
    $("aplicar").addEventListener("click", function () { tarefa(aplicar); });
    $("gif").addEventListener("click", function () { tarefa(salvarGif); });
    $("video").addEventListener("click", function () { tarefa(montarVideo); });
    $("atualizar").addEventListener("click", function () { fonte = null; agendar(); });
    if (WEB) {
      document.body.className = "web";
      var l = document.createElement("link"); l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&family=Roboto+Mono:wght@400;500&display=swap";
      document.head.appendChild(l);
      $("arquivo").addEventListener("change", function (ev) {
        var f = ev.target.files && ev.target.files[0]; if (!f) return;
        var im = new Image(); im.onload = function () { imgWeb = im; fonte = null; agendar(); }; im.src = URL.createObjectURL(f);
      });
    }
  }

  /* ---------- prévia ---------- */
  function agendar() { clearTimeout(espera); espera = setTimeout(previa, 160); }
  function tocar() {
    clearInterval(relogio); if (!prev.length) return;
    iPrev = 0; $("previa").src = prev[0];
    relogio = setInterval(function () { iPrev = (iPrev + 1) % prev.length; $("previa").src = prev[iPrev]; }, Math.max(40, estado.duracao * 1000 / prev.length));
  }
  function previa() {
    if (ocupado) { refazer = true; return; }
    ocupado = true;
    host.previa().then(function (lista) {
      if (lista && lista.length) { prev = lista; tocar(); status(estado.efeito + " ✦ " + lista.length + " quadros"); }
    }).catch(function (e) { status(String(e && e.message || e)); })
      .then(function () { ocupado = false; if (refazer) { refazer = false; agendar(); } });
  }
  function tarefa(fn) {
    if (ocupado) { nota("Um instante, ainda estou calculando."); return; }
    ocupado = true; nota("Trabalhando…");
    Array.prototype.forEach.call(document.querySelectorAll(".btn"), function (b) { b.className += " parado"; });
    pausa().then(fn).then(function (msg) { nota(msg || "Pronto."); })
      .catch(function (e) { nota(String(e && e.message || e), true); })
      .then(function () {
        ocupado = false;
        Array.prototype.forEach.call(document.querySelectorAll(".btn"), function (b) { b.className = b.className.replace(/ parado/g, ""); });
      });
  }
  function rgb3(d, w, h, comps) {            /* RGBA -> RGB sobre off-white, para JPEG e GIF */
    if (comps === 3) return d;
    var o = new Uint8Array(w * h * 3), i, n = w * h;
    for (i = 0; i < n; i++) { var a = d[i * 4 + 3] / 255; o[i * 3] = d[i * 4] * a + 244 * (1 - a); o[i * 3 + 1] = d[i * 4 + 1] * a + 242 * (1 - a); o[i * 3 + 2] = d[i * 4 + 2] * a + 237 * (1 - a); }
    return o;
  }
  function nPrevia() { return Math.min(estado.quadros, 12); }

  /* ---------- Photoshop ---------- */
  var hostPS = {
    camada: function () {
      var doc = PS.app.activeDocument; if (!doc) throw new Error("Abra uma imagem no Photoshop.");
      var cam = doc.activeLayers && doc.activeLayers[0]; if (!cam) throw new Error("Selecione uma camada.");
      return { doc: doc, cam: cam };
    },
    ler: function (alvo, lado, fosco) {     /* pixels da camada; lado = maior lado desejado (0 = original) */
      var b = alvo.cam.bounds, bw = b.right - b.left, bh = b.bottom - b.top;
      if (bw < 1 || bh < 1) throw new Error("A camada está vazia.");
      var op = { documentID: alvo.doc.id, layerID: alvo.cam.id, sourceBounds: { left: b.left, top: b.top, right: b.right, bottom: b.bottom }, colorSpace: "RGB", componentSize: 8 };
      if (fosco) op.applyAlpha = true;
      if (lado && Math.max(bw, bh) > lado) op.targetSize = bw >= bh ? { width: lado } : { height: lado };
      return PS.imaging.getPixels(op).then(function (r) {
        var im = r.imageData;
        return im.getData({ chunky: true }).then(function (d) {
          var res = { dados: new Uint8Array(d), w: im.width, h: im.height, comps: im.components, perfil: im.colorProfile, left: b.left, top: b.top };
          im.dispose(); return res;
        });
      });
    },
    jpeg: function (d, w, h) {
      return PS.imaging.createImageDataFromBuffer(d, { width: w, height: h, components: 3, colorSpace: "RGB" }).then(function (im) {
        return PS.imaging.encodeImageData({ imageData: im, base64: true }).then(function (b64) { im.dispose(); return "data:image/jpeg;base64," + b64; });
      });
    },
    previa: function () {
      var self = this;
      return PS.core.executeAsModal(async function () {
        if (!fonte) fonte = await self.ler(self.camada(), 300, true);
        var n = nPrevia(), lista = [], i;
        for (i = 0; i < n; i++) {
          var o = Dobra.aplicar(fonte.dados, fonte.w, fonte.h, fonte.comps, params(i / n));
          lista.push(await self.jpeg(rgb3(o, fonte.w, fonte.h, fonte.comps), fonte.w, fonte.h));
        }
        return lista;
      }, { commandName: "Dobra · prévia" });
    },
    gravar: async function (docID, camID, d, src, nome) {
      var im = await PS.imaging.createImageDataFromBuffer(d, { width: src.w, height: src.h, components: src.comps, colorSpace: "RGB", colorProfile: src.perfil });
      await PS.imaging.putPixels({ documentID: docID, layerID: camID, imageData: im, targetBounds: { left: src.left, top: src.top }, replace: true, commandName: nome });
      im.dispose();
    }
  };

  function limite(src) { if (src.w * src.h > 12000000) throw new Error("Imagem acima de 12 MP. Reduza o tamanho ou trabalhe numa cópia menor."); }

  async function aplicar() {
    if (WEB) { var s = await hostWeb.ler(0); return hostWeb.mostrar(Dobra.aplicar(s.dados, s.w, s.h, 4, params(0)), s.w, s.h, "dobra-" + estado.efeito + ".png"); }
    return PS.core.executeAsModal(async function () {
      var alvo = hostPS.camada();
      if (alvo.cam.kind && String(alvo.cam.kind) !== "pixel") throw new Error("Rasterize a camada antes (precisa ser camada de pixels).");
      var src = await hostPS.ler(alvo, 0, false); limite(src);
      var out = Dobra.aplicar(src.dados, src.w, src.h, src.comps, params(0));
      await hostPS.gravar(alvo.doc.id, alvo.cam.id, out, src, "Dobra · " + estado.efeito);
      fonte = null;
      return "Aplicado: " + estado.efeito + ". Desfaça com ⌘Z.";
    }, { commandName: "Dobra · " + estado.efeito });
  }

  async function quadros(src) {
    var n = estado.quadros, lista = [], i;
    for (i = 0; i < n; i++) { lista.push(Dobra.aplicar(src.dados, src.w, src.h, src.comps, params(i / n))); nota("Quadro " + (i + 1) + " de " + n + "…"); await pausa(); }
    return lista;
  }

  async function salvarGif() {
    var atraso = Math.max(2, Math.round(estado.duracao * 100 / estado.quadros));
    if (WEB) {
      var s = await hostWeb.ler(estado.lado || 1080), fr = (await quadros(s)).map(function (q) { return rgb3(q, s.w, s.h, 4); });
      return hostWeb.baixar(DobraGIF.codificar(fr, s.w, s.h, 3, atraso), "dobra-" + estado.efeito + ".gif", "image/gif");
    }
    var arq = await UXP.storage.localFileSystem.getFileForSaving("dobra-" + estado.efeito + ".gif", { types: ["gif"] });
    if (!arq) return "Cancelado.";
    var src = await PS.core.executeAsModal(function () { return hostPS.ler(hostPS.camada(), estado.lado, true); }, { commandName: "Dobra · GIF" });
    limite(src);
    var lista = await quadros(src);
    nota("Montando o GIF…"); await pausa();
    var bytes = DobraGIF.codificar(lista, src.w, src.h, src.comps, atraso);
    await arq.write(bytes.buffer, { format: UXP.storage.formats.binary });
    return "GIF salvo: " + arq.name + " (" + estado.quadros + " quadros, " + src.w + "×" + src.h + ").";
  }

  async function montarVideo() {
    return PS.core.executeAsModal(async function () {
      var src = await hostPS.ler(hostPS.camada(), estado.lado, true); limite(src);
      src.left = 0; src.top = 0;
      var novo = await PS.app.createDocument({ width: src.w, height: src.h, resolution: 72, mode: "RGBColorMode", fill: "transparent", name: "Dobra · " + estado.efeito });
      var n = estado.quadros, i;
      for (i = 0; i < n; i++) {
        var cam = i === 0 ? novo.layers[0] : await novo.createLayer({ name: "Quadro " + (i + 1) });
        if (i === 0) cam.name = "Quadro 1";
        await hostPS.gravar(novo.id, cam.id, Dobra.aplicar(src.dados, src.w, src.h, src.comps, params(i / n)), src, "Dobra · quadro");
      }
      var ok = true, atraso = Math.max(0.02, estado.duracao / n);
      try {
        await PS.action.batchPlay([{ _obj: "makeFrameAnimation" }, { _obj: "animationFramesFromLayers" }], {});
        await PS.action.batchPlay([{ _obj: "animationSelectAll" },
          { _obj: "set", _target: [{ _ref: "animationFrameClass", _enum: "ordinal", _value: "targetEnum" }], to: { _obj: "animationFrameClass", animationFrameDelay: atraso } },
          { _obj: "set", _target: [{ _ref: "animationClass", _enum: "ordinal", _value: "targetEnum" }], to: { _obj: "animationClass", animationLoopEnum: { _enum: "animationLoopType", _value: "animationLoopForever" } } }], {});
      } catch (e) { ok = false; }
      return ok ? "Documento novo com " + n + " quadros e linha do tempo. Agora: Arquivo › Exportar › Renderizar vídeo."
                : "Documento novo com " + n + " camadas. Abra Janela › Linha do tempo › Criar animação de quadros › Criar quadros a partir de camadas, e depois Renderizar vídeo.";
    }, { commandName: "Dobra · vídeo" });
  }

  /* ---------- navegador (prévia do painel) ---------- */
  var hostWeb = {
    tela: function (lado) {
      var c = document.createElement("canvas"), g, w, h;
      if (imgWeb) { var k = lado ? Math.min(1, lado / Math.max(imgWeb.width, imgWeb.height)) : 1; w = Math.max(1, Math.round(imgWeb.width * k)); h = Math.max(1, Math.round(imgWeb.height * k)); c.width = w; c.height = h; c.getContext("2d").drawImage(imgWeb, 0, 0, w, h); return c; }
      w = lado ? Math.round(lado * 0.8) : 960; h = lado || 1200; c.width = w; c.height = h; g = c.getContext("2d");   /* imagem de exemplo */
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#dad8d4"); gr.addColorStop(1, "#8f8a84"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "#f15831"; g.fillRect(0, h * 0.68, w, h * 0.32);
      g.fillStyle = "#665faa"; g.fillRect(w * 0.1, h * 0.74, w * 0.36, h * 0.2);
      g.fillStyle = "#d7df22"; g.beginPath(); g.arc(w * 0.72, h * 0.84, w * 0.17, 0, 7); g.fill();
      g.fillStyle = "#f4f2ed"; g.beginPath(); g.arc(w * 0.5, h * 0.36, w * 0.28, 0, 7); g.fill();
      g.fillStyle = "#1f1d1e"; g.font = "italic " + Math.round(w * 0.2) + "px 'Instrument Serif', Georgia, serif"; g.textAlign = "center"; g.fillText("dobra", w * 0.5, h * 0.4);
      for (var i = 0; i < 16; i++) g.fillRect(w * (i + 0.5) / 16, 0, Math.max(2, w * 0.006), h * 0.1);
      return c;
    },
    ler: function (lado) { var c = this.tela(lado), d = c.getContext("2d").getImageData(0, 0, c.width, c.height); return Promise.resolve({ dados: new Uint8Array(d.data.buffer), w: c.width, h: c.height, comps: 4 }); },
    url: function (d, w, h, tipo) { var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d"), im = g.createImageData(w, h); im.data.set(d); g.putImageData(im, 0, 0); return c.toDataURL(tipo || "image/jpeg", 0.85); },
    previa: async function () {
      if (!fonte) fonte = await this.ler(360);
      var n = nPrevia(), lista = [], i;
      for (i = 0; i < n; i++) { lista.push(this.url(Dobra.aplicar(fonte.dados, fonte.w, fonte.h, 4, params(i / n)), fonte.w, fonte.h)); if (i % 3 === 2) await pausa(); }
      return lista;
    },
    saida: function (src, nome) {
      var cx = $("saida-web"); cx.innerHTML = "";
      var im = document.createElement("img"); im.src = src; im.alt = nome; cx.appendChild(im);
      var a = document.createElement("a"); a.href = src; a.download = nome; a.className = "label"; a.textContent = "Baixar " + nome + " ↗"; cx.appendChild(a);
    },
    mostrar: function (d, w, h, nome) { this.saida(this.url(d, w, h, "image/png"), nome); return "Imagem pronta, logo aqui embaixo."; },
    baixar: function (bytes, nome, tipo) { this.saida(URL.createObjectURL(new Blob([bytes], { type: tipo })), nome); return "GIF pronto, logo aqui embaixo. No celular, toque e segure para salvar."; }
  };

  var host = WEB ? hostWeb : hostPS;

  montar();
  Dobra.carregar().then(function (modo) {
    $("versao").textContent = "v1.0 ✦ " + (WEB ? "prévia" : "photoshop") + (modo === "js" ? " ✦ js" : "");
    agendar();
    if (!WEB) { try { PS.action.addNotificationListener(["select", "open", "close", "make", "delete"], function () { fonte = null; agendar(); }); } catch (e) { } }
  }).catch(function (e) { status("Motor não carregou: " + (e && e.message || e)); });
})();
