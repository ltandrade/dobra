/* DOBRA — motor de distorcoes (C compilado). WebAssembly quando existe; senao, a mesma coisa em JavaScript. */
(function(root){
"use strict";
var WASM_B64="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";
var NOMES=["onda","derreter","fatias","rgb","esticar","ordenar","pontilhado","dobra","rasgo","linhas","redemoinho","mosaico"];
function b64bytes(s){
  var T=new Uint8Array(128),A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",i;
  for(i=0;i<64;i++)T[A.charCodeAt(i)]=i;
  var n=s.length,pad=(s.charAt(n-1)==="="?1:0)+(s.charAt(n-2)==="="?1:0),out=new Uint8Array(n/4*3-pad),o=0;
  for(i=0;i<n;i+=4){var v=T[s.charCodeAt(i)]<<18|T[s.charCodeAt(i+1)]<<12|T[s.charCodeAt(i+2)]<<6|T[s.charCodeAt(i+3)];
    if(o<out.length)out[o++]=v>>16&255; if(o<out.length)out[o++]=v>>8&255; if(o<out.length)out[o++]=v&255;}
  return out;
}
function asmFallback(){
  var env={setTempRet0:function(){},getTempRet0:function(){return 0;}};

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1024, "eyJpZCI6ImRvYnJhLmxvb3AiLCJuYW1lIjoiRG9icmEgXHUwMGI3IERpc3Rvclx1MDBlN1x1MDBmNWVzIGVtIGxvb3AiLCJ2ZXJzaW9uIjoiMS4wLjAiLCJhdXRob3IiOiJMZWFuZHJvIiwiZGVzY3JpcHRpb24iOiJEb3plIGRpc3Rvclx1MDBlN1x1MDBmNWVzIChvbmRhLCBkZXJyZXRlciwgZmF0aWFzLCBSR0IsIGVzdGljYXIsIG9yZGVuYXIsIHBvbnRpbGhhZG8sIGRvYnJhLCByYXNnbywgbGluaGFzLCByZWRlbW9pbmhvLCBtb3NhaWNvKS4gQSBmYXNlIHZhaSBkZSAwIGEgMSBlIGZlY2hhIG8gbG9vcDogcm9kZSBlbSBzZXF1XHUwMGVhbmNpYSBwYXJhIGdlcmFyIG9zIHF1YWRyb3MgZGUgdW0gR0lGIG91IHZcdTAwZWRkZW8uIiwia2luZCI6ImZpbHRlciIsImFyZWEiOiJjb250ZW50Iiwib3ZlcmxhcCI6MjU2LCJwYXJhbXMiOnsiZWZlaXRvIjp7InR5cGUiOiJjaG9pY2UiLCJvcHRpb25zIjpbIm9uZGEiLCJkZXJyZXRlciIsImZhdGlhcyIsInJnYiIsImVzdGljYXIiLCJvcmRlbmFyIiwicG9udGlsaGFkbyIsImRvYnJhIiwicmFzZ28iLCJsaW5oYXMiLCJyZWRlbW9pbmhvIiwibW9zYWljbyJdLCJkZWZhdWx0Ijoib25kYSJ9LCJmb3JjYSI6eyJ0eXBlIjoibnVtYmVyIiwibWluIjowLCJtYXgiOjEsImRlZmF1bHQiOjAuNX0sInRhbWFuaG8iOnsidHlwZSI6Im51bWJlciIsIm1pbiI6MCwibWF4IjoxLCJkZWZhdWx0IjowLjV9LCJhbmd1bG8iOnsidHlwZSI6Im51bWJlciIsIm1pbiI6LTE4MCwibWF4IjoxODAsImRlZmF1bHQiOjB9LCJmYXNlIjp7InR5cGUiOiJudW1iZXIiLCJtaW4iOjAsIm1heCI6MSwiZGVmYXVsdCI6MH0sInNlbWVudGUiOnsidHlwZSI6ImludCIsIm1pbiI6MCwibWF4Ijo5OTk5LCJkZWZhdWx0Ijo3fSwibW9ubyI6eyJ0eXBlIjoiYm9vbCIsImRlZmF1bHQiOmZhbHNlfX19AHkAeABjYW52YXNIZWlnaHQAZmF0aWFzAGxpbmhhcwBkZXJyZXRlcgBvcmRlbmFyAGVzdGljYXIAZWZlaXRvAG1vbm8AYW5ndWxvAHJlZGVtb2luaG8AdGFtYW5obwByYXNnbwBwb250aWxoYWRvAG1vc2FpY28AY2FudmFzV2lkdGgAc2VtZW50ZQBmYXNlAHJnYgBkb2JyYQBvbmRhAGZvcmNh");
  base64DecodeToExistingUint8Array(bufferView, 2112, "KAgAAK0HAACfBwAAHggAAL4HAAC2BwAA8gcAACIIAADsBwAApgcAANkHAAD9BwAAACAIKAIiCiowEDgYMhI6GgwsBCQOLgYmPBw0FD4eNhYDIwsrASEJKTMTOxsxETkZDy8HJw0tBSU/HzcXPR01FfT9dD+q8XI/8tJtPw==");
}
function asmFunc(imports) {
 var buffer = new ArrayBuffer(393216);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var env = imports.env;
 var setTempRet0 = env.setTempRet0;
 var global$0 = 346336;
 var i64toi32_i32$HIGH_BITS = 0;
 function $1() {
  return 1;
 }
 
 function $3($0) {
  $0 = $0 | 0;
  return $4($0) | 0;
 }
 
 function $4($0) {
  var $1_1 = 0, $2 = 0;
  block1 : {
   $1_1 = HEAP32[560];
   if (!$1_1) {
    HEAP32[560] = 346336;
    $1_1 = 346336;
   }
   $2 = $1_1 + 15 & -16;
   $1_1 = $0 + $2 | 0;
   $0 = __wasm_memory_size() << 16;
   if ($1_1 >>> 0 <= $0 >>> 0) {
    break block1
   }
   if ((__wasm_memory_grow(($1_1 - $0 | 0) + 65535 >>> 16 | 0) | 0) != -1) {
    break block1
   }
   return 0;
  }
  HEAP32[560] = $1_1;
  return $2;
 }
 
 function $5($0, $1_1, $2, $3_1, $4_1, $5_1, $6_1, $7_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2 = $2 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6_1 = $6_1 | 0;
  $7_1 = $7_1 | 0;
  var $8_1 = Math_fround(0), $9 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $9 = global$0 - 32 | 0;
  global$0 = $9;
  $5_1 = 21;
  block : {
   if (($4_1 | 0) != 4) {
    break block
   }
   $10_1 = Math_imul($2, $3_1);
   $4_1 = $10_1 << 4;
   $5_1 = 22;
   if (($1_1 | 0) < ($4_1 | 0)) {
    break block
   }
   block2 : {
    if (HEAPU32[562] >= $4_1 >>> 0) {
     $11_1 = HEAP32[561];
     break block2;
    }
    $11_1 = $4($4_1);
    HEAP32[561] = $11_1;
    HEAP32[562] = $11_1 ? $4_1 : 0;
   }
   $5_1 = 23;
   if (!$11_1) {
    break block
   }
   if ($10_1) {
    $1_1 = 0 - ($10_1 << 4) | 0;
    $5_1 = $0;
    $4_1 = $11_1;
    while (1) {
     HEAP8[$4_1 | 0] = HEAPU8[$5_1 | 0];
     $4_1 = $4_1 + 1 | 0;
     $5_1 = $5_1 + 1 | 0;
     $1_1 = $1_1 + 1 | 0;
     if ($1_1) {
      continue
     }
     break;
    };
   }
   $5_1 = $6($6_1, $7_1, 1990);
   block5 : {
    if (($5_1 | 0) < 0) {
     break block5
    }
    if (HEAPU8[$5_1 + $6_1 | 0] != 34) {
     break block5
    }
    $13_1 = $5_1 + 1 | 0;
    $10_1 = $13_1 + $6_1 | 0;
    while (1) {
     $1_1 = 0;
     $5_1 = HEAP32[($12_1 << 2) + 2112 >> 2];
     $4_1 = HEAPU8[$5_1 | 0];
     block7 : {
      if ($4_1) {
       $14_1 = $5_1 + 1 | 0;
       $5_1 = 0;
       while (1) {
        if (($7_1 | 0) <= ($5_1 + $13_1 | 0)) {
         break block7
        }
        if (HEAPU8[$5_1 + $10_1 | 0] != ($4_1 & 255)) {
         break block7
        }
        $4_1 = $5_1 + $14_1 | 0;
        $1_1 = $5_1 + 1 | 0;
        $5_1 = $1_1;
        $4_1 = HEAPU8[$4_1 | 0];
        if ($4_1) {
         continue
        }
        break;
       };
      }
      if (HEAPU8[$1_1 + $10_1 | 0] == 34) {
       break block5
      }
     }
     $12_1 = $12_1 + 1 | 0;
     if (($12_1 | 0) != 12) {
      continue
     }
     break;
    };
    $12_1 = 0;
   }
   HEAP32[$9 >> 2] = $12_1;
   (wasm2js_i32$0 = $9, wasm2js_f32$0 = $7($6_1, $7_1, 2093, Math_fround(.5))), HEAPF32[wasm2js_i32$0 + 4 >> 2] = wasm2js_f32$0;
   (wasm2js_i32$0 = $9, wasm2js_f32$0 = $7($6_1, $7_1, 2020, Math_fround(.5))), HEAPF32[wasm2js_i32$0 + 8 >> 2] = wasm2js_f32$0;
   (wasm2js_i32$0 = $9, wasm2js_f32$0 = $7($6_1, $7_1, 2002, Math_fround(0.0))), HEAPF32[wasm2js_i32$0 + 12 >> 2] = wasm2js_f32$0;
   (wasm2js_i32$0 = $9, wasm2js_f32$0 = $7($6_1, $7_1, 2073, Math_fround(0.0))), HEAPF32[wasm2js_i32$0 + 16 >> 2] = wasm2js_f32$0;
   $8_1 = $7($6_1, $7_1, 2065, Math_fround(7.0));
   block9 : {
    if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
     $1_1 = ~~$8_1;
     break block9;
    }
    $1_1 = -2147483648;
   }
   HEAP32[$9 + 20 >> 2] = $1_1;
   $8_1 = $7($6_1, $7_1, 1997, Math_fround(0.0));
   HEAP32[$9 + 28 >> 2] = 240;
   HEAP32[$9 + 24 >> 2] = $8_1 > Math_fround(.5);
   $1_1 = $0;
   $8_1 = $7($6_1, $7_1, 2053, Math_fround($2 | 0));
   block11 : {
    if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
     $0 = ~~$8_1;
     break block11;
    }
    $0 = -2147483648;
   }
   $4_1 = $0;
   $8_1 = $7($6_1, $7_1, 1938, Math_fround($3_1 | 0));
   block13 : {
    if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
     $0 = ~~$8_1;
     break block13;
    }
    $0 = -2147483648;
   }
   $5_1 = $0;
   $8_1 = $7($6_1, $7_1, 1936, Math_fround(0.0));
   block15 : {
    if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
     $0 = ~~$8_1;
     break block15;
    }
    $0 = -2147483648;
   }
   $8_1 = $7($6_1, $7_1, 1934, Math_fround(0.0));
   block17 : {
    if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
     $6_1 = ~~$8_1;
     break block17;
    }
    $6_1 = -2147483648;
   }
   $5_1 = $11($1_1, $11_1, $2, $3_1, $4_1, $5_1, $0, $6_1, $9);
  }
  global$0 = $9 + 32 | 0;
  return $5_1 | 0;
 }
 
 function $6($0, $1_1, $2) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9 = 0, $10_1 = 0;
  while (1) {
   $5_1 = $2 + $3_1 | 0;
   $7_1 = $3_1 + 1 | 0;
   $3_1 = $7_1;
   if (HEAPU8[$5_1 | 0]) {
    continue
   }
   break;
  };
  $4_1 = $3_1 + 1 | 0;
  block4 : {
   if (($4_1 | 0) < ($1_1 | 0)) {
    $8_1 = $3_1 - 1 | 0;
    $9 = $1_1 + ($3_1 ^ -1) | 0;
    $10_1 = $0 + $3_1 | 0;
    $5_1 = $0 + 1 | 0;
    while (1) {
     block1 : {
      if (HEAPU8[$0 + $6_1 | 0] != 34) {
       break block1
      }
      $3_1 = 0;
      block3 : {
       block2 : {
        if (($7_1 | 0) == 1) {
         break block2
        }
        while (1) {
         if (HEAPU8[$3_1 + $5_1 | 0] != HEAPU8[$2 + $3_1 | 0]) {
          break block2
         }
         $3_1 = $3_1 + 1 | 0;
         if (($3_1 | 0) != ($8_1 | 0)) {
          continue
         }
         break;
        };
        break block3;
       }
       if (($7_1 | 0) != ($3_1 + 1 | 0)) {
        break block1
       }
      }
      if (HEAPU8[$6_1 + $10_1 | 0] != 34) {
       break block1
      }
      if (($1_1 | 0) <= ($4_1 | 0)) {
       break block4
      }
      while (1) {
       $3_1 = HEAPU8[$0 + $4_1 | 0];
       if (($3_1 | 0) != 58 & ($3_1 | 0) != 32) {
        break block4
       }
       $4_1 = $4_1 + 1 | 0;
       if (($1_1 | 0) > ($4_1 | 0)) {
        continue
       }
       break;
      };
      return $1_1;
     }
     $5_1 = $5_1 + 1 | 0;
     $4_1 = ($7_1 + $6_1 | 0) + 2 | 0;
     $6_1 = $6_1 + 1 | 0;
     if (($6_1 | 0) != ($9 | 0)) {
      continue
     }
     break;
    };
   }
   $4_1 = -1;
  }
  return $4_1;
 }
 
 function $7($0, $1_1, $2, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0;
  $4_1 = $6($0, $1_1, $2);
  if (($4_1 | 0) >= 0) {
   $2 = HEAPU8[$0 + $4_1 | 0];
   block3 : {
    if (($2 | 0) != 45) {
     $10_1 = Math_fround(1.0);
     if (($2 | 0) == 116) {
      return Math_fround(1.0)
     }
     if (($2 | 0) != 102) {
      break block3
     }
     return Math_fround(0.0);
    }
    $4_1 = $4_1 + 1 | 0;
    $10_1 = Math_fround(-1.0);
   }
   block5 : {
    if (($1_1 | 0) <= ($4_1 | 0)) {
     break block5
    }
    block9 : {
     block10 : {
      block8 : {
       $9 = HEAPU8[$0 + $4_1 | 0];
       $5_1 = $9 - 48 | 0;
       block7 : {
        if (($5_1 & 255) >>> 0 > 9) {
         break block7
        }
        $11_1 = $1_1 - 1 | 0;
        $12_1 = $0 + 1 | 0;
        $2 = $4_1;
        while (1) {
         $6_1 = Math_fround(Math_fround($6_1 * Math_fround(10.0)) + Math_fround($5_1 << 24 >> 24));
         if (($2 | 0) == ($11_1 | 0)) {
          break block8
         }
         $7_1 = 1;
         $5_1 = $2 + $12_1 | 0;
         $4_1 = $2 + 1 | 0;
         $2 = $4_1;
         $9 = HEAPU8[$5_1 | 0];
         $5_1 = $9 - 48 | 0;
         if (($5_1 & 255) >>> 0 <= 9) {
          continue
         }
         break;
        };
       }
       if (($9 | 0) != 46) {
        break block5
       }
       $2 = $4_1 + 1 | 0;
       if (($1_1 | 0) <= ($2 | 0)) {
        break block9
       }
       $5_1 = HEAPU8[$0 + $2 | 0] - 48 | 0;
       if (($5_1 & 255) >>> 0 > 9) {
        break block9
       }
       $2 = $4_1 + 2 | 0;
       $8_1 = Math_fround(.10000000149011612);
       while (1) {
        $6_1 = Math_fround(Math_fround($8_1 * Math_fround($5_1 << 24 >> 24)) + $6_1);
        if (($1_1 | 0) <= ($2 | 0)) {
         break block8
        }
        $8_1 = Math_fround($8_1 * Math_fround(.10000000149011612));
        $4_1 = $0 + $2 | 0;
        $7_1 = $2 + 1 | 0;
        $2 = $7_1;
        $5_1 = HEAPU8[$4_1 | 0] - 48 | 0;
        if (($5_1 & 255) >>> 0 <= 9) {
         continue
        }
        break;
       };
       break block10;
      }
      return Math_fround($6_1 * $10_1);
     }
     $4_1 = $7_1 - 1 | 0;
     $7_1 = 1;
     break block5;
    }
    $4_1 = $2;
   }
   block11 : {
    if (($1_1 | 0) <= ($4_1 | 0)) {
     break block11
    }
    if ((HEAPU8[$0 + $4_1 | 0] | 32) != 101) {
     break block11
    }
    $2 = $4_1 + 2 | 0;
    $4_1 = $4_1 + 1 | 0;
    $5_1 = HEAPU8[$4_1 + $0 | 0];
    $4_1 = ($5_1 | 0) == 45 ? $2 : ($5_1 | 0) == 43 ? $2 : $4_1;
    if (($4_1 | 0) >= ($1_1 | 0)) {
     break block11
    }
    $2 = $0 + $4_1 | 0;
    $0 = $1_1 - $4_1 | 0;
    $4_1 = 0;
    while (1) {
     $1_1 = HEAPU8[$2 | 0] - 48 & 255;
     if ($1_1 >>> 0 <= 9) {
      $4_1 = $1_1 + Math_imul($4_1, 10) | 0;
      $2 = $2 + 1 | 0;
      $0 = $0 - 1 | 0;
      if ($0) {
       continue
      }
     }
     break;
    };
    if (($4_1 | 0) <= 0) {
     break block11
    }
    $8_1 = ($5_1 | 0) == 45 ? Math_fround(.10000000149011612) : Math_fround(10.0);
    $2 = $4_1 + 1 | 0;
    while (1) {
     $6_1 = Math_fround($6_1 * $8_1);
     $2 = $2 - 1 | 0;
     if ($2 >>> 0 > 1) {
      continue
     }
     break;
    };
   }
   $3_1 = $7_1 ? Math_fround($6_1 * $10_1) : $3_1;
  }
  return $3_1;
 }
 
 function $8() {
  HEAP32[561] = 0;
  HEAP32[560] = 0;
  HEAP32[562] = 0;
 }
 
 function $10($0, $1_1, $2, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9, $10_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2 = $2 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = Math_fround($5_1);
  $6_1 = Math_fround($6_1);
  $7_1 = Math_fround($7_1);
  $8_1 = Math_fround($8_1);
  $9 = $9 | 0;
  $10_1 = $10_1 | 0;
  var $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16 = 0, $17 = 0, $18 = 0, $19 = 0, $20 = 0;
  $13_1 = global$0 - 32 | 0;
  global$0 = $13_1;
  $11_1 = 21;
  block : {
   if ($3_1 - 5 >>> 0 < 4294967294) {
    break block
   }
   $11_1 = 23;
   $18 = Math_imul($1_1, $2);
   $19 = $18 << 4;
   $16 = $4($19);
   $17 = $4($19);
   if (!$16) {
    break block
   }
   if (!$17) {
    break block
   }
   block1 : {
    if (!$18) {
     break block1
    }
    $11_1 = $17;
    $12_1 = $0;
    $14_1 = $18;
    while (1) {
     HEAPF32[$11_1 >> 2] = Math_fround(HEAPU8[$12_1 | 0]) * Math_fround(.003921568859368563);
     HEAPF32[$11_1 + 4 >> 2] = Math_fround(HEAPU8[$12_1 + 1 | 0]) * Math_fround(.003921568859368563);
     HEAPF32[$11_1 + 8 >> 2] = Math_fround(HEAPU8[$12_1 + 2 | 0]) * Math_fround(.003921568859368563);
     $15_1 = Math_fround(1.0);
     $20 = $11_1 + 12 | 0;
     if (($3_1 | 0) == 4) {
      $15_1 = Math_fround(Math_fround(HEAPU8[$12_1 + 3 | 0]) * Math_fround(.003921568859368563))
     }
     HEAPF32[$20 >> 2] = $15_1;
     $11_1 = $11_1 + 16 | 0;
     $12_1 = $3_1 + $12_1 | 0;
     $14_1 = $14_1 - 1 | 0;
     if ($14_1) {
      continue
     }
     break;
    };
    if (!$19) {
     break block1
    }
    $14_1 = 0 - (Math_imul($1_1, $2) << 4) | 0;
    $11_1 = $17;
    $12_1 = $16;
    while (1) {
     HEAP8[$12_1 | 0] = HEAPU8[$11_1 | 0];
     $12_1 = $12_1 + 1 | 0;
     $11_1 = $11_1 + 1 | 0;
     $14_1 = $14_1 + 1 | 0;
     if ($14_1) {
      continue
     }
     break;
    };
   }
   HEAP32[$13_1 + 28 >> 2] = 0;
   HEAP32[$13_1 + 24 >> 2] = $10_1;
   HEAP32[$13_1 + 20 >> 2] = $9;
   HEAPF32[$13_1 + 16 >> 2] = $8_1;
   HEAPF32[$13_1 + 12 >> 2] = $7_1;
   HEAPF32[$13_1 + 8 >> 2] = $6_1;
   HEAPF32[$13_1 + 4 >> 2] = $5_1;
   HEAP32[$13_1 >> 2] = $4_1;
   $11_1 = $11($16, $17, $1_1, $2, $1_1, $2, 0, 0, $13_1);
   if ($11_1) {
    break block
   }
   if (!$18) {
    break block
   }
   $1_1 = 0;
   $17 = ($3_1 | 0) <= 0;
   while (1) {
    $11_1 = $16;
    $12_1 = $0;
    $14_1 = $3_1;
    if (!$17) {
     while (1) {
      $15_1 = HEAPF32[$11_1 >> 2];
      $15_1 = Math_fround(Math_fround(Math_fround(Math_max($15_1 > Math_fround(1.0) ? Math_fround(1.0) : $15_1, Math_fround(0.0))) * Math_fround(255.0)) + Math_fround(.5));
      block5 : {
       if ($15_1 < Math_fround(4294967296.0) & $15_1 >= Math_fround(0.0)) {
        $2 = ~~$15_1 >>> 0;
        break block5;
       }
       $2 = 0;
      }
      HEAP8[$12_1 | 0] = $2;
      $11_1 = $11_1 + 4 | 0;
      $12_1 = $12_1 + 1 | 0;
      $14_1 = $14_1 - 1 | 0;
      if ($14_1) {
       continue
      }
      break;
     }
    }
    $16 = $16 + 16 | 0;
    $0 = $0 + $3_1 | 0;
    $1_1 = $1_1 + 1 | 0;
    if (($18 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
   $11_1 = 0;
  }
  global$0 = $13_1 + 32 | 0;
  return $11_1 | 0;
 }
 
 function $11($0, $1_1, $2, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16 = 0, $17 = 0, $18 = Math_fround(0), $19 = 0, $20 = Math_fround(0), $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = Math_fround(0), $25 = Math_fround(0), $26 = Math_fround(0), $27 = 0, $28 = 0, $29 = 0, $30 = Math_fround(0), $31 = 0, $32 = Math_fround(0), $33 = 0, $34 = Math_fround(0), $35 = Math_fround(0), $36 = Math_fround(0), $37 = Math_fround(0), $38 = Math_fround(0), $39 = Math_fround(0), $40 = Math_fround(0), $41 = Math_fround(0), $42 = Math_fround(0), $43 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46 = Math_fround(0), $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = Math_fround(0), $53 = Math_fround(0), $54 = Math_fround(0), $55 = Math_fround(0), $56 = 0, $57 = Math_fround(0), $58 = Math_fround(0), $59 = Math_fround(0), $60 = Math_fround(0), $61 = Math_fround(0), $62 = 0, $63 = Math_fround(0), $64 = Math_fround(0), $65 = Math_fround(0), $66 = 0, $67 = 0, $68 = 0, $69 = 0, $70 = 0, $71 = Math_fround(0), $72 = Math_fround(0), $73 = Math_fround(0), $74 = 0, $75 = Math_fround(0), $76 = Math_fround(0), $77 = Math_fround(0), $78 = Math_fround(0), $79 = Math_fround(0), $80 = Math_fround(0), $81 = Math_fround(0), $82 = 0, $83 = 0, $84 = 0, $85 = 0, $86 = 0, $87 = Math_fround(0), $88 = Math_fround(0), $89 = Math_fround(0), $90 = Math_fround(0), $91 = Math_fround(0), $92 = 0, $93 = Math_fround(0), $94 = Math_fround(0), $95 = Math_fround(0), $96 = Math_fround(0), $97 = Math_fround(0), $98 = Math_fround(0), $99 = Math_fround(0), $100 = Math_fround(0), $101 = Math_fround(0), $102 = Math_fround(0), $103 = Math_fround(0), $104 = 0, $105 = 0, $106 = Math_fround(0), $107 = Math_fround(0), $108 = Math_fround(0), $109 = Math_fround(0), $110 = Math_fround(0), $111 = Math_fround(0), $112 = Math_fround(0), $113 = Math_fround(0), $114 = Math_fround(0), $115 = Math_fround(0), $116 = Math_fround(0), $117 = Math_fround(0), $118 = Math_fround(0), $119 = 0, $120 = 0, $121 = 0, $122 = Math_fround(0), $123 = Math_fround(0), $124 = Math_fround(0), $125 = Math_fround(0), $126 = Math_fround(0), $127 = Math_fround(0), $128 = Math_fround(0), $129 = Math_fround(0), $130 = Math_fround(0);
  $17 = global$0 - 48 | 0;
  global$0 = $17;
  block : {
   if (($2 | 0) <= 0) {
    break block
   }
   if (($3_1 | 0) <= 0) {
    break block
   }
   $62 = HEAP32[$8_1 >> 2];
   HEAP32[563] = $6_1;
   HEAP32[564] = $7_1;
   $4_1 = ($4_1 | 0) <= 0 ? $2 : $4_1;
   HEAP32[565] = $4_1;
   $11_1 = ($5_1 | 0) <= 0 ? $3_1 : $5_1;
   HEAP32[566] = $11_1;
   $12_1 = HEAPF32[$8_1 + 12 >> 2];
   $9 = HEAPF32[$8_1 + 16 >> 2];
   $9 = Math_fround($9 - Math_fround(Math_floor($9)));
   $39 = Math_fround($9 * Math_fround(6.2831854820251465));
   $9 = Math_fround($39 - Math_fround(Math_fround(Math_floor(Math_fround($9 + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
   $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
   $36 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9);
   $5_1 = HEAP32[$8_1 + 28 >> 2];
   $20 = ($5_1 | 0) > 0 ? Math_fround($5_1 | 0) : Math_fround(1.0e9);
   $13_1 = HEAP32[$8_1 + 20 >> 2];
   $5_1 = Math_imul($13_1, -1640531535);
   $31 = $5_1 + 1 | 0;
   $9 = HEAPF32[$8_1 + 8 >> 2];
   $10_1 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
   $9 = HEAPF32[$8_1 + 4 >> 2];
   $25 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
   block56 : {
    if (($62 | 0) != 5) {
     $14_1 = Math_fround($11_1 | 0);
     $63 = Math_fround($14_1 * Math_fround(.5));
     $18 = Math_fround($4_1 | 0);
     $64 = Math_fround($18 * Math_fround(.5));
     $24 = Math_fround($12_1 * Math_fround(.01745329238474369));
     $9 = Math_fround($24 + Math_fround(1.5707963705062866));
     $9 = Math_fround($9 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
     $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
     $21 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9);
     $26 = Math_fround($21 * $18);
     $9 = Math_fround($24 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($12_1 * Math_fround(.00277777761220932)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
     $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
     $18 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9);
     $9 = Math_fround($18 * $14_1);
     $55 = Math_fround(Math_fround(Math_min($26, Math_fround(0.0))) + Math_fround(Math_min($9, Math_fround(0.0))));
     $24 = Math_fround(Math_fround(Math_fround(Math_max($26, Math_fround(0.0))) + Math_fround(Math_max($9, Math_fround(0.0)))) - $55);
     $9 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.699999988079071)) + Math_fround(.15000000596046448)) + Math_fround($36 * Math_fround(.11999999731779099)));
     $32 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
     $33 = Math_imul($31, -2048144789);
     $15_1 = $33 + 7 | 0;
     $15_1 = Math_imul($15_1 >>> 16 ^ $15_1, 2146121005);
     $15_1 = Math_imul($15_1 >>> 15 ^ $15_1, -2073254261);
     $16 = $33 + 5 | 0;
     $16 = Math_imul($16 >>> 16 ^ $16, 2146121005);
     $16 = Math_imul($16 >>> 15 ^ $16, -2073254261);
     $19 = $33 + 11 | 0;
     $19 = Math_imul($19 >>> 16 ^ $19, 2146121005);
     $19 = Math_imul($19 >>> 15 ^ $19, -2073254261);
     $28 = $33 + 61 | 0;
     $28 = Math_imul($28 >>> 16 ^ $28, 2146121005);
     $28 = Math_imul($28 >>> 15 ^ $28, -2073254261);
     $27 = $33 + 47 | 0;
     $27 = Math_imul($27 >>> 16 ^ $27, 2146121005);
     $27 = Math_imul($27 >>> 15 ^ $27, -2073254261);
     $29 = $33 + 29 | 0;
     $29 = Math_imul($29 >>> 16 ^ $29, 2146121005);
     $56 = Math_imul($29 >>> 15 ^ $29, -2073254261);
     $22 = Math_fround((($4_1 | 0) < ($11_1 | 0) ? $4_1 : $11_1) | 0);
     $9 = Math_fround($25 * $22);
     $40 = Math_fround($9 * Math_fround(.05000000074505806));
     $12_1 = Math_fround($36 * Math_fround(Math_min($40, Math_fround($20 * Math_fround(.4000000059604645)))));
     $14_1 = Math_fround($39 + Math_fround(1.5707963705062866));
     $14_1 = Math_fround($14_1 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($14_1 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
     $14_1 = Math_fround(Math_fround($14_1 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($14_1 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($14_1))));
     $37 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($14_1)) * $14_1) - $14_1) * Math_fround(.22499999403953552)) + $14_1);
     $41 = Math_fround(Math_fround(Math_fround($37 * Math_fround(.4000000059604645)) + Math_fround(.6000000238418579)) * Math_fround(Math_min(Math_fround($9 * Math_fround(.07000000029802322)), Math_fround($20 * Math_fround(.550000011920929)))));
     $14_1 = Math_fround(-$18);
     $4_1 = $33 + 3 | 0;
     $4_1 = Math_imul($4_1 >>> 16 ^ $4_1, 2146121005);
     $11_1 = $4_1 >>> 15 ^ $4_1;
     $26 = Math_fround($20 * Math_fround(.6666666865348816));
     $42 = Math_fround($9 * Math_fround(.2199999988079071));
     $51 = Math_fround($20 * Math_fround(.3499999940395355));
     $43 = Math_fround($9 * Math_fround(.029999999329447746));
     $65 = Math_fround($20 * Math_fround(.6000000238418579));
     $44 = Math_fround($37 * Math_fround(.3499999940395355));
     $34 = Math_fround($25 * Math_fround(.6000000238418579));
     $52 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.3700000047683716)) + Math_fround(.029999999329447746)) * $22);
     $45 = Math_fround($34 * $52);
     $46 = Math_fround($25 * Math_fround(3.200000047683716));
     $57 = Math_fround(Math_min(Math_fround($20 * Math_fround(.1111111119389534)), Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.03999999910593033)) + Math_fround(.006000000052154064)) * $22), Math_fround(3.0)))));
     $30 = Math_fround($57 * Math_fround(.10999999940395355));
     $58 = Math_fround(Math_min($20, Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.10999999940395355)) + Math_fround(.009999999776482582)) * $22), Math_fround(2.0)))));
     $53 = Math_fround(Math_fround($25 * Math_fround(1.600000023841858)) * $58);
     $47 = Math_fround(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.012000000104308128)) + Math_fround(.001500000013038516)) * $22) + Math_fround(.5));
     block3 : {
      if (Math_fround(Math_abs($47)) < Math_fround(2147483648.0)) {
       $4_1 = ~~$47;
       break block3;
      }
      $4_1 = -2147483648;
     }
     $47 = Math_fround($32 * $24);
     $29 = $15_1 >>> 16 | 0;
     $66 = $16 >>> 16 | 0;
     $67 = $19 >>> 16 | 0;
     $68 = $28 >>> 16 | 0;
     $69 = $27 >>> 16 | 0;
     $70 = $56 >>> 16 | 0;
     $23 = Math_fround($34 * $24);
     $35 = Math_fround($20 * Math_fround(.8333333134651184));
     $24 = Math_fround($12_1 * $21);
     $32 = Math_fround($18 * $41);
     $38 = Math_fround($12_1 * $18);
     $34 = Math_fround($21 * $41);
     $48 = Math_fround($12_1 * $14_1);
     $74 = Math_imul($11_1, -2073254261);
     $49 = Math_fround($21 * $64);
     $59 = Math_fround($63 * $14_1);
     $14_1 = Math_fround(Math_min($26, $42));
     $42 = Math_fround(Math_min($51, $43));
     $40 = Math_fround(Math_min($40, $65));
     $51 = Math_fround($44 + Math_fround(.6499999761581421));
     $75 = Math_fround(Math_min($26, $45));
     $12_1 = Math_fround($46 * $57);
     $26 = Math_fround(Math_max($30, Math_fround(.6000000238418579)));
     $44 = Math_fround(Math_min($20, $53));
     $71 = Math_fround((($4_1 | 0) <= 1 ? 1 : $4_1) | 0);
     $45 = Math_fround($25 * Math_fround(.10000000149011612));
     $4_1 = Math_imul($13_1, -1850702085);
     $46 = Math_fround($25 * Math_fround(.14000000059604645));
     $30 = Math_fround(Math_max(Math_fround($22 * Math_fround(.004000000189989805)), Math_fround(1.0)));
     $53 = Math_fround(Math_max(Math_fround($22 * Math_fround(.012000000104308128)), Math_fround(1.0)));
     $60 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.07999999821186066)) + Math_fround(.004000000189989805)) * $22);
     $61 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.10000000149011612)) + Math_fround(.009999999776482582)) * $22);
     $54 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.44999998807907104)) + Math_fround(.05000000074505806)) * $22);
     $50 = Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.14000000059604645)) + Math_fround(.009999999776482582)) * $22), Math_fround(2.0)));
     $43 = Math_fround(Math_fround(4.5) - Math_fround($25 * Math_fround(4.0)));
     block5 : {
      if (Math_fround(Math_abs($43)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$43;
       break block5;
      }
      $11_1 = -2147483648;
     }
     $72 = Math_fround($47 + $55);
     $83 = $15_1 ^ $29;
     $84 = $16 ^ $66;
     $85 = $19 ^ $67;
     $29 = $28 ^ $68;
     $86 = $27 ^ $69;
     $56 = $56 ^ $70;
     $87 = Math_fround(Math_min($23, $35));
     $88 = Math_fround($32 - $24);
     $89 = Math_fround($34 + $38);
     $90 = Math_fround($24 - $32);
     $91 = Math_fround($48 - $34);
     $92 = $74 >>> 16 | 0;
     $93 = Math_fround($59 - $49);
     $59 = Math_fround($36 * $14_1);
     $76 = Math_fround($37 * $14_1);
     $94 = Math_fround($36 * $42);
     $95 = Math_fround($37 * $42);
     $77 = Math_fround($51 * $40);
     $96 = Math_fround(Math_fround(1.0) / $57);
     $97 = Math_fround($75 * Math_fround(.5));
     $40 = Math_fround($12_1 * Math_fround(.5870000123977661));
     $51 = Math_fround($12_1 * Math_fround(.29899999499320984));
     $43 = Math_fround($12_1 * Math_fround(.11400000005960464));
     $65 = Math_fround($26 + Math_fround(.5));
     $98 = Math_fround($44 * Math_fround(5.9604644775390625e-08));
     $78 = Math_fround(Math_fround(1.0) / $71);
     $99 = Math_fround(-$41);
     $66 = $5_1 + 304 | 0;
     $67 = $5_1 + 203 | 0;
     $68 = $5_1 + 102 | 0;
     $100 = Math_fround($18 * Math_fround(.30000001192092896));
     $101 = Math_fround($21 * Math_fround(.30000001192092896));
     $69 = $5_1 + 10 | 0;
     $102 = Math_fround($25 * Math_fround(.2199999988079071));
     $70 = $5_1 + 4 | 0;
     $103 = Math_fround($37 * Math_fround(4.71238899230957));
     $73 = Math_fround(Math_fround(1.0) - $45);
     $104 = $4_1 + 993388590 | 0;
     $105 = $4_1 + 596033154 | 0;
     $106 = Math_fround($46 + Math_fround(.029999999329447746));
     $107 = Math_fround($9 * Math_fround(.30000001192092896));
     $108 = Math_fround(Math_fround(1.0) / $30);
     $109 = Math_fround(Math_fround(1.0) / $53);
     $79 = Math_fround(Math_fround(1.0) / $52);
     $110 = Math_fround(Math_fround(1.0) / $60);
     $111 = Math_fround(Math_fround(1.0) / $61);
     $80 = Math_fround(Math_fround(1.0) / $54);
     $60 = Math_fround(Math_fround(1.0) / $50);
     $30 = Math_fround($11_1 + 1 | 0);
     $46 = Math_fround(Math_fround(1.0) / $30);
     $35 = Math_fround(Math_min($20, Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.30000001192092896)) + Math_fround(.029999999329447746)) * $22), Math_fround(4.0)))));
     $112 = Math_fround(Math_fround(1.0) / $35);
     $50 = Math_fround(Math_min($20, Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.5199999809265137)) + Math_fround(.07999999821186066)) * $22), Math_fround(8.0)))));
     $49 = Math_fround(Math_fround(1.0) / $50);
     $81 = Math_fround(Math_fround(1.0) / $58);
     $113 = Math_fround($30 * Math_fround(.5870000123977661));
     $114 = Math_fround($30 * Math_fround(.29899999499320984));
     $115 = Math_fround($30 * Math_fround(.11400000005960464));
     $116 = Math_fround($50 * Math_fround(.5));
     $117 = Math_fround($35 + $35);
     $61 = Math_fround(-$20);
     $118 = Math_fround(-$25);
     $54 = Math_fround($7_1 | 0);
     $32 = Math_fround($6_1 | 0);
     $19 = 0;
     while (1) {
      $9 = Math_fround($7_1 + $19 | 0);
      $10_1 = Math_fround(Math_floor(Math_fround($9 * $81)));
      block7 : {
       if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
        $5_1 = ~~$10_1;
        break block7;
       }
       $5_1 = -2147483648;
      }
      $4_1 = $5_1 + $104 | 0;
      $4_1 = Math_imul($4_1 >>> 16 ^ $4_1, 2146121005);
      $4_1 = Math_imul($4_1 >>> 15 ^ $4_1, -2073254261);
      $11_1 = $5_1 + $105 | 0;
      $11_1 = Math_imul($11_1 >>> 16 ^ $11_1, 2146121005);
      $11_1 = Math_imul($11_1 >>> 15 ^ $11_1, -2073254261);
      $5_1 = $5_1 + $33 | 0;
      $5_1 = Math_imul($5_1 >>> 16 ^ $5_1, 2146121005);
      $5_1 = Math_imul($5_1 >>> 15 ^ $5_1, -2073254261);
      $12_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($9 - $63) * $49) + Math_fround(.5))));
      $24 = Math_fround($63 + Math_fround($50 * $12_1));
      $14_1 = Math_fround(Math_floor(Math_fround($9 * $78)));
      $26 = Math_fround($14_1 + Math_fround(.5));
      $10_1 = Math_fround($10_1 + Math_fround(.5));
      if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
       $28 = ~~$14_1
      } else {
       $28 = -2147483648
      }
      $13_1 = $4_1 >>> 16 | 0;
      $15_1 = $11_1 >>> 16 | 0;
      $27 = $5_1 >>> 16 | 0;
      $38 = Math_fround($9 - $24);
      $16 = Math_imul($2, $19);
      $119 = $16 << 4;
      $48 = Math_fround($80 * $9);
      $14_1 = Math_fround($26 * $71);
      $10_1 = Math_fround($10_1 * $58);
      if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
       $82 = ~~$12_1
      } else {
       $82 = -2147483648
      }
      $120 = $4_1 ^ $13_1;
      $121 = $11_1 ^ $15_1;
      $27 = $5_1 ^ $27;
      $23 = Math_fround($19 | 0);
      $122 = Math_fround($23 - $38);
      $123 = Math_fround($38 * $38);
      $124 = Math_fround($88 + $23);
      $125 = Math_fround($90 + $23);
      $53 = Math_fround($21 * $9);
      $47 = Math_fround($18 * $9);
      $4_1 = $0 + $119 | 0;
      $126 = Math_fround($48 + Math_fround(-41.70000076293945));
      $127 = Math_fround($48 + Math_fround(23.100000381469727));
      $128 = Math_fround($48 + Math_fround(11.300000190734863));
      $129 = Math_fround($14_1 - $54);
      $130 = Math_fround($10_1 - $54);
      $11_1 = 0;
      while (1) {
       $9 = Math_fround($6_1 + $11_1 | 0);
       $12_1 = Math_fround($53 - Math_fround($18 * $9));
       $10_1 = Math_fround(Math_fround($21 * $9) + $47);
       block24 : {
        block39 : {
         block38 : {
          block17 : {
           switch ($62 | 0) {
           case 0:
            $9 = Math_fround(Math_fround(Math_fround($12_1 * Math_fround(6.2831854820251465)) * $79) + $39);
            $9 = Math_fround($9 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
            $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
            $12_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9) * $75);
            $9 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(3.695991277694702)) * $79) - $39);
            $9 = Math_fround($9 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
            $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
            $9 = Math_fround($97 * Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9));
            $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround($12_1 * $21) + Math_fround($11_1 | 0)) - Math_fround($18 * $9)), Math_fround(Math_fround(Math_fround($12_1 * $18) + $23) + Math_fround($9 * $21)), $4_1);
            break block24;
           case 1:
            $9 = Math_fround($80 * $9);
            $10_1 = $13($9, $48, $31);
            $12_1 = $13(Math_fround($9 + Math_fround(31.700000762939453)), $128, $68);
            $14_1 = $13(Math_fround($9 + Math_fround(-7.900000095367432)), $127, $67);
            $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround($12_1 * $59) + Math_fround($10_1 * $76)) + Math_fround($11_1 | 0)), Math_fround(Math_fround(Math_fround($13(Math_fround($9 + Math_fround(5.300000190734863)), $126, $66) * $59) + Math_fround($14_1 * $76)) + $23), $4_1);
            break block24;
           case 2:
            $9 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 * Math_fround(4.34782600402832)) * $60)));
            block26 : {
             if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
              $5_1 = ~~$9;
              break block26;
             }
             $5_1 = -2147483648;
            }
            $5_1 = Math_imul($5_1, -1640531535);
            $13_1 = $5_1 ^ $29;
            $13_1 = Math_imul($13_1 >>> 16 ^ $13_1, 2146121005);
            $13_1 = Math_imul($13_1 >>> 15 ^ $13_1, -2073254261);
            $9 = Math_fround(($13_1 >>> 24 ^ $13_1 >>> 8) >>> 0);
            $10_1 = Math_fround(Math_floor(Math_fround($12_1 * $60)));
            block28 : {
             if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
              $13_1 = ~~$10_1;
              break block28;
             }
             $13_1 = -2147483648;
            }
            $10_1 = Math_fround($9 * Math_fround(5.9604644775390625e-08));
            $9 = Math_fround(0.0);
            $13_1 = Math_imul($13_1, -1640531535);
            $15_1 = $13_1 ^ $56;
            $15_1 = Math_imul($15_1 >>> 16 ^ $15_1, 2146121005);
            $15_1 = Math_imul($15_1 >>> 15 ^ $15_1, -2073254261);
            if (!(Math_fround(Math_fround(($15_1 >>> 24 ^ $15_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08)) >= Math_fround(.6200000047683716))) {
             $15_1 = $13_1 ^ $84;
             $15_1 = Math_imul($15_1 >>> 16 ^ $15_1, 2146121005);
             $15_1 = Math_imul($15_1 >>> 15 ^ $15_1, -2073254261);
             $9 = Math_fround(Math_fround(Math_fround(($15_1 >>> 24 ^ $15_1 >>> 8) >>> 0) * Math_fround(3.7450703871400037e-07)) + $39);
             $9 = Math_fround($9 + Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(-6.2831854820251465)));
             $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) + Math_fround(Math_fround($9 * Math_fround(-.40528473258018494)) * Math_fround(Math_abs($9))));
             $13_1 = $13_1 ^ $85;
             $13_1 = Math_imul($13_1 >>> 16 ^ $13_1, 2146121005);
             $13_1 = Math_imul($13_1 >>> 15 ^ $13_1, -2073254261);
             $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9) * Math_fround(Math_fround(Math_fround(($13_1 >>> 24 ^ $13_1 >>> 8) >>> 0) * Math_fround(1.1920928955078125e-07)) + Math_fround(-1.0)));
            }
            if (!($10_1 >= Math_fround(.18000000715255737))) {
             $13_1 = $5_1 ^ $83;
             $13_1 = Math_imul($13_1 >>> 16 ^ $13_1, 2146121005);
             $13_1 = Math_imul($13_1 >>> 15 ^ $13_1, -2073254261);
             $10_1 = Math_fround(Math_fround(Math_fround(($13_1 >>> 24 ^ $13_1 >>> 8) >>> 0) * Math_fround(3.7450703871400037e-07)) + $39);
             $10_1 = Math_fround($10_1 + Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($10_1 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(-6.2831854820251465)));
             $10_1 = Math_fround(Math_fround($10_1 * Math_fround(1.2732394933700562)) + Math_fround(Math_fround($10_1 * Math_fround(-.40528473258018494)) * Math_fround(Math_abs($10_1))));
             $5_1 = $5_1 ^ $86;
             $5_1 = Math_imul($5_1 >>> 16 ^ $5_1, 2146121005);
             $5_1 = Math_imul($5_1 >>> 15 ^ $5_1, -2073254261);
             $9 = Math_fround($9 + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($10_1)) * $10_1) - $10_1) * Math_fround(.22499999403953552)) + $10_1) * Math_fround(Math_fround(Math_fround(($5_1 >>> 24 ^ $5_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08)) + Math_fround(-.5))));
            }
            $9 = Math_fround($107 * $9);
            $9 = $9 > $20 ? $20 : $9;
            $9 = $9 < $61 ? $61 : $9;
            $12($1_1, $2, $3_1, Math_fround(Math_fround($9 * $21) + Math_fround($11_1 | 0)), Math_fround(Math_fround($9 * $18) + $23), $4_1);
            break block24;
           case 3:
            $9 = Math_fround($12_1 * $110);
            $10_1 = $14($9, Math_fround(1.2999999523162842), $31);
            $9 = Math_fround(Math_fround($14($9, Math_fround(7.699999809265137), $69) * $94) + Math_fround($10_1 * $95));
            $12_1 = Math_fround($9 + $77);
            $10_1 = Math_fround($11_1 | 0);
            $12($1_1, $2, $3_1, Math_fround(Math_fround($12_1 * $21) + $10_1), Math_fround(Math_fround($12_1 * $18) + $23), $17 + 32 | 0);
            $12($1_1, $2, $3_1, Math_fround(Math_fround($101 * $9) + $10_1), Math_fround(Math_fround($100 * $9) + $23), $17 + 16 | 0);
            $9 = Math_fround($77 - $9);
            $12($1_1, $2, $3_1, Math_fround($10_1 - Math_fround($9 * $21)), Math_fround($23 - Math_fround($9 * $18)), $17);
            HEAPF32[$4_1 >> 2] = HEAPF32[$17 + 32 >> 2];
            HEAPF32[$4_1 + 4 >> 2] = HEAPF32[$17 + 20 >> 2];
            HEAPF32[$4_1 + 8 >> 2] = HEAPF32[$17 + 8 >> 2];
            HEAPF32[$4_1 + 12 >> 2] = Math_max(HEAPF32[$17 + 28 >> 2], Math_fround(Math_max(HEAPF32[$17 + 44 >> 2], HEAPF32[$17 + 12 >> 2])));
            break block24;
           case 4:
            $9 = $10_1;
            if (!($72 > $9)) {
             $9 = Math_fround(Math_floor(Math_fround($12_1 * $108)));
             block33 : {
              if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
               $5_1 = ~~$9;
               break block33;
              }
              $5_1 = -2147483648;
             }
             $5_1 = $74 ^ (Math_imul($5_1, -1640531535) ^ $92);
             $5_1 = Math_imul($5_1 >>> 16 ^ $5_1, 2146121005);
             $5_1 = Math_imul($5_1 >>> 15 ^ $5_1, -2073254261);
             $9 = Math_fround(Math_fround(Math_fround(Math_fround(($5_1 >>> 24 ^ $5_1 >>> 8) >>> 0) * Math_fround(2.086162531611535e-08)) + Math_fround(.824999988079071)) * $87);
             $9 = Math_fround($9 + $72) > $10_1 ? $72 : Math_fround($10_1 - $9);
            }
            $9 = Math_fround($9 - $10_1);
            $12($1_1, $2, $3_1, Math_fround(Math_fround($9 * $21) + Math_fround($11_1 | 0)), Math_fround(Math_fround($9 * $18) + $23), $4_1);
            break block24;
           case 6:
            $10_1 = HEAPF32[$8_1 + 16 >> 2];
            $9 = Math_fround(Math_floor(Math_fround($9 * $78)));
            $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround($9 + Math_fround(.5)) * $71) - $32), $129, $17 + 32 | 0);
            if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
             $13_1 = ~~$9
            } else {
             $13_1 = -2147483648
            }
            $9 = Math_fround($10_1 * Math_fround(8.0));
            block37 : {
             if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
              $5_1 = ~~$9;
              break block37;
             }
             $5_1 = -2147483648;
            }
            $10_1 = Math_fround(Math_fround(Math_fround(HEAPU8[($28 + Math_imul($5_1, 3) << 3 & 56 | $5_1 + $13_1 & 7) + 2160 | 0]) * Math_fround(.015625)) + Math_fround(.0078125));
            if (HEAP32[$8_1 + 24 >> 2]) {
             break block38
            }
            $5_1 = 0;
            while (1) {
             $9 = Math_fround(Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$5_1 + ($17 + 32 | 0) >> 2] * $30) + $10_1))) * $46);
             HEAPF32[$4_1 + $5_1 >> 2] = Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0));
             $5_1 = $5_1 + 4 | 0;
             if (($5_1 | 0) != 12) {
              continue
             }
             break;
            };
            break block39;
           case 7:
            $10_1 = Math_fround(Math_fround($117 * HEAPF32[$8_1 + 16 >> 2]) + $10_1);
            $9 = Math_fround(Math_floor(Math_fround($10_1 * $112)));
            $12_1 = Math_fround($9 * $35);
            if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
             $5_1 = ~~$9
            } else {
             $5_1 = -2147483648
            }
            $9 = Math_fround($10_1 - $12_1);
            block43 : {
             if ($5_1 & 1) {
              $10_1 = Math_fround(Math_fround($35 - Math_fround($9 + $9)) * $25);
              $12($1_1, $2, $3_1, Math_fround(Math_fround($10_1 * $21) + Math_fround($11_1 | 0)), Math_fround(Math_fround($10_1 * $18) + $23), $4_1);
              $10_1 = Math_fround(HEAPF32[$4_1 >> 2] * $73);
              HEAPF32[$4_1 >> 2] = $10_1;
              $12_1 = Math_fround(HEAPF32[$4_1 + 4 >> 2] * $73);
              HEAPF32[$4_1 + 4 >> 2] = $12_1;
              $14_1 = Math_fround(HEAPF32[$4_1 + 8 >> 2] * $73);
              HEAPF32[$4_1 + 8 >> 2] = $14_1;
              break block43;
             }
             $5_1 = ($11_1 + $16 << 4) + $1_1 | 0;
             $10_1 = HEAPF32[$5_1 >> 2];
             HEAPF32[$4_1 >> 2] = $10_1;
             $12_1 = HEAPF32[$5_1 + 4 >> 2];
             HEAPF32[$4_1 + 4 >> 2] = $12_1;
             $14_1 = HEAPF32[$5_1 + 8 >> 2];
             HEAPF32[$4_1 + 8 >> 2] = $14_1;
             HEAPF32[$4_1 + 12 >> 2] = HEAPF32[$5_1 + 12 >> 2];
            }
            $9 = Math_fround(Math_min(Math_fround($35 - $9), $9));
            if ($9 >= Math_fround(1.0)) {
             break block24
            }
            $9 = Math_fround(Math_fround($102 * Math_fround($9 + Math_fround(-1.0))) + Math_fround(1.0));
            HEAPF32[$4_1 + 8 >> 2] = $14_1 * $9;
            HEAPF32[$4_1 + 4 >> 2] = $12_1 * $9;
            HEAPF32[$4_1 >> 2] = $10_1 * $9;
            break block24;
           case 8:
            $9 = Math_fround($12_1 * $111);
            $9 = Math_fround(Math_fround($10_1 + $93) + Math_fround(Math_fround(Math_fround($13($9, Math_fround(2.0999999046325684), $31) * Math_fround(-.03500000014901161)) + Math_fround($14(Math_fround($9 * Math_fround(9.0)), Math_fround(5.5), $70) * Math_fround(-.006000000052154064))) * $22));
            if (!($99 <= $9)) {
             $12($1_1, $2, $3_1, Math_fround($89 + Math_fround($11_1 | 0)), $124, $4_1);
             break block24;
            }
            if (!($9 <= $41)) {
             $12($1_1, $2, $3_1, Math_fround($91 + Math_fround($11_1 | 0)), $125, $4_1);
             break block24;
            }
            HEAP32[$4_1 + 12 >> 2] = 1065353216;
            $9 = Math_fround(Math_fround(Math_min(Math_fround($9 + $41), Math_fround($41 - $9))) * $109);
            $9 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
            $9 = Math_fround(Math_fround(Math_fround(Math_fround($9 * $9) * Math_fround(.10000000149011612)) * Math_fround(Math_fround(3.0) - Math_fround($9 + $9))) + Math_fround(.8600000143051147));
            HEAPF32[$4_1 + 8 >> 2] = $9 * Math_fround(.949999988079071);
            HEAPF32[$4_1 + 4 >> 2] = $9 * Math_fround(.9750000238418579);
            HEAPF32[$4_1 >> 2] = $9 * Math_fround(.9900000095367432);
            break block24;
           case 9:
            $42 = Math_fround($10_1 * $21);
            $55 = Math_fround(Math_fround($10_1 * $18) - $54);
            $34 = HEAPF32[$8_1 + 16 >> 2];
            $14_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 * $96) - $34)));
            block47 : {
             if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
              $13_1 = ~~$14_1;
              break block47;
             }
             $13_1 = -2147483648;
            }
            $5_1 = $13_1 - 2 | 0;
            $13_1 = $13_1 + 4 | 0;
            $44 = Math_fround(0.0);
            $52 = Math_fround(0.0);
            $10_1 = Math_fround(0.0);
            $45 = Math_fround(0.0);
            while (1) {
             $5_1 = $5_1 + 1 | 0;
             $9 = Math_fround(Math_fround($34 + Math_fround($5_1 | 0)) * $57);
             $12($1_1, $2, $3_1, Math_fround($42 - Math_fround(Math_fround($18 * $9) + $32)), Math_fround($55 + Math_fround($9 * $21)), $17 + 32 | 0);
             $14_1 = HEAPF32[$17 + 36 >> 2];
             $24 = HEAPF32[$17 + 32 >> 2];
             $26 = HEAPF32[$17 + 40 >> 2];
             $9 = Math_fround($65 - Math_fround(Math_abs(Math_fround(Math_fround($12_1 - $9) + Math_fround(Math_fround(Math_fround($14_1 * $40) + Math_fround($24 * $51)) + Math_fround($26 * $43))))));
             $9 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
             if (!($10_1 >= $9)) {
              $44 = $26;
              $52 = $14_1;
              $45 = $24;
              $10_1 = $9;
             }
             if (($5_1 | 0) < ($13_1 | 0)) {
              continue
             }
             break;
            };
            HEAPF32[$17 + 40 >> 2] = $44;
            HEAPF32[$17 + 36 >> 2] = $52;
            HEAPF32[$17 + 32 >> 2] = $45;
            $13_1 = HEAP32[$8_1 + 24 >> 2];
            $5_1 = 0;
            while (1) {
             $9 = Math_fround(.11999999731779099);
             $15_1 = $4_1 + $5_1 | 0;
             if (!$13_1) {
              $9 = Math_fround(HEAPF32[$5_1 + ($17 + 32 | 0) >> 2] * Math_fround(.550000011920929))
             }
             $12_1 = HEAPF32[$5_1 + 2224 >> 2];
             HEAPF32[$15_1 >> 2] = Math_fround(Math_fround($9 - $12_1) * $10_1) + $12_1;
             $5_1 = $5_1 + 4 | 0;
             if (($5_1 | 0) != 12) {
              continue
             }
             break;
            };
            HEAP32[$4_1 + 12 >> 2] = 1065353216;
            break block24;
           case 10:
            $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($9 - $64) * $49) + Math_fround(.5))));
            $9 = Math_fround($9 - Math_fround($64 + Math_fround($50 * $10_1)));
            $12_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($9 * $9) + $123)));
            if (!($116 <= $12_1)) {
             if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
              $5_1 = ~~$10_1
             } else {
              $5_1 = -2147483648
             }
             $10_1 = Math_fround(Math_fround(1.0) - Math_fround($12_1 * Math_fround($49 + $49)));
             $12_1 = Math_fround(Math_fround($10_1 * $10_1) * Math_fround($103 * ($5_1 + $82 & 1 ? $118 : $25)));
             $10_1 = Math_fround($12_1 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($12_1 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
             $10_1 = Math_fround(Math_fround($10_1 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($10_1 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($10_1))));
             $14_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($10_1)) * $10_1) - $10_1) * Math_fround(.22499999403953552)) + $10_1);
             $10_1 = Math_fround($12_1 + Math_fround(1.5707963705062866));
             $10_1 = Math_fround($10_1 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($10_1 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
             $10_1 = Math_fround(Math_fround($10_1 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($10_1 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($10_1))));
             $10_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($10_1)) * $10_1) - $10_1) * Math_fround(.22499999403953552)) + $10_1);
             $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround($11_1 | 0) - Math_fround($9 + Math_fround($38 * $14_1))) + Math_fround($10_1 * $9)), Math_fround(Math_fround($122 + Math_fround($14_1 * $9)) + Math_fround($10_1 * $38)), $4_1);
             break block24;
            }
            $5_1 = ($11_1 + $16 << 4) + $1_1 | 0;
            HEAPF32[$4_1 >> 2] = HEAPF32[$5_1 >> 2];
            HEAPF32[$4_1 + 4 >> 2] = HEAPF32[$5_1 + 4 >> 2];
            HEAPF32[$4_1 + 8 >> 2] = HEAPF32[$5_1 + 8 >> 2];
            HEAPF32[$4_1 + 12 >> 2] = HEAPF32[$5_1 + 12 >> 2];
            break block24;
           case 11:
            $9 = Math_fround(Math_floor(Math_fround($9 * $81)));
            block54 : {
             if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
              $5_1 = ~~$9;
              break block54;
             }
             $5_1 = -2147483648;
            }
            $13_1 = Math_imul($5_1, -1640531535);
            $15_1 = $13_1 ^ $27;
            $15_1 = Math_imul($15_1 >>> 16 ^ $15_1, 2146121005);
            $15_1 = Math_imul($15_1 >>> 15 ^ $15_1, -2073254261);
            if (!($106 <= Math_fround(Math_fround(($15_1 >>> 24 ^ $15_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08)))) {
             $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround(Math_fround($5_1 | 0) + Math_fround(.5)) * $58) - $32), $130, $4_1);
             break block24;
            }
            $5_1 = $13_1 ^ $121;
            $5_1 = Math_imul($5_1 >>> 16 ^ $5_1, 2146121005);
            $5_1 = Math_imul($5_1 >>> 15 ^ $5_1, -2073254261);
            $10_1 = Math_fround(($5_1 >>> 24 ^ $5_1 >>> 8) >>> 0);
            $12_1 = Math_fround($10_1 * Math_fround(3.7450703871400037e-07));
            $9 = Math_fround($12_1 + Math_fround(1.5707963705062866));
            $9 = Math_fround($9 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($9 * Math_fround(.15915493667125702)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
            $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
            $14_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9);
            $9 = Math_fround($12_1 - Math_fround(Math_fround(Math_floor(Math_fround(Math_fround($10_1 * Math_fround(5.9604644775390625e-08)) + Math_fround(.5)))) * Math_fround(6.2831854820251465)));
            $9 = Math_fround(Math_fround($9 * Math_fround(1.2732394933700562)) - Math_fround(Math_fround($9 * Math_fround(.40528473258018494)) * Math_fround(Math_abs($9))));
            $9 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9)) * $9) - $9) * Math_fround(.22499999403953552)) + $9);
            $5_1 = $13_1 ^ $120;
            $5_1 = Math_imul($5_1 >>> 16 ^ $5_1, 2146121005);
            $5_1 = Math_imul($5_1 >>> 15 ^ $5_1, -2073254261);
            $10_1 = Math_fround($98 * Math_fround(($5_1 >>> 24 ^ $5_1 >>> 8) >>> 0));
            $12($1_1, $2, $3_1, Math_fround(Math_fround(Math_fround(Math_fround($14_1 * $37) - Math_fround($9 * $36)) * $10_1) + Math_fround($11_1 | 0)), Math_fround(Math_fround(Math_fround(Math_fround($14_1 * $36) + Math_fround($9 * $37)) * $10_1) + $23), $4_1);
            break block24;
           default:
            break block17;
           };
          }
          $5_1 = ($11_1 + $16 << 4) + $1_1 | 0;
          HEAPF32[$4_1 >> 2] = HEAPF32[$5_1 >> 2];
          HEAPF32[$4_1 + 4 >> 2] = HEAPF32[$5_1 + 4 >> 2];
          HEAPF32[$4_1 + 8 >> 2] = HEAPF32[$5_1 + 8 >> 2];
          HEAPF32[$4_1 + 12 >> 2] = HEAPF32[$5_1 + 12 >> 2];
          break block24;
         }
         $9 = Math_fround(Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$17 + 36 >> 2] * $113) + Math_fround(HEAPF32[$17 + 32 >> 2] * $114)) + Math_fround(HEAPF32[$17 + 40 >> 2] * $115)) + $10_1))) * $46);
         $9 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
         HEAPF32[$4_1 + 8 >> 2] = $9;
         HEAPF32[$4_1 + 4 >> 2] = $9;
         HEAPF32[$4_1 >> 2] = $9;
        }
        HEAPF32[$4_1 + 12 >> 2] = HEAPF32[$17 + 44 >> 2];
       }
       $4_1 = $4_1 + 16 | 0;
       $11_1 = $11_1 + 1 | 0;
       if (($2 | 0) != ($11_1 | 0)) {
        continue
       }
       break;
      };
      $19 = $19 + 1 | 0;
      if (($3_1 | 0) != ($19 | 0)) {
       continue
      }
      break;
     };
     break block56;
    }
    $9 = Math_fround(Math_abs($12_1));
    $5_1 = $9 > Math_fround(45.0) & $9 < Math_fround(135.0);
    $9 = Math_fround($25 * Math_fround(($5_1 ? $11_1 : $4_1) | 0));
    $9 = $9 > $20 ? $20 : $9;
    $9 = $9 > Math_fround(16383.0) ? Math_fround(16383.0) : $9;
    block58 : {
     if (Math_fround(Math_abs($9)) < Math_fround(2147483648.0)) {
      $4_1 = ~~$9;
      break block58;
     }
     $4_1 = -2147483648;
    }
    $9 = Math_fround((($4_1 | 0) <= 2 ? 2 : $4_1) | 0);
    $4_1 = Math_imul($31, -2048144789);
    $11_1 = $4_1 + 9 | 0;
    $11_1 = Math_imul($11_1 >>> 16 ^ $11_1, 2146121005);
    $11_1 = Math_imul($11_1 >>> 15 ^ $11_1, -2073254261);
    $13_1 = $11_1 >>> 16 ^ $11_1;
    $4_1 = $4_1 + 3 | 0;
    $4_1 = Math_imul($4_1 >>> 16 ^ $4_1, 2146121005);
    $4_1 = Math_imul($4_1 >>> 15 ^ $4_1, -2073254261);
    $31 = $4_1 >>> 16 ^ $4_1;
    $4_1 = $5_1 ? $3_1 : $2;
    $15_1 = ($4_1 | 0) >= 16384 ? 16384 : $4_1;
    $10_1 = Math_fround(Math_fround(Math_fround($10_1 * Math_fround(.6000000238418579)) + Math_fround(.11999999731779099)) + Math_fround($36 * Math_fround(.10000000149011612)));
    $10_1 = Math_fround(Math_max($10_1 > Math_fround(1.0) ? Math_fround(1.0) : $10_1, Math_fround(0.0)));
    if (!$5_1) {
     $5_1 = Math_imul($7_1, -1640531535);
     $19 = $6_1 + 16384 | 0;
     $4_1 = 0;
     $6_1 = $3_1;
     while (1) {
      $16 = $5_1 ^ $13_1;
      $16 = Math_imul($16 >>> 16 ^ $16, 2146121005);
      $16 = Math_imul($16 >>> 15 ^ $16, -2073254261);
      $14_1 = Math_fround(Math_fround(($16 >>> 24 ^ $16 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08));
      $11_1 = $5_1 ^ $31;
      $11_1 = Math_imul($11_1 >>> 16 ^ $11_1, 2146121005);
      $11_1 = Math_imul($11_1 >>> 15 ^ $11_1, -2073254261);
      $12_1 = Math_fround(Math_fround(Math_fround(Math_fround(($11_1 >>> 24 ^ $11_1 >>> 8) >>> 0) * Math_fround(3.278255533700758e-08)) + Math_fround(.44999998807907104)) * $9);
      block61 : {
       if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
        $11_1 = ~~$12_1;
        break block61;
       }
       $11_1 = -2147483648;
      }
      $11_1 = ($11_1 | 0) <= 2 ? 2 : $11_1;
      $12_1 = Math_fround($14_1 * Math_fround($11_1 | 0));
      block63 : {
       if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
        $16 = ~~$12_1;
        break block63;
       }
       $16 = -2147483648;
      }
      $15($1_1, $0, $4_1, 1, $15_1, $10_1, $11_1, $16 + $19 | 0);
      $5_1 = $5_1 - 1640531535 | 0;
      $4_1 = $2 + $4_1 | 0;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
     break block56;
    }
    $5_1 = Math_imul($6_1, -1640531535);
    $16 = $7_1 + 16384 | 0;
    $4_1 = 0;
    while (1) {
     $6_1 = $5_1 ^ $13_1;
     $6_1 = Math_imul($6_1 >>> 16 ^ $6_1, 2146121005);
     $6_1 = Math_imul($6_1 >>> 15 ^ $6_1, -2073254261);
     $14_1 = Math_fround(Math_fround(($6_1 >>> 24 ^ $6_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08));
     $11_1 = $5_1 ^ $31;
     $11_1 = Math_imul($11_1 >>> 16 ^ $11_1, 2146121005);
     $11_1 = Math_imul($11_1 >>> 15 ^ $11_1, -2073254261);
     $12_1 = Math_fround(Math_fround(Math_fround(Math_fround(($11_1 >>> 24 ^ $11_1 >>> 8) >>> 0) * Math_fround(3.278255533700758e-08)) + Math_fround(.44999998807907104)) * $9);
     block65 : {
      if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
       $11_1 = ~~$12_1;
       break block65;
      }
      $11_1 = -2147483648;
     }
     $11_1 = ($11_1 | 0) <= 2 ? 2 : $11_1;
     $12_1 = Math_fround($14_1 * Math_fround($11_1 | 0));
     block67 : {
      if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
       $6_1 = ~~$12_1;
       break block67;
      }
      $6_1 = -2147483648;
     }
     $15($1_1, $0, $4_1, $2, $15_1, $10_1, $11_1, $6_1 + $16 | 0);
     $5_1 = $5_1 - 1640531535 | 0;
     $4_1 = $4_1 + 1 | 0;
     if (($4_1 | 0) != ($2 | 0)) {
      continue
     }
     break;
    };
   }
   if (!HEAP32[$8_1 + 24 >> 2]) {
    break block
   }
   block68 : {
    switch ($62 - 6 | 0) {
    case 0:
    case 3:
     break block;
    default:
     break block68;
    };
   }
   $5_1 = Math_imul($2, $3_1);
   if (($5_1 | 0) <= 0) {
    break block
   }
   while (1) {
    $2 = $0 + 4 | 0;
    $4_1 = $0 + 8 | 0;
    $9 = Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2 >> 2] * Math_fround(.7337499856948853)) + Math_fround(HEAPF32[$0 >> 2] * Math_fround(.3737500011920929))) + Math_fround(HEAPF32[$4_1 >> 2] * Math_fround(.14249999821186066))) + Math_fround(-.125));
    $9 = Math_fround(Math_max($9 > Math_fround(1.0) ? Math_fround(1.0) : $9, Math_fround(0.0)));
    HEAPF32[$4_1 >> 2] = $9;
    HEAPF32[$2 >> 2] = $9;
    HEAPF32[$0 >> 2] = $9;
    $0 = $0 + 16 | 0;
    $5_1 = $5_1 - 1 | 0;
    if ($5_1) {
     continue
    }
    break;
   };
  }
  global$0 = $17 + 48 | 0;
  return 0;
 }
 
 function $12($0, $1_1, $2, $3_1, $4_1, $5_1) {
  var $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $8_1 = Math_fround(HEAP32[563]);
  $9 = HEAP32[565];
  if (($9 | 0) >= 2) {
   $3_1 = Math_fround($8_1 + $3_1);
   $7_1 = Math_fround(Math_fround($9 | 0) + Math_fround(-1.0));
   $10_1 = Math_fround($7_1 + $7_1);
   $3_1 = Math_fround($3_1 - Math_fround($10_1 * Math_fround(Math_floor(Math_fround($3_1 / $10_1)))));
   $7_1 = $3_1 > $7_1 ? Math_fround($10_1 - $3_1) : $3_1;
  }
  $3_1 = Math_fround(HEAP32[564]);
  $7_1 = Math_fround($7_1 - $8_1);
  $8_1 = Math_fround($2 - 1 | 0);
  $9 = HEAP32[566];
  if (($9 | 0) >= 2) {
   $4_1 = Math_fround($3_1 + $4_1);
   $6_1 = Math_fround(Math_fround($9 | 0) + Math_fround(-1.0));
   $10_1 = Math_fround($6_1 + $6_1);
   $4_1 = Math_fround($4_1 - Math_fround($10_1 * Math_fround(Math_floor(Math_fround($4_1 / $10_1)))));
   $6_1 = $4_1 > $6_1 ? Math_fround($10_1 - $4_1) : $4_1;
  }
  $6_1 = Math_fround($6_1 - $3_1);
  $6_1 = $6_1 < Math_fround(0.0) ? Math_fround(0.0) : $6_1;
  $8_1 = $6_1 > $8_1 ? $8_1 : $6_1;
  block3 : {
   if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
    $11_1 = ~~$8_1;
    break block3;
   }
   $11_1 = -2147483648;
  }
  $9 = $11_1 + 1 | 0;
  $9 = Math_imul($1_1, ($2 | 0) > ($9 | 0) ? $9 : $11_1);
  $6_1 = Math_fround($1_1 - 1 | 0);
  $7_1 = $7_1 < Math_fround(0.0) ? Math_fround(0.0) : $7_1;
  $7_1 = $7_1 > $6_1 ? $6_1 : $7_1;
  block5 : {
   if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
    $12_1 = ~~$7_1;
    break block5;
   }
   $12_1 = -2147483648;
  }
  $2 = $12_1 + 1 | 0;
  $13_1 = ($1_1 | 0) > ($2 | 0) ? $2 : $12_1;
  $2 = ($9 + $13_1 << 4) + $0 | 0;
  $9 = ($9 + $12_1 << 4) + $0 | 0;
  $3_1 = Math_fround($8_1 - Math_fround(Math_trunc($8_1)));
  $1_1 = Math_imul($1_1, $11_1);
  $11_1 = ($13_1 + $1_1 << 4) + $0 | 0;
  $8_1 = Math_fround($7_1 - Math_fround(Math_trunc($7_1)));
  $0 = ($1_1 + $12_1 << 4) + $0 | 0;
  $1_1 = 0;
  while (1) {
   $7_1 = HEAPF32[$1_1 + $9 >> 2];
   $6_1 = HEAPF32[$0 + $1_1 >> 2];
   $6_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$1_1 + $11_1 >> 2] - $6_1) * $8_1) + $6_1);
   HEAPF32[$1_1 + $5_1 >> 2] = Math_fround(Math_fround(Math_fround($7_1 - $6_1) + Math_fround(Math_fround(HEAPF32[$1_1 + $2 >> 2] - $7_1) * $8_1)) * $3_1) + $6_1;
   $1_1 = $1_1 + 4 | 0;
   if (($1_1 | 0) != 16) {
    continue
   }
   break;
  };
 }
 
 function $13($0, $1_1, $2) {
  return Math_fround(Math_fround(Math_fround($14($0, $1_1, $2) + Math_fround($14(Math_fround(Math_fround($0 * Math_fround(2.0299999713897705)) + Math_fround(17.100000381469727)), Math_fround(Math_fround($1_1 * Math_fround(2.0299999713897705)) + Math_fround(-9.199999809265137)), $2 + 7 | 0) * Math_fround(.5))) + Math_fround($14(Math_fround(Math_fround($0 * Math_fround(4.010000228881836)) + Math_fround(-3.700000047683716)), Math_fround(Math_fround($1_1 * Math_fround(4.010000228881836)) + Math_fround(5.900000095367432)), $2 + 13 | 0) * Math_fround(.25))) * Math_fround(.5714285969734192));
 }
 
 function $14($0, $1_1, $2) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $5_1 = Math_fround(Math_floor($1_1));
  block1 : {
   if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
    $3_1 = ~~$5_1;
    break block1;
   }
   $3_1 = -2147483648;
  }
  $2 = $3_1 + Math_imul($2, -2048144789) | 0;
  $6_1 = Math_imul($2 >>> 16 ^ $2, 2146121005);
  $6_1 = Math_imul($6_1 >>> 15 ^ $6_1, -2073254261);
  $6_1 = $6_1 >>> 16 ^ $6_1;
  $1_1 = Math_fround($1_1 - $5_1);
  $1_1 = Math_fround(Math_max($1_1 > Math_fround(1.0) ? Math_fround(1.0) : $1_1, Math_fround(0.0)));
  $8_1 = Math_fround(Math_fround($1_1 * $1_1) * Math_fround(Math_fround(3.0) - Math_fround($1_1 + $1_1)));
  $2 = $2 + 1 | 0;
  $2 = Math_imul($2 >>> 16 ^ $2, 2146121005);
  $2 = Math_imul($2 >>> 15 ^ $2, -2073254261);
  $3_1 = $2 >>> 16 ^ $2;
  $1_1 = Math_fround(Math_floor($0));
  block3 : {
   if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
    $2 = ~~$1_1;
    break block3;
   }
   $2 = -2147483648;
  }
  $2 = Math_imul($2, -1640531535);
  $4_1 = $2 - 1640531535 | 0;
  $7_1 = $3_1 ^ $4_1;
  $7_1 = Math_imul($7_1 >>> 16 ^ $7_1, 2146121005);
  $7_1 = Math_imul($7_1 >>> 15 ^ $7_1, -2073254261);
  $3_1 = $2 ^ $3_1;
  $3_1 = Math_imul($3_1 >>> 16 ^ $3_1, 2146121005);
  $3_1 = Math_imul($3_1 >>> 15 ^ $3_1, -2073254261);
  $5_1 = Math_fround(Math_fround(($3_1 >>> 24 ^ $3_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08));
  $1_1 = Math_fround($0 - $1_1);
  $1_1 = Math_fround(Math_max($1_1 > Math_fround(1.0) ? Math_fround(1.0) : $1_1, Math_fround(0.0)));
  $1_1 = Math_fround(Math_fround($1_1 * $1_1) * Math_fround(Math_fround(3.0) - Math_fround($1_1 + $1_1)));
  $5_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($7_1 >>> 24 ^ $7_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08)) - $5_1) * $1_1) + $5_1);
  $4_1 = $4_1 ^ $6_1;
  $4_1 = Math_imul($4_1 >>> 16 ^ $4_1, 2146121005);
  $4_1 = Math_imul($4_1 >>> 15 ^ $4_1, -2073254261);
  $2 = $2 ^ $6_1;
  $2 = Math_imul($2 >>> 16 ^ $2, 2146121005);
  $2 = Math_imul($2 >>> 15 ^ $2, -2073254261);
  $0 = Math_fround(Math_fround(($2 >>> 24 ^ $2 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08));
  $1_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(($4_1 >>> 24 ^ $4_1 >>> 8) >>> 0) * Math_fround(5.9604644775390625e-08)) - $0) * $1_1) + $0);
  $1_1 = Math_fround(Math_fround($8_1 * Math_fround($5_1 - $1_1)) + $1_1);
  return Math_fround(Math_fround($1_1 + $1_1) + Math_fround(-1.0));
 }
 
 function $15($0, $1_1, $2, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0, $9 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16 = 0, $17 = 0, $18 = 0, $19 = 0;
  $15_1 = global$0 - 1040 | 0;
  global$0 = $15_1;
  if (($4_1 | 0) > 0) {
   $16 = $3_1 << 4;
   while (1) {
    $8_1 = $12_1 + 1 | 0;
    $13_1 = ($4_1 | 0) > ($8_1 | 0) ? $4_1 : $8_1;
    $11_1 = 0 - $13_1 | 0;
    $9 = 0 - $12_1 | 0;
    $8_1 = (Math_imul($3_1, $12_1) + $2 << 4) + $0 | 0;
    block4 : {
     block3 : {
      block2 : {
       while (1) {
        if (!($5_1 <= Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 4 >> 2] * Math_fround(.5870000123977661)) + Math_fround(HEAPF32[$8_1 >> 2] * Math_fround(.29899999499320984))) + Math_fround(HEAPF32[$8_1 + 8 >> 2] * Math_fround(.11400000005960464))))) {
         $8_1 = $8_1 + $16 | 0;
         $9 = $9 - 1 | 0;
         if (($9 | 0) != ($11_1 | 0)) {
          continue
         }
         break block2;
        }
        break;
       };
       $11_1 = ($7_1 - $9 | 0) / ($6_1 | 0) | 0;
       $13_1 = 0 - $9 | 0;
       if (($4_1 | 0) > ($13_1 | 0)) {
        break block3
       }
      }
      $12_1 = $13_1;
      break block4;
     }
     $12_1 = $13_1;
     while (1) {
      if ($5_1 > Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 4 >> 2] * Math_fround(.5870000123977661)) + Math_fround(HEAPF32[$8_1 >> 2] * Math_fround(.29899999499320984))) + Math_fround(HEAPF32[$8_1 + 8 >> 2] * Math_fround(.11400000005960464)))) {
       break block4
      }
      if (($11_1 | 0) != (($7_1 + $12_1 | 0) / ($6_1 | 0) | 0)) {
       break block4
      }
      $8_1 = $8_1 + $16 | 0;
      $12_1 = $12_1 + 1 | 0;
      if (($12_1 | 0) != ($4_1 | 0)) {
       continue
      }
      break;
     };
     $12_1 = $4_1;
    }
    $17 = $12_1 - $13_1 | 0;
    if (($17 | 0) >= 2) {
     $11_1 = 0;
     $9 = 1028;
     $8_1 = $15_1;
     while (1) {
      HEAP8[$8_1 | 0] = 0;
      $8_1 = $8_1 + 1 | 0;
      $9 = $9 - 1 | 0;
      if ($9) {
       continue
      }
      break;
     };
     $9 = $15_1;
     $19 = Math_imul($3_1, $13_1) + $2 << 4;
     $8_1 = $19 + $0 | 0;
     while (1) {
      $18 = $11_1 + 2272 | 0;
      $14_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$8_1 + 4 >> 2] * Math_fround(.5870000123977661)) + Math_fround(HEAPF32[$8_1 >> 2] * Math_fround(.29899999499320984))) + Math_fround(HEAPF32[$8_1 + 8 >> 2] * Math_fround(.11400000005960464)));
      $14_1 = Math_fround(Math_fround(Math_max($14_1 > Math_fround(1.0) ? Math_fround(1.0) : $14_1, Math_fround(0.0))) * Math_fround(255.0));
      block7 : {
       if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
        $10_1 = ~~$14_1;
        break block7;
       }
       $10_1 = -2147483648;
      }
      HEAP8[$18 | 0] = $10_1;
      $10_1 = ($9 + ($10_1 << 2) | 0) + 4 | 0;
      HEAP32[$10_1 >> 2] = HEAP32[$10_1 >> 2] + 1;
      $8_1 = $8_1 + $16 | 0;
      $11_1 = $11_1 + 1 | 0;
      if (($11_1 | 0) != ($17 | 0)) {
       continue
      }
      break;
     };
     $8_1 = 4;
     $11_1 = HEAP32[$9 >> 2];
     while (1) {
      $10_1 = $8_1 + $9 | 0;
      $11_1 = $11_1 + HEAP32[$10_1 >> 2] | 0;
      HEAP32[$10_1 >> 2] = $11_1;
      $8_1 = $8_1 + 4 | 0;
      if (($8_1 | 0) != 1028) {
       continue
      }
      break;
     };
     $11_1 = ($17 | 0) <= 1 ? 1 : $17;
     $8_1 = 0;
     while (1) {
      $10_1 = (HEAPU8[$8_1 + 2272 | 0] << 2) + $9 | 0;
      $18 = $10_1;
      $10_1 = HEAP32[$10_1 >> 2];
      HEAP32[$18 >> 2] = $10_1 + 1;
      HEAP32[($10_1 << 2) + 18656 >> 2] = $8_1;
      $8_1 = $8_1 + 1 | 0;
      if (($8_1 | 0) != ($11_1 | 0)) {
       continue
      }
      break;
     };
     $8_1 = $1_1 + $19 | 0;
     $10_1 = 18656;
     while (1) {
      $9 = ($2 + Math_imul($3_1, $13_1 + HEAP32[$10_1 >> 2] | 0) << 4) + $0 | 0;
      HEAPF32[$8_1 >> 2] = HEAPF32[$9 >> 2];
      HEAPF32[$8_1 + 4 >> 2] = HEAPF32[$9 + 4 >> 2];
      HEAPF32[$8_1 + 8 >> 2] = HEAPF32[$9 + 8 >> 2];
      HEAPF32[$8_1 + 12 >> 2] = HEAPF32[$9 + 12 >> 2];
      $10_1 = $10_1 + 4 | 0;
      $8_1 = $8_1 + $16 | 0;
      $11_1 = $11_1 - 1 | 0;
      if ($11_1) {
       continue
      }
      break;
     };
    }
    if (($4_1 | 0) > ($12_1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $15_1 + 1040 | 0;
 }
 
 function legalstub$2() {
  i64toi32_i32$HIGH_BITS = 909;
  setTempRet0(909);
  return 1024;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "pc_abi_version": $1, 
  "pc_manifest": legalstub$2, 
  "pc_alloc": $3, 
  "pc_filter": $5, 
  "fx_reset": $8, 
  "fx_alloc": $3, 
  "fx_u8": $10
 };
}

