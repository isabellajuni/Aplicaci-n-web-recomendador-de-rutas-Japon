// src/data/compatibilityGraph.js
// Grafo ponderado: menor w = más “cerca” / más natural.
// Pesos 1–4:
// 1 = local / mismo corredor inmediato
// 2 = regional razonable
// 3 = enlace interprovincial / salto medio
// 4 = salto largo (solo si hace falta)

export const compatibilityGraph = {

  Asahikawa: [
    { to: "Asahikawa", w: 1 },
    { to: "Sounkyo", w: 1 },
    { to: "Furano", w: 1 },
    { to: "Nayoro", w: 2 },
    { to: "Sapporo", w: 2 },
    { to: "Obihiro", w: 3 },
  ],
  Sounkyo: [
    { to: "Sounkyo", w: 1 },
    { to: "Asahikawa", w: 1 },
  ],
  Furano: [
    { to: "Furano", w: 1 },
    { to: "Asahikawa", w: 1 },
    { to: "Obihiro", w: 2 },
  ],
  Nayoro: [
    { to: "Nayoro", w: 1 },
    { to: "Asahikawa", w: 2 },
    { to: "Wakkanai", w: 3 },
  ],
  Wakkanai: [
    { to: "Wakkanai", w: 1 },
    { to: "Rishiri", w: 2 }, // ferry
    { to: "Nayoro", w: 3 },
  ],
  Rishiri: [
    { to: "Rishiri", w: 1 },
    { to: "Wakkanai", w: 2 }, // ferry
  ],
  Sapporo: [
    { to: "Sapporo", w: 1 },
    { to: "Otaru", w: 1 },
    { to: "Tomakomai", w: 2 },
    { to: "Asahikawa", w: 2 },
    { to: "Hakodate", w: 3 },
  ],
  Otaru: [
    { to: "Otaru", w: 1 },
    { to: "Sapporo", w: 1 },
    { to: "Yoichi", w: 1 },
  ],
  Yoichi: [
    { to: "Yoichi", w: 1 },
    { to: "Otaru", w: 1 },
    { to: "Sapporo", w: 2 },
  ],
  Tomakomai: [
    { to: "Tomakomai", w: 1 },
    { to: "Noboribetsu", w: 1 },
    { to: "Sapporo", w: 2 },
    { to: "Hakodate", w: 3 },
  ],
  Noboribetsu: [
    { to: "Noboribetsu", w: 1 },
    { to: "Tomakomai", w: 1 },
    { to: "Sapporo", w: 2 },
  ],
  Obihiro: [
    { to: "Obihiro", w: 1 },
    { to: "Shintoku", w: 1 },
    { to: "Furano", w: 2 },
    { to: "Hiroo", w: 2 },
    { to: "Kushiro", w: 3 },
    { to: "Asahikawa", w: 3 },
  ],
  Shintoku: [
    { to: "Shintoku", w: 1 },
    { to: "Obihiro", w: 1 },
  ],
  Kushiro: [
    { to: "Kushiro", w: 1 },
    { to: "Akan Onsen", w: 1 },
    { to: "Hiroo", w: 2 },
    { to: "Obihiro", w: 3 },
    { to: "Abashiri", w: 4 }, // muy largo por carretera
  ],
  "Akan Onsen": [
    { to: "Akan Onsen", w: 1 },
    { to: "Kushiro", w: 1 },
  ],
  Hiroo: [
    { to: "Hiroo", w: 1 },
    { to: "Obihiro", w: 2 },
    { to: "Kushiro", w: 2 },
  ],
  Abashiri: [
    { to: "Abashiri", w: 1 },
    { to: "Utoro", w: 2 },
    { to: "Kushiro", w: 4 },
  ],
  Utoro: [
    { to: "Utoro", w: 1 },
    { to: "Abashiri", w: 2 },
  ],
  Hakodate: [
    { to: "Hakodate", w: 1 },
    { to: "Aomori", w: 2 }, // ferry / Seikan
    { to: "Sapporo", w: 3 },
    { to: "Tomakomai", w: 3 },
  ],


  Aomori: [
    { to: "Aomori", w: 1 },
    { to: "Towada", w: 2 },
    { to: "Hakodate", w: 2 },
    { to: "Morioka", w: 3 },
    { to: "Sendai", w: 4 },
  ],
  Towada: [
    { to: "Towada", w: 1 },
    { to: "Aomori", w: 2 },
    { to: "Morioka", w: 3 },
  ],
  Akita: [
    { to: "Akita", w: 1 },
    { to: "Yokote", w: 1 },
    { to: "Oga", w: 1 },
    { to: "Morioka", w: 1 },
  ],
  Yokote: [
    { to: "Yokote", w: 1 },
    { to: "Akita", w: 1 },
    { to: "Nyuto Onsen", w: 2 },
  ],
  Oga: [
    { to: "Oga", w: 1 },
    { to: "Akita", w: 1 },
  ],
  "Nyuto Onsen": [
    { to: "Nyuto Onsen", w: 1 },
    { to: "Yokote", w: 2 },
    { to: "Akita", w: 2 },
    { to: "Morioka", w: 2 },
  ],
  Morioka: [
    { to: "Morioka", w: 1 },
    { to: "Hachimantai", w: 1 },
    { to: "Ichinoseki", w: 2 },
    { to: "Miyako", w: 2 },
    { to: "Kamaishi", w: 2 },
    { to: "Kuzumaki", w: 2 },
    { to: "Aomori", w: 1 },
    { to: "Towada", w: 3 },
    { to: "Sendai", w: 1 },
  ],
  Hachimantai: [
    { to: "Hachimantai", w: 1 },
    { to: "Morioka", w: 1 },
  ],
  Ichinoseki: [
    { to: "Ichinoseki", w: 1 },
    { to: "Morioka", w: 2 },
    { to: "Sendai", w: 2 },
    { to: "Aizu-Wakamatsu", w: 4 },
  ],
  Kuzumaki: [
    { to: "Kuzumaki", w: 1 },
    { to: "Morioka", w: 2 },
  ],
  Miyako: [
    { to: "Miyako", w: 1 },
    { to: "Kamaishi", w: 2 },
    { to: "Morioka", w: 2 },
  ],
  Kamaishi: [
    { to: "Kamaishi", w: 1 },
    { to: "Miyako", w: 2 },
    { to: "Morioka", w: 2 },
  ],
  Sendai: [
    { to: "Sendai", w: 1 },
    { to: "Osaki", w: 1 },
    { to: "Ishinomaki", w: 1 },
    { to: "Shiroishi", w: 1 },
    { to: "Ichinoseki", w: 2 },
    { to: "Yamagata", w: 2 },
    { to: "Morioka", w: 1 },
    { to: "Mito", w: 3 },
    { to: "Niigata", w: 3 },
    { to: "Aomori", w: 4 }, 
  ],
  Osaki: [
    { to: "Osaki", w: 1 },
    { to: "Sendai", w: 1 },
  ],
  Ishinomaki: [
    { to: "Ishinomaki", w: 1 },
    { to: "Kesennuma", w: 2 },
    { to: "Sendai", w: 1 },
  ],
  Kesennuma: [
    { to: "Kesennuma", w: 1 },
    { to: "Ishinomaki", w: 2 },
  ],
  Shiroishi: [
    { to: "Shiroishi", w: 1 },
    { to: "Sendai", w: 1 },
    { to: "Yamagata", w: 2 },
    { to: "Fukushima", w: 2 },
  ],
  Yamagata: [
    { to: "Yamagata", w: 1 },
    { to: "Tsuruoka", w: 2 },
    { to: "Sakata", w: 2 },
    { to: "Ginzan Onsen", w: 2 },
    { to: "Sendai", w: 2 },
    { to: "Fukushima", w: 3 },
  ],
  Tsuruoka: [
    { to: "Tsuruoka", w: 1 },
    { to: "Yamagata", w: 2 },
    { to: "Sakata", w: 1 },
  ],
  Sakata: [
    { to: "Sakata", w: 1 },
    { to: "Tsuruoka", w: 1 },
    { to: "Yamagata", w: 2 },
    { to: "Niigata", w: 3 },
  ],
  "Ginzan Onsen": [
    { to: "Ginzan Onsen", w: 1 },
    { to: "Yamagata", w: 2 },
  ],
  Fukushima: [
    { to: "Fukushima", w: 1 },
    { to: "Urabandai", w: 2 },
    { to: "Shiroishi", w: 2 },
    { to: "Aizu-Wakamatsu", w: 3 },
    { to: "Niigata", w: 3 },
  ],
  Urabandai: [
    { to: "Urabandai", w: 1 },
    { to: "Fukushima", w: 2 },
    { to: "Aizu-Wakamatsu", w: 2 },
  ],
  "Aizu-Wakamatsu": [
    { to: "Aizu-Wakamatsu", w: 1 },
    { to: "Shimogo", w: 2 },
    { to: "Urabandai", w: 2 },
    { to: "Fukushima", w: 3 },
    { to: "Ichinoseki", w: 4 }, 
  ],
  Shimogo: [
    { to: "Shimogo", w: 1 },
    { to: "Aizu-Wakamatsu", w: 2 },
  ],

  Takasaki: [
    { to: "Takasaki", w: 1 },
    { to: "Maebashi", w: 1 },
    { to: "Kusatsu Onsen", w: 2 },
    { to: "Minakami", w: 2 },
    { to: "Matsumoto", w: 3 },
    { to: "Nagano", w: 3 },
  ],
  "Kusatsu Onsen": [
    { to: "Kusatsu Onsen", w: 1 },
    { to: "Takasaki", w: 2 },
  ],
  Minakami: [
    { to: "Minakami", w: 1 },
    { to: "Takasaki", w: 2 },
    { to: "Maebashi", w: 2 },
    { to: "Nagano", w: 3 },
    { to: "Matsumoto", w: 3 },
  ],
  Maebashi: [
    { to: "Maebashi", w: 1 },
    { to: "Takasaki", w: 1 },
    { to: "Shibukawa", w: 1 },
    { to: "Minakami", w: 2 },
  ],
  Shibukawa: [
    { to: "Shibukawa", w: 1 },
    { to: "Maebashi", w: 1 },
  ],
  Mito: [
    { to: "Mito", w: 1 },
    { to: "Hitachi", w: 1 },
    { to: "Kasama", w: 1 },
    { to: "Sendai", w: 3 },
  ],
  Hitachi: [
    { to: "Hitachi", w: 1 },
    { to: "Mito", w: 1 },
    { to: "Hitachiota", w: 1 },
  ],
  Kasama: [
    { to: "Kasama", w: 1 },
    { to: "Mito", w: 1 },
  ],
  Hitachiota: [
    { to: "Hitachiota", w: 1 },
    { to: "Hitachi", w: 1 },
  ],
  Utsunomiya: [
    { to: "Utsunomiya", w: 1 },
    { to: "Nikko", w: 1 },
    { to: "Nasu", w: 2 },
    { to: "Shiobara Onsen", w: 2 },
  ],
  Nikko: [
    { to: "Nikko", w: 1 },
    { to: "Utsunomiya", w: 1 },
    { to: "Kanuma", w: 1 },
  ],
  Kanuma: [
    { to: "Kanuma", w: 1 },
    { to: "Nikko", w: 1 },
    { to: "Utsunomiya", w: 2 },
  ],
  Nasu: [
    { to: "Nasu", w: 1 },
    { to: "Utsunomiya", w: 2 },
  ],
  "Shiobara Onsen": [
    { to: "Shiobara Onsen", w: 1 },
    { to: "Utsunomiya", w: 2 },
  ],

 
  Niigata: [
    { to: "Niigata", w: 1 },
    { to: "Murakami", w: 2 },
    { to: "Tokamachi", w: 2 },
    { to: "Sakata", w: 3 },
    { to: "Fukushima", w: 3 },
    { to: "Sendai", w: 3 },
    { to: "Nagano", w: 4 },
  ],
  Murakami: [
    { to: "Murakami", w: 1 },
    { to: "Niigata", w: 2 },
  ],
  Tokamachi: [
    { to: "Tokamachi", w: 1 },
    { to: "Niigata", w: 2 },
  ],
  Toyama: [
    { to: "Toyama", w: 1 },
    { to: "Tateyama", w: 1 },
    { to: "Kurobe", w: 1 },
    { to: "Kanazawa", w: 2 },
  ],
  Tateyama: [
    { to: "Tateyama", w: 1 },
    { to: "Toyama", w: 1 },
  ],
  Kurobe: [
    { to: "Kurobe", w: 1 },
    { to: "Toyama", w: 1 },
  ],
  Kanazawa: [
    { to: "Kanazawa", w: 1 },
    { to: "Toyama", w: 2 },
    { to: "Fukui", w: 2 },
    { to: "Takahama", w: 2 },
    { to: "Shirakawa-go", w: 2 },
    { to: "Takayama", w: 3 },
    { to: "Matsumoto", w: 4 },
    { to: "Okayama", w: 4 },
    { to: "Tottori", w: 4 },
  ],
  Takahama: [
    { to: "Takahama", w: 1 },
    { to: "Kanazawa", w: 2 },
    { to: "Fukui", w: 2 },
  ],
  Fukui: [
    { to: "Fukui", w: 1 },
    { to: "Eiheiji", w: 1 },
    { to: "Kanazawa", w: 2 },
    { to: "Takahama", w: 2 },
  ],
  Eiheiji: [
    { to: "Eiheiji", w: 1 },
    { to: "Fukui", w: 1 },
  ],
  Matsumoto: [
    { to: "Matsumoto", w: 1 },
    { to: "Kamikochi", w: 1 },
    { to: "Hakuba", w: 2 },
    { to: "Narai", w: 2 },
    { to: "Nagano", w: 2 },
    { to: "Takayama", w: 3 }, // bus de montaña
    { to: "Takasaki", w: 3 },
    { to: "Minakami", w: 3 },
    { to: "Kanazawa", w: 4 }, 
  ],
  Kamikochi: [
    { to: "Kamikochi", w: 1 },
    { to: "Matsumoto", w: 1 },
    { to: "Hirayu Onsen", w: 2 },
    { to: "Takayama", w: 3 },
  ],
  Nagano: [
    { to: "Nagano", w: 1 },
    { to: "Bessho Onsen", w: 1 },
    { to: "Ina", w: 2 },
    { to: "Matsumoto", w: 2 },
    { to: "Takasaki", w: 3 },
    { to: "Niigata", w: 4 },
  ],
  Ina: [
    { to: "Ina", w: 1 },
    { to: "Nagano", w: 2 },
    { to: "Matsumoto", w: 2 },
  ],
  Hakuba: [
    { to: "Hakuba", w: 1 },
    { to: "Matsumoto", w: 2 },
  ],
  Narai: [
    { to: "Narai", w: 1 },
    { to: "Matsumoto", w: 2 },
    { to: "Nakatsugawa", w: 3 },
  ],
  "Bessho Onsen": [
    { to: "Bessho Onsen", w: 1 },
    { to: "Nagano", w: 1 },
    { to: "Matsumoto", w: 2 },
  ],
  Takayama: [
    { to: "Takayama", w: 1 },
    { to: "Hida-Furukawa", w: 1 },
    { to: "Okuhida", w: 1 },
    { to: "Shinhotaka", w: 1 },
    { to: "Hirayu Onsen", w: 1 },
    { to: "Shirakawa-go", w: 2 },
    { to: "Gujo-Hachiman", w: 3 },
    { to: "Kanazawa", w: 3 },
    { to: "Matsumoto", w: 3 },
    { to: "Kamikochi", w: 3 },
    { to: "Mino", w: 4 },
  ],
  "Hida-Furukawa": [
    { to: "Hida-Furukawa", w: 1 },
    { to: "Takayama", w: 1 },
  ],
  "Shirakawa-go": [
    { to: "Shirakawa-go", w: 1 },
    { to: "Takayama", w: 2 },
    { to: "Kanazawa", w: 2 },
  ],
  Okuhida: [
    { to: "Okuhida", w: 1 },
    { to: "Takayama", w: 1 },
    { to: "Hirayu Onsen", w: 1 },
  ],
  Shinhotaka: [
    { to: "Shinhotaka", w: 1 },
    { to: "Takayama", w: 1 },
    { to: "Okuhida", w: 1 },
  ],
  "Hirayu Onsen": [
    { to: "Hirayu Onsen", w: 1 },
    { to: "Okuhida", w: 1 },
    { to: "Takayama", w: 1 },
    { to: "Kamikochi", w: 2 },
  ],
  "Gujo-Hachiman": [
    { to: "Gujo-Hachiman", w: 1 },
    { to: "Minokamo", w: 2 },
    { to: "Takayama", w: 3 },
  ],
  Minokamo: [
    { to: "Minokamo", w: 1 },
    { to: "Gujo-Hachiman", w: 2 },
    { to: "Mino", w: 2 },
  ],
  Mino: [
    { to: "Mino", w: 1 },
    { to: "Minokamo", w: 2 },
    { to: "Takayama", w: 4 }, 
  ],
  Nakatsugawa: [
    { to: "Nakatsugawa", w: 1 },
    { to: "Magome", w: 1 },
    { to: "Tsumago", w: 1 },
    { to: "Narai", w: 3 },
  ],
  Magome: [
    { to: "Magome", w: 1 },
    { to: "Nakatsugawa", w: 1 },
  ],
  Tsumago: [
    { to: "Tsumago", w: 1 },
    { to: "Nakatsugawa", w: 1 },
  ],


  Matsue: [
    { to: "Matsue", w: 1 },
    { to: "Izumo", w: 1 },
    { to: "Okuizumo", w: 2 },
    { to: "Hamada", w: 2 },
    { to: "Tottori", w: 3 },
    { to: "Tsuwano", w: 4 },
  ],
  Izumo: [
    { to: "Izumo", w: 1 },
    { to: "Matsue", w: 1 },
  ],
  Okuizumo: [
    { to: "Okuizumo", w: 1 },
    { to: "Matsue", w: 2 },
    { to: "Tsuwano", w: 3 },
  ],
  Hamada: [
    { to: "Hamada", w: 1 },
    { to: "Matsue", w: 2 },
  ],
  Tsuwano: [
    { to: "Tsuwano", w: 1 },
    { to: "Yamaguchi", w: 2 },
    { to: "Okuizumo", w: 3 }, 
    { to: "Shimonoseki", w: 3 },
    { to: "Matsue", w: 4 },
  ],
  Tottori: [
    { to: "Tottori", w: 1 },
    { to: "Iwami", w: 1 },
    { to: "Kurayoshi", w: 2 },
    { to: "Matsue", w: 3 },
    { to: "Okayama", w: 3 },
    { to: "Kanazawa", w: 4 },
  ],
  Iwami: [
    { to: "Iwami", w: 1 },
    { to: "Tottori", w: 1 },
  ],
  Kurayoshi: [
    { to: "Kurayoshi", w: 1 },
    { to: "Misasa", w: 1 },
    { to: "Tottori", w: 2 },
  ],
  Misasa: [
    { to: "Misasa", w: 1 },
    { to: "Kurayoshi", w: 1 },
  ],
  Yamaguchi: [
    { to: "Yamaguchi", w: 1 },
    { to: "Akiyoshidai", w: 1 },
    { to: "Yuda Onsen", w: 1 },
    { to: "Hagi", w: 2 },
    { to: "Shimonoseki", w: 2 },
    { to: "Tsuwano", w: 2 },
    { to: "Okayama", w: 4 },
    { to: "Takamatsu", w: 4 },
  ],
  Akiyoshidai: [
    { to: "Akiyoshidai", w: 1 },
    { to: "Yamaguchi", w: 1 },
    { to: "Shimonoseki", w: 2 },
  ],
  "Yuda Onsen": [
    { to: "Yuda Onsen", w: 1 },
    { to: "Yamaguchi", w: 1 },
  ],
  Shimonoseki: [
    { to: "Shimonoseki", w: 1 },
    { to: "Yamaguchi", w: 2 },
    { to: "Hagi", w: 2 },
    { to: "Akiyoshidai", w: 2 }, 
    { to: "Tsuwano", w: 3 },
    { to: "Nagasaki", w: 10 }, 
    { to: "Saga", w: 10 }, 
  ],
  Hagi: [
    { to: "Hagi", w: 1 },
    { to: "Shimonoseki", w: 2 },
    { to: "Yamaguchi", w: 2 },
  ],
  Okayama: [
    { to: "Okayama", w: 1 },
    { to: "Kurashiki", w: 1 },
    { to: "Takamatsu", w: 1 }, 
    { to: "Niimi", w: 2 },
    { to: "Maniwa", w: 2 },
    { to: "Tottori", w: 3 },
    { to: "Kanazawa", w: 4 },
    { to: "Yamaguchi", w: 4 }, 
  ],
  Kurashiki: [
    { to: "Kurashiki", w: 1 },
    { to: "Okayama", w: 1 },
  ],
  Niimi: [
    { to: "Niimi", w: 1 },
    { to: "Maniwa", w: 1 },
    { to: "Okayama", w: 2 },
  ],
  Maniwa: [
    { to: "Maniwa", w: 1 },
    { to: "Niimi", w: 1 },
    { to: "Okayama", w: 2 },
  ],


  Tokushima: [
    { to: "Tokushima", w: 1 },
    { to: "Takamatsu", w: 2 },
    { to: "Awa-Ikeda", w: 2 },
  ],
  Takamatsu: [
    { to: "Takamatsu", w: 1 },
    { to: "Okayama", w: 1 },
    { to: "Tokushima", w: 2 },
    { to: "Imabari", w: 3 },
    { to: "Yamaguchi", w: 4 }, 
  ],
  Imabari: [
    { to: "Imabari", w: 1 },
    { to: "Takamatsu", w: 3 },
    { to: "Kochi", w: 4 },
  ],
  Kochi: [
    { to: "Kochi", w: 1 },
    { to: "Otoyo", w: 1 },
    { to: "Awa-Ikeda", w: 3 },
    { to: "Imabari", w: 4 },
  ],
  "Awa-Ikeda": [
    { to: "Awa-Ikeda", w: 1 },
    { to: "Oboke", w: 1 },
    { to: "Otoyo", w: 2 },
    { to: "Tokushima", w: 2 },
    { to: "Kochi", w: 3 },
  ],
  Otoyo: [
    { to: "Otoyo", w: 1 },
    { to: "Kochi", w: 1 },
    { to: "Awa-Ikeda", w: 2 },
  ],
  Oboke: [
    { to: "Oboke", w: 1 },
    { to: "Awa-Ikeda", w: 1 },
  ],


  Oita: [
    { to: "Oita", w: 1 },
    { to: "Yufuin", w: 1 },
    { to: "Kuju", w: 1 },
    { to: "Aso", w: 2 },
    { to: "Kumamoto", w: 1 },
    { to: "Nagasaki", w: 3 }, 
  ],
  Yufuin: [
    { to: "Yufuin", w: 1 },
    { to: "Oita", w: 1 },
    { to: "Kuju", w: 1 },
    { to: "Aso", w: 2 },
    { to: "Kumamoto", w: 2 },
    { to: "Nagasaki", w: 3 },
  ],
  Kuju: [
    { to: "Kuju", w: 1 },
    { to: "Yufuin", w: 1 },
    { to: "Oita", w: 1 },
    { to: "Aso", w: 2 },
    { to: "Kumamoto", w: 1 },
    { to: "Nagasaki", w: 3 },
  ],
  Aso: [
    { to: "Aso", w: 1 },
    { to: "Kumamoto", w: 1 },
    { to: "Kuju", w: 2 },
    { to: "Oita", w: 2 },
    { to: "Yufuin", w: 2 },
    { to: "Hitoyoshi", w: 2 },
    { to: "Nagasaki", w: 3 },
  ],
  Kumamoto: [
    { to: "Kumamoto", w: 1 },
    { to: "Aso", w: 1 },
    { to: "Hitoyoshi", w: 2 },
    { to: "Kagoshima", w: 3 },
    { to: "Saga", w: 3 },      // norte de Kyushu, pero sin Fukuoka intermedio
    { to: "Oita", w: 2 },
    { to: "Yufuin", w: 2 },
    { to: "Kuju", w: 2 },
    { to: "Nagasaki", w: 3 },
  ],
  Hitoyoshi: [
    { to: "Hitoyoshi", w: 1 },
    { to: "Aso", w: 2 },
    { to: "Kumamoto", w: 2 },
    { to: "Kagoshima", w: 3 },
    { to: "Miyazaki", w: 3 },
  ],
  Kagoshima: [
    { to: "Kagoshima", w: 1 },
    { to: "Ibusuki", w: 1 },
    { to: "Kirishima", w: 1 },
    { to: "Miyazaki", w: 2 },
    { to: "Hitoyoshi", w: 3 },
    { to: "Kumamoto", w: 1 },
  ],
  Ibusuki: [
    { to: "Ibusuki", w: 1 },
    { to: "Kagoshima", w: 1 },
  ],
  Kirishima: [
    { to: "Kirishima", w: 1 },
    { to: "Kagoshima", w: 1 },
    { to: "Miyazaki", w: 2 },
  ],
  Miyazaki: [
    { to: "Miyazaki", w: 1 },
    { to: "Nichinan", w: 1 },
    { to: "Kirishima", w: 2 },
    { to: "Kagoshima", w: 2 },
    { to: "Hitoyoshi", w: 3 },
  ],
  Nichinan: [
    { to: "Nichinan", w: 1 },
    { to: "Miyazaki", w: 1 },
  ],
  Saga: [
    { to: "Saga", w: 1 },
    { to: "Kashima", w: 1 },
    { to: "Nagasaki", w: 2 },
    { to: "Kumamoto", w: 1 },
    //{ to: "Shimonoseki", w: 12 }, 
  ],
  Kashima: [
    { to: "Kashima", w: 1 },
    { to: "Saga", w: 1 },
    { to: "Nagasaki", w: 2 },
  ],
  Nagasaki: [
    { to: "Nagasaki", w: 1 },
    { to: "Nomo", w: 1 },
    { to: "Goto", w: 4 },      // ferry
    { to: "Saga", w: 2 },
    { to: "Kashima", w: 2 },
    { to: "Kumamoto", w: 1 },
    { to: "Oita", w: 3 },
    { to: "Yufuin", w: 3 },
    //{ to: "Shimonoseki", w: 12 }, 
  ],
  Nomo: [
    { to: "Nomo", w: 1 },
    { to: "Nagasaki", w: 1 },
  ],
  Goto: [
    { to: "Goto", w: 1 },
    { to: "Nagasaki", w: 3 }, // ferry
  ],
};
