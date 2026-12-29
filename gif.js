/* DOBRA — codificador de GIF animado em loop (GIF89a). Sem dependencias.
   quadros: lista de Uint8Array (w*h*comps, comps 3 ou 4). atrasoCs: centesimos de segundo por quadro. */
(function (root) {
  "use strict";

  /* paleta global por corte mediano, a partir de amostras de todos os quadros */
  function paleta(quadros, w, h, comps, max) {
    var total = w * h, passo = Math.max(1, Math.floor((total * quadros.length) / 160000));
    var am = [], f, i;
    for (f = 0; f < quadros.length; f++) {
      var q = quadros[f];
      for (i = (f * 7) % passo; i < total; i += passo) am.push((q[i * comps] << 16) | (q[i * comps + 1] << 8) | q[i * comps + 2]);
    }
    var caixas = [am];
    while (caixas.length < max) {
      var melhor = -1, faixa = -1, canal = 0, b, c;
      for (b = 0; b < caixas.length; b++) {
        var cx = caixas[b]; if (cx.length < 2) continue;
        for (c = 0; c < 3; c++) {
          var sh = 16 - 8 * c, mn = 255, mx = 0;
          for (i = 0; i < cx.length; i++) { var v = (cx[i] >> sh) & 255; if (v < mn) mn = v; if (v > mx) mx = v; }
          var peso = (mx - mn) * Math.sqrt(cx.length);
          if (peso > faixa) { faixa = peso; melhor = b; canal = c; }
        }
      }
      if (melhor < 0 || faixa <= 0) break;
      var alvo = caixas[melhor], s = 16 - 8 * canal;
      alvo.sort(function (x, y) { return ((x >> s) & 255) - ((y >> s) & 255); });
      var meio = alvo.length >> 1;
      caixas.splice(melhor, 1, alvo.slice(0, meio), alvo.slice(meio));
    }
    var pal = new Uint8Array(256 * 3);
    for (b = 0; b < caixas.length; b++) {
      var k = caixas[b], r = 0, g = 0, bl = 0;
      for (i = 0; i < k.length; i++) { r += (k[i] >> 16) & 255; g += (k[i] >> 8) & 255; bl += k[i] & 255; }
      var n = k.length || 1;
      pal[b * 3] = Math.round(r / n); pal[b * 3 + 1] = Math.round(g / n); pal[b * 3 + 2] = Math.round(bl / n);
    }
    return { pal: pal, n: caixas.length };
  }

  var BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function indexar(q, w, h, comps, pal, ncores, lut) {
    var out = new Uint8Array(w * h), x, y, i = 0, p = 0;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++, i++, p += comps) {
        var d = (BAYER4[((y & 3) << 2) | (x & 3)] - 7.5) * 0.9;          /* pontilhado leve contra faixas */
        var r = q[p] + d, g = q[p + 1] + d, b = q[p + 2] + d;
        r = r < 0 ? 0 : r > 255 ? 255 : r; g = g < 0 ? 0 : g > 255 ? 255 : g; b = b < 0 ? 0 : b > 255 ? 255 : b;
        var key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3), idx = lut[key];
        if (idx < 0) {
          var rr = (r & 248) + 4, gg = (g & 248) + 4, bb = (b & 248) + 4, best = 1e9, j;
          for (j = 0; j < ncores; j++) {
            var dr = pal[j * 3] - rr, dg = pal[j * 3 + 1] - gg, db = pal[j * 3 + 2] - bb, e = dr * dr * 2 + dg * dg * 4 + db * db;
            if (e < best) { best = e; idx = j; }
          }
          lut[key] = idx;
        }
        out[i] = idx;
      }
    }
    return out;
  }

  /* LZW do GIF, tabela de espalhamento classica */
  function lzw(indices, minCode, saida) {
    var HSIZE = 5003, htab = new Int32Array(HSIZE), codetab = new Int32Array(HSIZE);
    var clear = 1 << minCode, eoi = clear + 1, livre = clear + 2, nbits = minCode + 1, maxcode = (1 << nbits) - 1;
    var acc = 0, nacc = 0, bloco = new Uint8Array(255), nb = 0, i;
    function emite(code) {
      acc |= code << nacc; nacc += nbits;
      while (nacc >= 8) { bloco[nb++] = acc & 255; if (nb === 255) { saida.push(255); for (var k = 0; k < 255; k++) saida.push(bloco[k]); nb = 0; } acc >>>= 8; nacc -= 8; }
    }
    function limpa() { for (var k = 0; k < HSIZE; k++) htab[k] = -1; }
    saida.push(minCode); limpa(); emite(clear);
    var ent = indices[0];
    for (i = 1; i < indices.length; i++) {
      var c = indices[i], fcode = (c << 12) + ent, h = (c << 4) ^ ent;
      if (h >= HSIZE) h %= HSIZE;
      var achou = false;
      if (htab[h] === fcode) { ent = codetab[h]; achou = true; }
      else if (htab[h] >= 0) {
        var disp = h === 0 ? 1 : HSIZE - h;
        for (;;) { h -= disp; if (h < 0) h += HSIZE; if (htab[h] === fcode) { ent = codetab[h]; achou = true; break; } if (htab[h] < 0) break; }
      }
      if (achou) continue;
      emite(ent); ent = c;
      if (livre < 4096) {
        codetab[h] = livre++; htab[h] = fcode;
        if (livre > maxcode + 1 && nbits < 12) { nbits++; maxcode = (1 << nbits) - 1; }
      } else { emite(clear); limpa(); livre = clear + 2; nbits = minCode + 1; maxcode = (1 << nbits) - 1; }
    }
    emite(ent); emite(eoi);
    if (nacc > 0) { bloco[nb++] = acc & 255; }
    if (nb > 0) { saida.push(nb); for (i = 0; i < nb; i++) saida.push(bloco[i]); }
    saida.push(0);
  }

  function codificar(quadros, w, h, comps, atrasoCs) {
    var P = paleta(quadros, w, h, comps, 256), lut = new Int16Array(32768), i, f;
    for (i = 0; i < lut.length; i++) lut[i] = -1;
    var s = [];
    function u16(v) { s.push(v & 255, (v >> 8) & 255); }
    "GIF89a".split("").forEach(function (ch) { s.push(ch.charCodeAt(0)); });
    u16(w); u16(h); s.push(0xf7, 0, 0);                                    /* paleta global de 256 */
    for (i = 0; i < 768; i++) s.push(P.pal[i]);
    s.push(0x21, 0xff, 11); "NETSCAPE2.0".split("").forEach(function (ch) { s.push(ch.charCodeAt(0)); });
    s.push(3, 1, 0, 0, 0);                                                 /* repete para sempre */
    for (f = 0; f < quadros.length; f++) {
      s.push(0x21, 0xf9, 4, 0x04); u16(atrasoCs); s.push(0, 0);
      s.push(0x2c); u16(0); u16(0); u16(w); u16(h); s.push(0);
      lzw(indexar(quadros[f], w, h, comps, P.pal, P.n, lut), 8, s);
    }
    s.push(0x3b);
    return new Uint8Array(s);
  }

  root.DobraGIF = { codificar: codificar };
})(typeof window !== "undefined" ? window : globalThis);