var retasmFunc = asmFunc({
  "env": env,
});

  return retasmFunc;
}
var ex=null, modo="";
function carregar(){
  if(ex) return Promise.resolve(modo);
  if(typeof WebAssembly==="object" && WebAssembly.instantiate){
    return WebAssembly.instantiate(b64bytes(WASM_B64),{}).then(function(r){ ex=r.instance.exports; modo="wasm"; return modo; })
      .catch(function(){ ex=asmFallback(); modo="js"; return modo; });
  }
  ex=asmFallback(); modo="js"; return Promise.resolve(modo);
}
/* dados: Uint8Array w*h*comps (3 ou 4). Devolve um novo Uint8Array do mesmo tamanho. */
function aplicar(dados,w,h,comps,p){
  if(!ex) throw new Error("motor nao carregado");
  var n=w*h*comps; ex.fx_reset();
  var ptr=ex.fx_alloc(n); if(!ptr) throw new Error("sem memoria");
  new Uint8Array(ex.memory.buffer,ptr,n).set(dados);
  var ef=typeof p.efeito==="number"?p.efeito:Math.max(0,NOMES.indexOf(p.efeito));
  var r=ex.fx_u8(ptr,w,h,comps,ef,+p.forca,+p.tamanho,+p.angulo,+p.fase,p.semente|0,p.mono?1:0);
  if(r) throw new Error(r===23?"sem memoria para esta imagem":"erro "+r);
  return new Uint8Array(ex.memory.buffer,ptr,n).slice();
}
root.Dobra={carregar:carregar,aplicar:aplicar,NOMES:NOMES,modo:function(){return modo;}};
})(typeof window!=="undefined"?window:globalThis);
