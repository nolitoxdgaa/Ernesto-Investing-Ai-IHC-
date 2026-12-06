"""Cálculo determinista de escenarios de estrés y matriz de correlación para carteras y activos."""
import math
import numpy as np

ESCENARIOS_DEF = [
    {
        "id": "caida_mercado",
        "nombre": "Caída general S&P 500 (SPY -10 %)",
        "referencia": "SPY",
        "choque_base_pct": -10.0,
        "metodo": "Impacto lineal por Beta frente a SPY: -10 % × beta_SPY"
    },
    {
        "id": "choque_tecnologico",
        "nombre": "Corrección tecnológica Nasdaq (QQQ -15 %)",
        "referencia": "QQQ",
        "choque_base_pct": -15.0,
        "metodo": "Transmisión por correlación y razón de volatilidades frente a QQQ"
    },
    {
        "id": "estres_materias_primas",
        "nombre": "Choque minero y emergentes Perú (EPU -12 %)",
        "referencia": "EPU",
        "choque_base_pct": -12.0,
        "metodo": "Transmisión por correlación y razón de volatilidades frente a EPU"
    },
    {
        "id": "cola_cvar_10s",
        "nombre": "Episodio de cola severa (CVaR 95 % × √10 sesiones)",
        "referencia": "CVaR95",
        "choque_base_pct": -10.0,
        "metodo": "Pérdida esperada en el 5 % peor diario escalada a 10 sesiones hábiles"
    }
]


def construir_estres(d01, d02, d04, d05, d08, d10, corte):
    """Construye el objeto 14_estres_y_correlacion.json sin cifras escritas a mano."""
    tickers = [a["ticker"] for a in d01]
    idx_map = {t: i for i, t in enumerate(tickers)}
    corr = np.asarray(d04["correlacion"], dtype=float)
    precios_10 = {a["ticker"]: float(a["ultimo"]) for a in d10}

    vols = np.array([float(a["volatilidad_anual"]) for a in d01], dtype=float)
    betas = np.array([float(a["beta_SPY"]) for a in d01], dtype=float)

    idx_qqq = idx_map["QQQ"]
    idx_epu = idx_map["EPU"]
    vol_qqq = max(vols[idx_qqq], 1e-6)
    vol_epu = max(vols[idx_epu], 1e-6)

    activos_out = []
    choques_por_ticker = {}

    for i, item in enumerate(d01):
        tk = item["ticker"]
        serie = np.asarray(d02["cierres"][tk], dtype=float)
        rets = serie[1:] / serie[:-1] - 1.0
        perdidas = -rets[-252:]
        cola = int(math.ceil(len(perdidas) * 0.05))
        cvar95 = float(np.partition(perdidas, len(perdidas) - cola)[-cola:].mean() * 100.0)
        dd_min = float(((serie / np.maximum.accumulate(serie)) - 1.0).min() * 100.0)
        corr_otros = [corr[i, j] for j in range(len(tickers)) if j != i]
        corr_media = float(np.mean(corr_otros))

        ch_mkt = round(-10.0 * float(betas[i]), 2)
        ch_tech = round(-15.0 * float(corr[i, idx_qqq]) * float(vols[i] / vol_qqq), 2)
        ch_peru = round(-12.0 * float(corr[i, idx_epu]) * float(vols[i] / vol_epu), 2)
        ch_cvar = round(-cvar95 * math.sqrt(10.0), 2)

        choques = {
            "caida_mercado": ch_mkt,
            "choque_tecnologico": ch_tech,
            "estres_materias_primas": ch_peru,
            "cola_cvar_10s": ch_cvar
        }
        choques_por_ticker[tk] = choques
        pred5 = d05["predicciones"][tk]
        activos_out.append({
            "ticker": tk,
            "nombre": item["nombre"],
            "grupo": item["grupo"],
            "ultimo": round(precios_10[tk], 2),
            "volatilidad_anual_pct": round(float(vols[i]) * 100.0, 2),
            "beta_spy": round(float(betas[i]), 3),
            "cvar95_diario_pct": round(cvar95, 2),
            "max_drawdown_504d_pct": round(dd_min, 2),
            "corr_media_universo": round(corr_media, 3),
            "consenso_clasificacion": pred5["consenso"],
            "prob_sube": round(float(pred5["prob_media"]), 3),
            "choques_pct": choques
        })

    # Evaluar las 3 carteras de riesgo + Igual ponderado (1/N)
    carteras_def = {niv["nivel"]: niv["pesos"] for niv in d08["niveles"]}
    carteras_def["Igual ponderado (1/N)"] = {t: 1.0 / len(tickers) for t in tickers}

    carteras_out = {}
    for nombre_c, pesos in carteras_def.items():
        activos_c = [t for t in tickers if pesos.get(t, 0.0) > 0]
        pares = []
        for a_i in range(len(activos_c)):
            for b_i in range(a_i + 1, len(activos_c)):
                pares.append(corr[idx_map[activos_c[a_i]], idx_map[activos_c[b_i]]])
        corr_int = round(float(np.mean(pares)) if pares else 0.0, 3)

        res_esc = {}
        for esc in ESCENARIOS_DEF:
            eid = esc["id"]
            contrib = {t: float(pesos.get(t, 0.0)) * choques_por_ticker[t][eid] for t in activos_c}
            imp_pct = round(sum(contrib.values()), 2)
            peor_tk = min(contrib.items(), key=lambda kv: kv[1])[0] if contrib else tickers[0]
            res_esc[eid] = {
                "impacto_pct": imp_pct,
                "impacto_usd_base_100k": round(1000.0 * imp_pct, 2),
                "activo_mayor_caida": peor_tk,
                "contribucion_mayor_caida_pct": round(contrib.get(peor_tk, 0.0), 2)
            }
        carteras_out[nombre_c] = {
            "num_activos": len(activos_c),
            "correlacion_interna_media": corr_int,
            "escenarios": res_esc
        }

    return {
        "version": "1.0.0",
        "fecha_corte": corte,
        "aviso": "Simulación educativa de estrés paramétrico e interdependencia lineal (correlación y CVaR 95 %). No predice crisis reales ni constituye asesoría de inversión.",
        "escenarios": ESCENARIOS_DEF,
        "tickers": tickers,
        "correlacion": [[round(float(v), 4) for v in fila] for fila in corr],
        "activos": activos_out,
        "carteras_referencia": carteras_out
    }
