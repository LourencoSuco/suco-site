/* ===================================================
   FLYSAFE — MAPA INTERATIVO (Google Maps JavaScript API)
   Mostra a localização do escritório da FlySafe em Luanda.

   IMPORTANTE: substituir CHAVE_API_GOOGLE_MAPS por uma chave
   real antes de publicar — ver instruções em:
   https://developers.google.com/maps/documentation/javascript/get-api-key
   =================================================== */

const FLYSAFE_MAPA_CONFIG = {
  CHAVE_API_GOOGLE_MAPS: 'COLOQUE_AQUI_A_SUA_CHAVE_API',
  // Coordenadas aproximadas do centro de Luanda (zona da Ingombota)
  LOCALIZACAO: { lat: -8.8159, lng: 13.2306 },
  ZOOM: 15
};

/**
 * Carrega a Maps JavaScript API dinamicamente e inicializa o mapa.
 * Segue o padrão de carregamento assíncrono recomendado pela Google
 * (loading=async + importLibrary).
 */
function flysafeIniciarMapa() {
  const contentor = document.getElementById('mapa-flysafe');
  const aviso = document.getElementById('mapa-aviso-chave');
  if (!contentor) return;

  const chave = FLYSAFE_MAPA_CONFIG.CHAVE_API_GOOGLE_MAPS;
  if (!chave || chave.indexOf('COLOQUE_AQUI') !== -1) {
    // Chave ainda não configurada — mantém o aviso visível, não tenta carregar a API
    return;
  }

  // Bootstrap oficial de carregamento assíncrono da Maps JavaScript API
  /* eslint-disable */
  (g => { var h, a, k, p = "The Google Maps JavaScript API", c = "google", l = "importLibrary", q = "__ib__", m = document, b = window; b = b[c] || (b[c] = {}); var d = b.maps || (b.maps = {}), r = new Set, e = new URLSearchParams, u = () => h || (h = new Promise(async (f, n) => { await (a = m.createElement("script")); e.set("libraries", [...r] + ""); for (k in g) e.set(k.replace(/[A-Z]/g, t => "_" + t[0].toLowerCase()), g[k]); e.set("callback", c + ".maps." + q); a.src = `https://maps.${c}apis.com/maps/api/js?` + e; d[q] = f; a.onerror = () => h = n(Error(p + " could not load.")); a.nonce = m.querySelector("script[nonce]")?.nonce || ""; m.head.append(a); })); d[l] ? console.warn(p + " only loads once. Ignoring:", g) : d[l] = (f, ...n) => r.add(f) && u().then(() => d[l](f, ...n)) })({
    key: chave,
    v: "weekly"
  });
  /* eslint-enable */

  async function inicializar() {
    try {
      const { Map } = await google.maps.importLibrary('maps');
      const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');

      const mapa = new Map(contentor, {
        center: FLYSAFE_MAPA_CONFIG.LOCALIZACAO,
        zoom: FLYSAFE_MAPA_CONFIG.ZOOM,
        mapId: 'FLYSAFE_MAPA_CONTACTOS'
      });

      new AdvancedMarkerElement({
        map: mapa,
        position: FLYSAFE_MAPA_CONFIG.LOCALIZACAO,
        title: 'FlySafe — Edifício Fartec, Luanda'
      });

      if (aviso) aviso.style.display = 'none';
    } catch (erro) {
      console.warn('Não foi possível carregar o Google Maps:', erro);
      // Mantém o aviso/fallback visível em caso de erro (chave inválida, sem rede, etc.)
    }
  }

  inicializar();
}

document.addEventListener('DOMContentLoaded', flysafeIniciarMapa);
