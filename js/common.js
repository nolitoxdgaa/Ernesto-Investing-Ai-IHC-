/* Ernesto Investing AI — Núcleo Transversal W14
   - Internacionalización en 5 locales BCP 47 (es-PE, en-US, ar-EG RTL, ja-JP, qu-PE) y glosario de 1 rótulo por concepto.
   - Comportamiento web real: History API (pushState/replaceState/popstate), migas, document.title único y rutas inválidas.
   - Aceleradores accesibles: Paleta global Ctrl+K / «/», menú contextual sobre activos, Deshacer (Ctrl+Z + botón toast).
   - PWA y aviso explícito sin conexión con fecha de corte (2026-11-11) + declaración transparente de localStorage. */

const LOCALES_INFO = {
  "es-PE": { name: "Español", dir: "ltr", lang: "es-PE", draft: false },
  "en-US": { name: "English", dir: "ltr", lang: "en-US", draft: false },
  "ar-EG": { name: "العربية (borrador)", dir: "rtl", lang: "ar-EG", draft: true },
  "ja-JP": { name: "日本語 (borrador)", dir: "ltr", lang: "ja-JP", draft: true },
  "qu-PE": { name: "Runasimi (borrador)", dir: "ltr", lang: "qu-PE", draft: true }
};

const TIMEZONES = [
  { id: "America/Lima", label: "Lima (UTC-5)" },
  { id: "America/New_York", label: "Nueva York (ET)" },
  { id: "Asia/Riyadh", label: "Riad (UTC+3)" },
  { id: "Asia/Tokyo", label: "Tokio (JST)" },
  { id: "Europe/Madrid", label: "Madrid (CET)" }
];

const I18N_DICTS = {
  "es-PE": {
    "brand": "Ernesto Investing AI",
    "grp_market": "Mercado",
    "grp_watch": "Vigilancia",
    "grp_models": "Modelos y Señales",
    "grp_portfolio": "Cartera",
    "grp_trade": "Operación",
    "grp_account": "Cuenta",
    "nav_dash": "Panel de mercado",
    "dash_title": "Panel de mercado",
    "nav_activo": "Detalle de activo",
    "activo_title": "Detalle de activo",
    "nav_comparador": "Comparador de activos",
    "comparador_title": "Comparador de activos",
    "nav_watch": "Lista de seguimiento",
    "watchlist_title": "Lista de seguimiento",
    "nav_recomendaciones": "Recomendaciones",
    "recomendaciones_title": "Recomendaciones",
    "nav_clasificacion": "Clasificación binaria",
    "clasificacion_title": "Clasificación binaria",
    "nav_regresion": "Regresión a 30 sesiones",
    "regresion_title": "Regresión a 30 sesiones",
    "nav_opt": "Optimizador de portafolios",
    "opt_title": "Optimizador de portafolios",
    "nav_portafolios": "Portafolios por riesgo",
    "portafolios_title": "Portafolios por riesgo",
    "nav_backtesting": "Backtesting histórico",
    "nav_estres": "Simulador de estrés",
    "estres_title": "Simulador de estrés y correlación",
    "mode_label": "Fuente de datos",
    "mode_datalab": "🧪 DataLab (sintético)",
    "mode_real": "📡 Reales · Yahoo",
    "disclaimer_real": "Datos reales de precios de Yahoo Finance (yfinance, corte {corte}); 36 modelos entrenados en Python (GitHub Actions) con fines educativos. No constituye asesoría de inversión.",
    "backtesting_title": "Backtesting histórico",
    "nav_trade": "Trading simulado",
    "trading_title": "Trading simulado",
    "nav_ordenes": "Historial de órdenes",
    "ordenes_title": "Historial de órdenes",
    "nav_leaderboard": "Ranking de la liga",
    "leaderboard_title": "Ranking de la liga",
    "nav_perfil": "Perfil de inversionista",
    "perfil_title": "Perfil de inversionista",
    "nav_config": "Configuración",
    "config_title": "Configuración",
    "nav_ayuda": "Centro de ayuda",
    "ayuda_title": "Centro de ayuda",
    "nav_acercade": "Acerca de",
    "acercade_title": "Acerca de",
    "home_crumb": "Inicio",
    "cmd_btn": "Buscar",
    "cmd_placeholder": "Buscar activo (ej. NVDA), módulo o acción…",
    "install_pwa": "Instalar app",
    "theme_toggle": "Tema",
    "lang_label": "Idioma",
    "tz_label": "Zona horaria",
    "skip_to_content": "Saltar al contenido principal",
    "disclaimer": "Datos sintéticos educativos (corte 2026-11-11). No es asesoría de inversión ni ejecuta órdenes reales.",
    "offline_msg": "Sin conexión: viendo copia local en caché (corte sintético: 2026-11-11); los datos pueden estar desactualizados.",
    "storage_notice": "Almacenamiento local: su Lista de seguimiento, alertas, decisiones y órdenes simuladas se guardan solo en este navegador (localStorage).",
    "manage_storage": "Gestionar datos",
    "undo_btn": "Deshacer",
    "undone_msg": "Acción deshecha correctamente.",
    "not_found_title": "Ruta o activo no encontrado",
    "not_found_desc": "El código solicitado no existe en el universo de 26 activos. Elija un activo válido o vuelva al Panel de mercado.",
    "back_to_market": "Volver al Panel de mercado",
    "today": "hoy",
    "candles_title": "Velas del activo (últimas 120 sesiones sintéticas)",
    "asset_label": "Activo",
    "filter_group": "Filtrar por grupo",
    "all_groups": "Todos los grupos",
    "universe_title": "Universo de 26 activos",
    "table_caption": "Variaciones y riesgo (clic derecho o botones para acciones rápidas)",
    "col_ticker": "Ticker",
    "col_group": "Grupo",
    "col_last": "Último (USD)",
    "col_vol": "Vol. anual",
    "col_beta": "Beta",
    "col_actions": "Acciones",
    "add_asset": "Agregar activo a Lista de seguimiento",
    "btn_add": "Seguir activo",
    "signal": "Estado de alertas",
    "remove": "Quitar",
    "configured_alerts": "Alertas de precio y variación",
    "new_order": "Nueva orden simulada",
    "order_type": "Operación",
    "btn_buy": "Comprar (simulado)",
    "btn_sell": "Vender (simulado)",
    "qty": "Cantidad",
    "place_order": "Ejecutar orden simulada",
    "available_cash": "Efectivo simulado disponible",
    "portfolio": "Valor neto del portafolio (NAV)",
    "open_positions": "Posiciones abiertas (simuladas)",
    "cost": "Costo prom.",
    "league_desc": "Clasificación comparativa frente a participantes simulados según el rendimiento de su cartera.",
    "col_rank": "#",
    "col_alias": "Participante",
    "col_team": "Equipo",
    "col_return": "Retorno",
    "col_trades": "Órdenes",
    "col_sharpe": "Sharpe",
    "perfil_desc": "Ficha del inversionista simulado, tolerancia al riesgo y resumen de actividad local.",
    "user_name": "Inversionista Demo IHC",
    "user_id": "Sesión anónima local",
    "virtual_capital": "Efectivo simulado actual",
    "risk_tolerance": "Tolerancia al riesgo",
    "risk": "Nivel de riesgo preferido",
    "conservative": "Conservador",
    "moderate": "Moderado",
    "aggressive": "Agresivo",
    "save_prefs": "Guardar preferencias",
    "total_trades": "Órdenes registradas",
    "win_rate": " Señales revisadas",
    "best_asset": "Activo referencia",
    "config_desc": "Ajuste de idioma, zona horaria, tema visual y control transparente de datos locales.",
    "reset_demo": "Borrar datos locales y restaurar demo",
    "ayuda_desc": "Guía del modelo conceptual, glosario unificado y tabla completa de atajos de teclado.",
    "faq_title": "Preguntas frecuentes",
    "glossary_title": "Glosario oficial (un rótulo por concepto)",
    "acercade_desc": "Arquitectura, modelo conceptual, créditos de referencia y declaración de integridad académica.",
    "ethics_title": "Declaración de Veracidad, Créditos e IA (G.10)",
    "ethics_decl": "Todos los precios, pronósticos y carteras son sintéticos (anclados al cierre 2026-11-11). No constituye asesoría de inversión.",
    "team_title": "Equipo y créditos de referencia",
    "version_info": "Versión 3.0 Web-First & Modelo Conceptual (Semana 14 · IHC 2026-II)"
  },
  "en-US": {
    "brand": "Ernesto Investing AI",
    "grp_market": "Market",
    "grp_watch": "Monitoring",
    "grp_models": "Models & Signals",
    "grp_portfolio": "Portfolio",
    "grp_trade": "Trading",
    "grp_account": "Account",
    "nav_dash": "Market Dashboard",
    "dash_title": "Market Dashboard",
    "nav_activo": "Asset Detail",
    "activo_title": "Asset Detail",
    "nav_comparador": "Asset Comparator",
    "comparador_title": "Asset Comparator",
    "nav_watch": "Watchlist",
    "watchlist_title": "Watchlist",
    "nav_recomendaciones": "Recommendations",
    "recomendaciones_title": "Recommendations",
    "nav_clasificacion": "Binary Classification",
    "clasificacion_title": "Binary Classification",
    "nav_regresion": "30-Session Regression",
    "regresion_title": "30-Session Regression",
    "nav_opt": "Portfolio Optimizer",
    "opt_title": "Portfolio Optimizer",
    "nav_portafolios": "Risk Portfolios",
    "portafolios_title": "Risk Portfolios",
    "nav_backtesting": "Historical Backtesting",
    "nav_estres": "Stress & Correlation Lab",
    "estres_title": "Stress & Correlation Lab",
    "mode_label": "Data source",
    "mode_datalab": "🧪 DataLab (synthetic)",
    "mode_real": "📡 Real · Yahoo",
    "disclaimer_real": "Real market prices from Yahoo Finance (yfinance, cutoff {corte}); 36 models trained in Python (GitHub Actions) for educational use only. Not investment advice.",
    "backtesting_title": "Historical Backtesting",
    "nav_trade": "Paper Trading",
    "trading_title": "Paper Trading",
    "nav_ordenes": "Order History",
    "ordenes_title": "Order History",
    "nav_leaderboard": "League Ranking",
    "leaderboard_title": "League Ranking",
    "nav_perfil": "Investor Profile",
    "perfil_title": "Investor Profile",
    "nav_config": "Settings",
    "config_title": "Settings",
    "nav_ayuda": "Help Center",
    "ayuda_title": "Help Center",
    "nav_acercade": "About",
    "acercade_title": "About",
    "home_crumb": "Home",
    "cmd_btn": "Search",
    "cmd_placeholder": "Search ticker (e.g. NVDA), module or action…",
    "install_pwa": "Install App",
    "theme_toggle": "Theme",
    "lang_label": "Language",
    "tz_label": "Time zone",
    "skip_to_content": "Skip to main content",
    "disclaimer": "Educational synthetic data (cutoff 2026-11-11). Not investment advice; no real orders executed.",
    "offline_msg": "Offline mode: viewing cached local shell (synthetic cutoff: 2026-11-11); data may be outdated.",
    "storage_notice": "Local storage: your Watchlist, alerts, decisions, and paper orders live only in this browser (localStorage).",
    "manage_storage": "Manage data",
    "undo_btn": "Undo",
    "undone_msg": "Action undone.",
    "not_found_title": "Route or asset not found",
    "not_found_desc": "The requested ticker does not exist in the 26-asset universe. Choose a valid asset or return to Market Dashboard.",
    "back_to_market": "Back to Market Dashboard",
    "today": "today",
    "candles_title": "Asset Candlesticks (last 120 synthetic sessions)",
    "asset_label": "Asset",
    "filter_group": "Filter by group",
    "all_groups": "All groups",
    "universe_title": "26-Asset Universe",
    "table_caption": "Variations and risk (right-click or buttons for quick actions)",
    "col_ticker": "Ticker",
    "col_group": "Group",
    "col_last": "Last (USD)",
    "col_vol": "Annual Vol.",
    "col_beta": "Beta",
    "col_actions": "Actions",
    "add_asset": "Add asset to Watchlist",
    "btn_add": "Follow asset",
    "signal": "Alert status",
    "remove": "Remove",
    "configured_alerts": "Price and change alerts",
    "new_order": "New paper order",
    "order_type": "Side",
    "btn_buy": "Buy (simulated)",
    "btn_sell": "Sell (simulated)",
    "qty": "Quantity",
    "place_order": "Submit paper order",
    "available_cash": "Available virtual cash",
    "portfolio": "Portfolio Net Asset Value (NAV)",
    "open_positions": "Open positions (simulated)",
    "cost": "Avg. cost",
    "league_desc": "Comparative league ranking based on simulated portfolio return.",
    "col_rank": "#",
    "col_alias": "Participant",
    "col_team": "Team",
    "col_return": "Return",
    "col_trades": "Orders",
    "col_sharpe": "Sharpe",
    "perfil_desc": "Simulated investor profile, risk tolerance, and local activity summary.",
    "user_name": "IHC Demo Investor",
    "user_id": "Local anonymous session",
    "virtual_capital": "Current simulated cash",
    "risk_tolerance": "Risk tolerance",
    "risk": "Preferred risk level",
    "conservative": "Conservative",
    "moderate": "Moderate",
    "aggressive": "Aggressive",
    "save_prefs": "Save preferences",
    "total_trades": "Recorded orders",
    "win_rate": "Reviewed signals",
    "best_asset": "Reference asset",
    "config_desc": "Language, time zone, visual theme, and transparent local storage controls.",
    "reset_demo": "Clear local data & restore demo",
    "ayuda_desc": "Conceptual model guide, unified glossary, and keyboard shortcuts.",
    "faq_title": "Frequently Asked Questions",
    "glossary_title": "Official Glossary (one label per concept)",
    "acercade_desc": "Architecture, conceptual model, credits, and academic integrity statement.",
    "ethics_title": "Veracity, Credits & AI Disclosure (G.10)",
    "ethics_decl": "All prices, forecasts, and portfolios are synthetic (anchored to 2026-11-11). Not investment advice.",
    "team_title": "Team & Reference Credits",
    "version_info": "Version 3.0 Web-First & Conceptual Model (Week 14 · HCI 2026-II)"
  },
  "ar-EG": {
    "brand": "إرنستو للاستثمار بالذكاء الاصطناعي",
    "grp_market": "السوق",
    "grp_watch": "المتابعة",
    "grp_models": "النماذج والإشارات",
    "grp_portfolio": "المحفظة",
    "grp_trade": "التداول",
    "grp_account": "الحساب",
    "nav_dash": "لوحة السوق",
    "dash_title": "لوحة السوق",
    "nav_activo": "تفاصيل الأصل",
    "activo_title": "تفاصيل الأصل",
    "nav_comparador": "مقارن الأصول",
    "comparador_title": "مقارن الأصول",
    "nav_watch": "قائمة المتابعة",
    "watchlist_title": "قائمة المتابعة",
    "nav_recomendaciones": "التوصيات",
    "recomendaciones_title": "التوصيات",
    "nav_clasificacion": "التصنيف الثنائي",
    "clasificacion_title": "التصنيف الثنائي",
    "nav_regresion": "انحدار ٣٠ جلسة",
    "regresion_title": "انحدار ٣٠ جلسة",
    "nav_opt": "محسن المحافظ",
    "opt_title": "محسن المحافظ",
    "nav_portafolios": "محافظ حسب المخاطر",
    "portafolios_title": "محافظ حسب المخاطر",
    "nav_backtesting": "الاختبار التاريخي",
    "nav_estres": "مختبر الضغط والارتباط",
    "estres_title": "مختبر الضغط والارتباط",
    "mode_label": "مصدر البيانات",
    "mode_datalab": "🧪 مختبر البيانات (اصطناعي)",
    "mode_real": "📡 بيانات حقيقية · ياهو",
    "disclaimer_real": "بيانات أسعار حقيقية من ياهو فاينانس (تاريخ القطع {corte})؛ ٣٦ نموذجاً مدرباً لأغراض تعليمية فقط وليست نصيحة استثمارية.",
    "backtesting_title": "الاختبار التاريخي",
    "nav_trade": "تداول افتراضي",
    "trading_title": "تداول افتراضي",
    "nav_ordenes": "سجل الأوامر",
    "ordenes_title": "سجل الأوامر",
    "nav_leaderboard": "ترتيب الدوري",
    "leaderboard_title": "ترتيب الدوري",
    "nav_perfil": "ملف المستثمر",
    "perfil_title": "ملف المستثمر",
    "nav_config": "الإعدادات",
    "config_title": "الإعدادات",
    "nav_ayuda": "مركز المساعدة",
    "ayuda_title": "مركز المساعدة",
    "nav_acercade": "حول النظام",
    "acercade_title": "حول النظام",
    "home_crumb": "الرئيسية",
    "cmd_btn": "بحث",
    "cmd_placeholder": "ابحث عن أصل أو وحدة أو إجراء…",
    "install_pwa": "تثبيت التطبيق",
    "theme_toggle": "المظهر",
    "lang_label": "اللغة",
    "tz_label": "المنطقة الزمنية",
    "skip_to_content": "الانتقال إلى المحتوى الرئيسي",
    "disclaimer": "بيانات اصطناعية تعليمية (تاريخ القطع 2026-11-11). ليست نصيحة استثمارية (مسودة ترجمة).",
    "offline_msg": "وضع عدم الاتصال: عرض نسخة مخزنة محلياً (قطع 2026-11-11)؛ قد تكون البيانات قديمة.",
    "storage_notice": "التخزين المحلي: تُحفظ القائمة والتنبيهات والأوامر الافتراضية في هذا المتصفح فقط (localStorage).",
    "manage_storage": "إدارة البيانات",
    "undo_btn": "تراجع",
    "undone_msg": "تم التراجع عن الإجراء.",
    "not_found_title": "المسار أو الأصل غير موجود",
    "not_found_desc": "الرمز المطلوب غير موجود ضمن ٢٦ أصلاً. اختر أصلاً صالحاً أو عد إلى لوحة السوق.",
    "back_to_market": "العودة إلى لوحة السوق",
    "today": "اليوم",
    "candles_title": "شموع الأصل (آخر ١٢٠ جلسة اصطناعية)",
    "asset_label": "الأصل",
    "filter_group": "تصفية حسب المجموعة",
    "all_groups": "جميع المجموعات",
    "universe_title": "عالم ٢٦ أصلاً مالياً",
    "table_caption": "التغيرات والمخاطر (بيانات اصطناعية)",
    "col_ticker": "الرمز",
    "col_group": "المجموعة",
    "col_last": "آخر سعر (USD)",
    "col_vol": "التقلب السنوي",
    "col_beta": "بيتا",
    "col_actions": "إجراءات",
    "add_asset": "إضافة أصل إلى قائمة المتابعة",
    "btn_add": "متابعة الأصل",
    "signal": "حالة التنبيه",
    "remove": "إزالة",
    "configured_alerts": "تنبيهات السعر والتغير",
    "new_order": "أمر افتراضي جديد",
    "order_type": "نوع العملية",
    "btn_buy": "شراء (افتراضي)",
    "btn_sell": "بيع (افتراضي)",
    "qty": "الكمية",
    "place_order": "تنفيذ أمر افتراضي",
    "available_cash": "النقد الافتراضي المتاح",
    "portfolio": "صافي قيمة المحفظة",
    "open_positions": "المراكز المفتوحة (افتراضية)",
    "cost": "متوسط التكلفة",
    "reset_demo": "مسح البيانات المحلية وإعادة الضبط"
  },
  "ja-JP": {
    "brand": "アーネスト・インベスティング AI",
    "grp_market": "市場",
    "grp_watch": "監視",
    "grp_models": "モデルとシグナル",
    "grp_portfolio": "ポートフォリオ",
    "grp_trade": "取引",
    "grp_account": "アカウント",
    "nav_dash": "市場ダッシュボード",
    "dash_title": "市場ダッシュボード",
    "nav_activo": "銘柄詳細",
    "activo_title": "銘柄詳細",
    "nav_comparador": "銘柄比較",
    "comparador_title": "銘柄比較",
    "nav_watch": "ウォッチリスト",
    "watchlist_title": "ウォッチリスト",
    "nav_recomendaciones": "推奨シグナル",
    "recomendaciones_title": "推奨シグナル",
    "nav_clasificacion": "二値分類",
    "clasificacion_title": "二値分類",
    "nav_regresion": "30営業日回帰予測",
    "regresion_title": "30営業日回帰予測",
    "nav_opt": "ポートフォリオ最適化",
    "opt_title": "ポートフォリオ最適化",
    "nav_portafolios": "リスク別ポートフォリオ",
    "portafolios_title": "リスク別ポートフォリオ",
    "nav_backtesting": "履歴バックテスト",
    "nav_estres": "ストレステスト・相関",
    "estres_title": "ストレステスト・相関分析",
    "mode_label": "データソース",
    "mode_datalab": "🧪 DataLab（合成）",
    "mode_real": "📡 実データ・Yahoo",
    "disclaimer_real": "Yahoo Finance 実データ（基準日 {corte}）・教育目的（投資助言ではありません）。",
    "backtesting_title": "履歴バックテスト",
    "nav_trade": "模擬取引",
    "trading_title": "模擬取引",
    "nav_ordenes": "注文履歴",
    "ordenes_title": "注文履歴",
    "nav_leaderboard": "リーグ順位",
    "leaderboard_title": "リーグ順位",
    "nav_perfil": "投資家プロフィール",
    "perfil_title": "投資家プロフィール",
    "nav_config": "設定",
    "config_title": "設定",
    "nav_ayuda": "ヘルプセンター",
    "ayuda_title": "ヘルプセンター",
    "nav_acercade": "システム情報",
    "acercade_title": "システム情報",
    "home_crumb": "ホーム",
    "cmd_btn": "検索",
    "cmd_placeholder": "銘柄・画面・操作を検索…",
    "install_pwa": "アプリ導入",
    "theme_toggle": "テーマ",
    "lang_label": "言語",
    "tz_label": "タイムゾーン",
    "skip_to_content": "本文へスキップ",
    "disclaimer": "教育用合成データ（基準日 2026-11-11）。投資助言ではありません（下書き翻訳）。",
    "offline_msg": "オフライン表示中：キャッシュされた合成データ（基準日 2026-11-11）を表示しています。",
    "storage_notice": "ローカル保存：ウォッチリスト・アラート・模擬注文はこのブラウザ（localStorage）にのみ保存されます。",
    "manage_storage": "データ管理",
    "undo_btn": "元に戻す",
    "undone_msg": "操作を元に戻しました。",
    "not_found_title": "ページまたは銘柄が見つかりません",
    "back_to_market": "市場ダッシュボードへ戻る",
    "today": "本日"
  },
  "qu-PE": {
    "brand": "Ernesto Investing AI",
    "grp_market": "Qhatu",
    "grp_watch": "Qhawana",
    "grp_models": "Yupaykuna",
    "grp_portfolio": "Qullqi waqaychana",
    "grp_trade": "Rantinakuy",
    "grp_account": "Kikinmanta",
    "nav_dash": "Qhatu qhawana",
    "dash_title": "Qhatu qhawana",
    "nav_activo": "Kaqpa sut'inchaynin",
    "activo_title": "Kaqpa sut'inchaynin",
    "nav_comparador": "Kaqkunata tupachina",
    "comparador_title": "Kaqkunata tupachina",
    "nav_watch": "Qhawana sinru",
    "watchlist_title": "Qhawana sinru",
    "nav_recomendaciones": "Yuyaychasqa rikuchiy",
    "recomendaciones_title": "Yuyaychasqa rikuchiy",
    "nav_clasificacion": "Iskayman t'aqay",
    "clasificacion_title": "Iskayman t'aqay",
    "nav_regresion": "30 llamk'ay p'unchaw qatiy",
    "regresion_title": "30 llamk'ay p'unchaw qatiy",
    "nav_opt": "Allin tupachiq",
    "opt_title": "Allin tupachiq",
    "nav_portafolios": "Kimsa chiki qullqi",
    "portafolios_title": "Kimsa chiki qullqi",
    "nav_backtesting": "Ñawpaq tupachiy",
    "nav_estres": "Sasachakuy tupachina",
    "estres_title": "Sasachakuy tupachina",
    "mode_label": "Willakuy pukyu",
    "mode_datalab": "🧪 DataLab (yachanapaq)",
    "mode_real": "📡 Chiqap · Yahoo",
    "disclaimer_real": "Chiqap Yahoo Finance yupaykuna ({corte}); yachanapaqllapuni, manam qullqi churaypaqchu.",
    "backtesting_title": "Ñawpaq tupachiy",
    "nav_trade": "Yachapay rantinakuy",
    "trading_title": "Yachapay rantinakuy",
    "nav_ordenes": "Kamachikuna qillqa",
    "ordenes_title": "Kamachikuna qillqa",
    "nav_leaderboard": "Atipanakuy sinru",
    "leaderboard_title": "Atipanakuy sinru",
    "nav_perfil": "Runap kaynin",
    "perfil_title": "Runap kaynin",
    "nav_config": "Allichaykuna",
    "config_title": "Allichaykuna",
    "nav_ayuda": "Yanapay wasi",
    "ayuda_title": "Yanapay wasi",
    "nav_acercade": "Kay llika",
    "acercade_title": "Kay llika",
    "home_crumb": "Qallariy",
    "cmd_btn": "Maskhay",
    "install_pwa": "Churay",
    "theme_toggle": "rikch'ay",
    "skip_to_content": "Ukhuman phaway",
    "disclaimer": "Yachanapaq yupaykuna (2026-11-11). Manam chiqap qullqi churaypaqchu (borrador).",
    "offline_msg": "Mana internetniyuq: waqaychasqa yupaykuna (2026-11-11) rikuchikuchkan.",
    "storage_notice": "Kay navegadorllapim (localStorage) qhawana sinruyki waqaychakun.",
    "undo_btn": "Kutichiy",
    "back_to_market": "Qhatu qhawanaman kutiy",
    "today": "kunan"
  }
};

const NAV_GROUPS = [
  { id: "market", key: "grp_market", items: [
    ["index.html", "nav_dash", "dashboard"],
    ["activo.html", "nav_activo", "activo"],
    ["comparador.html", "nav_comparador", "comparador"]
  ]},
  { id: "watch", key: "grp_watch", items: [
    ["watchlist.html", "nav_watch", "watchlist"]
  ]},
  { id: "models", key: "grp_models", items: [
    ["recomendaciones.html", "nav_recomendaciones", "recomendaciones"],
    ["clasificacion.html", "nav_clasificacion", "clasificacion"],
    ["regresion.html", "nav_regresion", "regresion"]
  ]},
  { id: "portfolio", key: "grp_portfolio", items: [
    ["optimizador.html", "nav_opt", "optimizador"],
    ["portafolios.html", "nav_portafolios", "portafolios"],
    ["backtesting.html", "nav_backtesting", "backtesting"],
    ["estres.html", "nav_estres", "estres"]
  ]},
  { id: "trade", key: "grp_trade", items: [
    ["trading.html", "nav_trade", "trading"],
    ["ordenes.html", "nav_ordenes", "ordenes"],
    ["leaderboard.html", "nav_leaderboard", "leaderboard"]
  ]},
  { id: "account", key: "grp_account", items: [
    ["perfil.html", "nav_perfil", "perfil"],
    ["configuracion.html", "nav_config", "configuracion"],
    ["ayuda.html", "nav_ayuda", "ayuda"],
    ["acercade.html", "nav_acercade", "acercade"]
  ]}
];

const PAGES = NAV_GROUPS.flatMap(g => g.items.map(it => [...it, g.key]));

const TICKER_LIST = [
  "AAPL","MSFT","GOOGL","AMZN","NVDA","META","TSLA",
  "BVN","SCCO","FSM","VOLCANB.LM","MINSURI1.LM",
  "XLK","XLF","XLE","XLV","XLI","XLY","XLP","XLU","XLB","XLRE","XLC",
  "SPY","QQQ","EPU"
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function store(k, v) {
  try {
    if (v === undefined) {
      const s = localStorage.getItem(k);
      return s ? JSON.parse(s) : null;
    }
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    return null;
  }
}

function getLocale() {
  try {
    const ql = new URLSearchParams(window.location.search).get("lang");
    if (ql && LOCALES_INFO[ql]) { store("eia_locale", ql); return ql; }
  } catch (_) {}
  return store("eia_locale") || "es-PE";
}

let realMetaCache = null;
function getModo() {
  try {
    const qm = new URLSearchParams(window.location.search).get("modo");
    if (qm === "real" || qm === "profesor") { store("eia_modo", qm); return qm; }
  } catch (_) {}
  return store("eia_modo") === "real" ? "real" : "profesor";
}
function getTZ() { return store("eia_tz") || "America/Lima"; }
function isPseudo() { return !!store("eia_pseudo"); }

function pseudoloc(s) {
  if (!s || typeof s !== "string") return s;
  const m = { a: "á", e: "é", i: "í", o: "ó", u: "ú", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú", n: "ñ", c: "ç" };
  const out = s.split(/(\{[^}]+\})/).map(p => /^\{/.test(p) ? p : p.replace(/[aeiouAEIOUnc]/g, c => m[c] || c)).join("");
  return "[" + out + " " + "·".repeat(Math.ceil(s.length * 0.35)) + "]";
}

function t(key, vars = {}) {
  const loc = getLocale();
  const d = I18N_DICTS[loc] || I18N_DICTS["es-PE"] || {};
  let val = d[key] !== undefined ? d[key] : (I18N_DICTS["es-PE"] || {})[key];
  if (val === undefined) return key;
  if (typeof val === "object") {
    const cat = new Intl.PluralRules(loc).select(vars.n !== undefined ? vars.n : 1);
    val = val[cat] !== undefined ? val[cat] : (val.other || "");
  }
  let res = String(val).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : "{" + k + "}"));
  return isPseudo() ? pseudoloc(res) : res;
}

function applyI18n(root) {
  (root || document).querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const tr = t(key);
    if (tr && tr !== key) el.textContent = tr;
  });
}

function applyTheme(th) {
  if (th) document.documentElement.setAttribute("data-theme", th);
}

const fmt = {
  n: (x, d = 2) => new Intl.NumberFormat(getLocale(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(x),
  pct: (x, d = 2) => {
    const val = Math.abs(x) > 1 ? x / 100 : x;
    const arrow = x > 0 ? "▲ " : (x < 0 ? "▼ " : "■ ");
    return arrow + new Intl.NumberFormat(getLocale(), { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d, signDisplay: "exceptZero" }).format(val);
  },
  usd: x => new Intl.NumberFormat(getLocale(), { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(x),
  date: (str, opts = {}) => {
    try {
      const dt = new Date(str);
      return new Intl.DateTimeFormat(getLocale(), Object.assign({ dateStyle: "medium", timeStyle: "short", timeZone: getTZ() }, opts)).format(dt);
    } catch (e) { return str; }
  },
  cls: x => x > 0 ? "up" : (x < 0 ? "dn" : "mut"),
  sort: (arr, fn) => arr.slice().sort((a, b) => new Intl.Collator(getLocale()).compare(fn(a), fn(b)))
};

const cache = {};
async function ensureRealMeta() {
  if (realMetaCache) return realMetaCache;
  const r = await fetch("data_real/meta.json", { cache: "no-cache" });
  if (!r.ok) throw new Error("Aún no hay datos reales publicados (data_real/meta.json no disponible)");
  realMetaCache = await r.json();
  updateModeNotices();
  return realMetaCache;
}

function updateModeNotices() {
  const modo = getModo();
  const foot = $("main p.aviso-footer");
  if (foot) {
    if (modo === "real" && realMetaCache) {
      foot.textContent = t("disclaimer_real", { corte: realMetaCache.fecha_corte || "—" }) + (realMetaCache.stale ? " [Aviso: corte con más de 5 sesiones hábiles de antigüedad]" : "");
    } else {
      foot.textContent = t("disclaimer");
    }
  }
  const optReal = $("#modo-sel option[value='real']");
  if (optReal && realMetaCache?.fecha_corte) {
    optReal.textContent = `${t("mode_real")} (${realMetaCache.fecha_corte})`;
  }
}

async function loadJSON(name) {
  const modo = getModo();
  const key = modo + ":" + name;
  if (cache[key]) return cache[key];
  if (modo === "real") {
    const meta = await ensureRealMeta();
    const ver = encodeURIComponent(meta.generado_en || meta.fecha_corte || "w15");
    const r = await fetch(`data_real/${name}?v=${ver}`);
    if (!r.ok) throw new Error(`Publicación real parcial: falta data_real/${name} (${r.status})`);
    return cache[key] = await r.json();
  }
  const r = await fetch("data/" + name);
  if (!r.ok) throw new Error("No se pudo leer data/" + name + " (" + r.status + ")");
  return cache[key] = await r.json();
}

function setModo(m) {
  const next = m === "real" ? "real" : "profesor";
  store("eia_modo", next);
  syncUrl({ modo: next === "real" ? "real" : null }, "replace");
  buildShell();
  const errAl = $("main p.err[role='alert']");
  if (errAl) errAl.remove();
  if (window.onModoChange) Promise.resolve(window.onModoChange(next)).catch(showError);
  else if (window.init) Promise.resolve(window.init()).catch(showError);
}

/* ================= ENRUTADOR URL, MIGAS, FOCO Y TÍTULO ÚNICO ================= */
let currentCrumbExtra = "";
function getParams() { return new URLSearchParams(window.location.search); }

function updateTitleAndCrumbs(extraLabel) {
  if (extraLabel !== undefined) currentCrumbExtra = extraLabel || "";
  const pageId = document.body?.dataset?.page || "dashboard";
  const found = PAGES.find(p => p[2] === pageId);
  const pageTitle = found ? t(found[1]) : (pageId === "404" ? t("not_found_title") : t("brand"));
  const grpTitle = found ? t(found[3]) : "";
  document.title = (currentCrumbExtra ? `${currentCrumbExtra} · ${pageTitle}` : pageTitle) + " · " + t("brand");

  const migasOl = $("#migas-ol");
  if (migasOl) {
    let html = `<li><a href="index.html">${t("home_crumb")}</a></li>`;
    if (grpTitle && pageId !== "dashboard") html += `<li><span>${grpTitle}</span></li>`;
    if (currentCrumbExtra) {
      html += `<li><a href="${found ? found[0] : 'index.html'}">${pageTitle}</a></li>`;
      html += `<li><span aria-current="page">${currentCrumbExtra}</span></li>`;
    } else {
      html += `<li><span aria-current="page">${pageTitle}</span></li>`;
    }
    migasOl.innerHTML = html;
  }
}

function syncUrl(patch, mode = "replace", extraLabel) {
  try {
    const u = new URL(window.location.href);
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === undefined || v === "") u.searchParams.delete(k);
      else u.searchParams.set(k, String(v));
    });
    const rel = u.pathname.split("/").pop() + (u.search || "") + (u.hash || "");
    if (mode === "push") window.history.pushState(patch, "", rel);
    else window.history.replaceState(patch, "", rel);
    updateTitleAndCrumbs(extraLabel);
  } catch (_) {}
}

function focusHeading() {
  const h1 = $("main h1");
  if (h1) {
    if (!h1.hasAttribute("tabindex")) h1.setAttribute("tabindex", "-1");
    h1.focus({ preventScroll: true });
  }
}

function showInvalidRoute(badVal) {
  const m = $("main");
  if (!m) return;
  let box = $("#invalid-route-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "invalid-route-box";
    box.className = "aviso top";
    box.setAttribute("role", "alert");
    box.style.borderInlineStartColor = "var(--dn)";
    m.prepend(box);
  }
  document.title = `${t("not_found_title")} (${badVal}) · ${t("brand")}`;
  box.innerHTML = `<strong>${t("not_found_title")}: «${String(badVal).replace(/[<>&"]/g, "")}»</strong> — ${t("not_found_desc")} <a class="btn sm primary" style="margin-inline-start:.5rem" href="index.html">${t("back_to_market")}</a>`;
  focusHeading();
}

function clearInvalidRoute() {
  const box = $("#invalid-route-box");
  if (box) box.remove();
}

/* ================= PILA DE DESHACER (Ctrl+Z + Toast Visible) ================= */
const undoStack = [];
let toastTimer = null;

function notify(msg, undoFn) {
  if (undoFn) undoStack.push(undoFn);
  const bar = $("#eia-toast");
  if (!bar) return;
  $("#eia-toast-txt").textContent = msg;
  const uBtn = $("#eia-toast-undo");
  uBtn.hidden = !undoStack.length;
  bar.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { bar.hidden = true; }, 6000);
}

function triggerUndo() {
  const fn = undoStack.pop();
  if (!fn) return;
  fn();
  notify("✔ " + t("undone_msg"));
}

/* ================= ACCIONES RÁPIDAS COMPARTIDAS (SEGUIR / MENÚ CONTEXTUAL) ================= */
function toggleFollowTicker(ticker) {
  const prev = store("eia_watch") || ["NVDA", "SPY", "EPU", "SCCO", "XLK"];
  const exists = prev.includes(ticker);
  const next = exists ? prev.filter(x => x !== ticker) : [...prev, ticker];
  store("eia_watch", next);
  notify(
    exists ? `Quitado ${ticker} de Lista de seguimiento` : `✔ ${ticker} añadido a Lista de seguimiento`,
    () => { store("eia_watch", prev); if (window.onExternalDataChange) window.onExternalDataChange(); }
  );
  if (window.onExternalDataChange) window.onExternalDataChange();
}

/* ================= CONSTRUCCIÓN DEL SHELL SINCRÓNICO (SIN CLS) ================= */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const b = $("#pwa-btn");
  if (b) b.hidden = false;
});

function hydrateMainAndOverlays() {
  const page = document.body?.dataset?.page || "dashboard";
  const mainEl = $("main");
  if (mainEl) {
    mainEl.id = "contenido";
    let foot = $("p.aviso-footer", mainEl);
    if (!foot) {
      mainEl.insertAdjacentHTML("beforeend", `<p class="aviso aviso-footer" style="margin-top:2rem">${t("disclaimer")}</p>`);
    } else {
      foot.textContent = t("disclaimer");
    }
    if (["watchlist", "trading", "ordenes", "recomendaciones", "perfil", "configuracion"].includes(page)) {
      let sbox = $("#storage-note-box");
      const inner = `<span>🔒 ${t("storage_notice")}</span><a class="btn sm" href="configuracion.html">${t("manage_storage")}</a>`;
      if (!sbox) {
        const h1 = $("h1", mainEl);
        const noteHtml = `<div id="storage-note-box" class="storage-note">${inner}</div>`;
        if (h1) h1.insertAdjacentHTML("afterend", noteHtml);
        else mainEl.insertAdjacentHTML("afterbegin", noteHtml);
      } else {
        sbox.innerHTML = inner;
      }
    }
  }

  if (!$("#eia-toast")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="eia-toast" class="toast-bar" role="status" aria-live="polite" hidden>
        <span id="eia-toast-txt"></span>
        <button id="eia-toast-undo" type="button" class="sm primary">${t("undo_btn")} (Ctrl+Z)</button>
      </div>
      <dialog id="cmd-dlg" class="cmd-dlg" aria-label="Buscador rápido de activos y comandos">
        <div class="cmd-head">
          <input id="cmd-in" type="search" autocomplete="off" placeholder="${t("cmd_placeholder")}" aria-label="${t("cmd_placeholder")}">
          <button id="cmd-close" type="button" class="sm">Esc</button>
        </div>
        <ul id="cmd-list" class="cmd-list" role="listbox"></ul>
      </dialog>
      <ul id="ctx-menu" class="ctx-menu" role="menu" hidden></ul>
    `);
    $("#eia-toast-undo").addEventListener("click", triggerUndo);
    $("#cmd-close").addEventListener("click", () => $("#cmd-dlg").close());
    $("#cmd-in").addEventListener("input", renderCmdList);
    $("#cmd-in").addEventListener("keydown", onCmdKey);
  } else {
    const uBtn = $("#eia-toast-undo");
    if (uBtn) uBtn.textContent = `${t("undo_btn")} (Ctrl+Z)`;
    const cIn = $("#cmd-in");
    if (cIn) { cIn.placeholder = t("cmd_placeholder"); cIn.setAttribute("aria-label", t("cmd_placeholder")); }
  }

  applyI18n();
  updateModeNotices();
  updateTitleAndCrumbs();
}

function buildShell() {
  applyTheme(store("eia_theme"));
  const loc = getLocale();
  const tz = getTZ();
  const info = LOCALES_INFO[loc] || LOCALES_INFO["es-PE"];
  document.documentElement.lang = info.lang;
  document.documentElement.dir = info.dir;

  const page = document.body?.dataset?.page || "dashboard";

  const navHtml = NAV_GROUPS.map(g => {
    const isGrpActive = g.items.some(it => it[2] === page);
    const links = g.items.map(it => {
      const isCur = it[2] === page;
      return `<li><a href="${it[0]}" ${isCur ? 'aria-current="page"' : ''}>${t(it[1])}</a></li>`;
    }).join("");
    return `<details class="nav-grp ${isGrpActive ? 'active' : ''}"><summary>${t(g.key)}</summary><ul class="nav-menu">${links}</ul></details>`;
  }).join("");

  const langOpts = Object.keys(LOCALES_INFO).map(l => `<option value="${l}" ${loc === l ? "selected" : ""}>${LOCALES_INFO[l].name}</option>`).join("");
  const tzOpts = TIMEZONES.map(z => `<option value="${z.id}" ${tz === z.id ? "selected" : ""}>${z.label}</option>`).join("");

  let hdr = $("header.top");
  if (!hdr) {
    hdr = document.createElement("header");
    hdr.className = "top";
    document.body.prepend(hdr);
  }
  if (!$(".skip")) {
    document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#contenido">${t("skip_to_content")}</a>`);
  } else {
    $(".skip").textContent = t("skip_to_content");
  }

  hdr.innerHTML = `
    <div id="offline-banner" class="offline-bar" role="status" ${navigator.onLine ? "hidden" : ""}>${t("offline_msg")}</div>
    <div class="bar">
      <a class="brand" href="index.html">Ernesto <span>Investing AI</span></a>
      <nav class="main-nav" aria-label="Principal">${navHtml}</nav>
      <span class="sp"></span>
      <div class="bar-tools">
        <button id="cmd-open" type="button" class="sm" aria-label="Abrir buscador de activos y comandos (Ctrl+K)">🔍 <span>${t("cmd_btn")}</span> <kbd>Ctrl+K</kbd></button>
        <button id="pwa-btn" type="button" class="sm" ${deferredInstallPrompt ? "" : "hidden"} title="Instalar aplicación PWA">⬇ ${t("install_pwa")}</button>
        <select id="modo-sel" class="modo-sel" aria-label="${t('mode_label')}" style="width:auto;padding:.28rem .45rem;font-size:.83rem;min-height:1.95rem"><option value="profesor" ${getModo() === "profesor" ? "selected" : ""}>${t("mode_datalab")}</option><option value="real" ${getModo() === "real" ? "selected" : ""}>${t("mode_real")}${realMetaCache?.fecha_corte ? " (" + realMetaCache.fecha_corte + ")" : ""}</option></select>
        <select id="lang-sel" aria-label="${t("lang_label")}" style="width:auto;padding:.28rem .45rem;font-size:.83rem;min-height:1.95rem">${langOpts}</select>
        <select id="tz-sel" aria-label="${t("tz_label")}" style="width:auto;padding:.28rem .45rem;font-size:.83rem;min-height:1.95rem">${tzOpts}</select>
        <label style="display:inline-flex;align-items:center;gap:.25rem;font-size:.8rem;margin:0;cursor:pointer;min-height:1.95rem">
          <input type="checkbox" id="pseudo-chk" ${isPseudo() ? "checked" : ""} style="width:1rem;height:1rem;min-height:0">
          <span>Pseudo</span>
        </label>
        <button id="tema" type="button" class="sm" aria-pressed="${document.documentElement.getAttribute('data-theme') === 'dark'}">${t("theme_toggle")}</button>
      </div>
    </div>
  `;

  // Cerrar otros menús desplegables al abrir uno
  $$("details.nav-grp", hdr).forEach(det => {
    det.addEventListener("toggle", () => {
      if (det.open) $$("details.nav-grp", hdr).forEach(o => { if (o !== det) o.open = false; });
    });
  });

  // Migas inmediatamente antes de main
  let migasWrap = $("#migas-wrap");
  const mainEl = $("main");
  if (!migasWrap && mainEl) {
    migasWrap = document.createElement("nav");
    migasWrap.id = "migas-wrap";
    migasWrap.className = "migas-wrap";
    migasWrap.setAttribute("aria-label", "Ruta de navegación");
    migasWrap.innerHTML = `<ol class="migas" id="migas-ol"></ol>`;
    mainEl.parentNode.insertBefore(migasWrap, mainEl);
  }

  $("#cmd-open")?.addEventListener("click", openCmdPalette);
  $("#pwa-btn")?.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice.catch(() => {});
      deferredInstallPrompt = null;
    }
  });
  $("#tema")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    applyTheme(next);
    store("eia_theme", next);
    $("#tema").setAttribute("aria-pressed", next === "dark");
    if (window.onTheme) window.onTheme(next);
  });
  $("#modo-sel")?.addEventListener("change", e => setModo(e.target.value));
  $("#lang-sel")?.addEventListener("change", e => setLocale(e.target.value));
  $("#tz-sel")?.addEventListener("change", e => setTZ(e.target.value));
  $("#pseudo-chk")?.addEventListener("change", e => setPseudo(e.target.checked));

  hydrateMainAndOverlays();
}

function setLocale(loc) {
  if (!LOCALES_INFO[loc]) loc = "es-PE";
  store("eia_locale", loc);
  buildShell();
  if (window.onLocaleChange) window.onLocaleChange(loc);
}

function setTZ(tz) {
  store("eia_tz", tz);
  buildShell();
  if (window.onTZChange) window.onTZChange(tz);
}

function setPseudo(ps) {
  store("eia_pseudo", !!ps);
  buildShell();
  if (window.onLocaleChange) window.onLocaleChange(getLocale());
}

/* ================= PALETA DE COMANDOS (Ctrl+K o «/») ================= */
let cmdItems = [], cmdIdx = 0;
function buildCmdItems(q) {
  const s = (q || "").trim().toLowerCase();
  const res = [];
  TICKER_LIST.forEach(tk => {
    if (!s || tk.toLowerCase().includes(s)) {
      res.push({ label: `${tk} — Abrir Detalle de activo`, sub: "Activo · URL directa", run: () => location.href = `activo.html?t=${encodeURIComponent(tk)}` });
      if (s && tk.toLowerCase() === s) {
        res.push({ label: `${tk} — Ver Regresión a 30 sesiones`, sub: "Modelos", run: () => location.href = `regresion.html?t=${encodeURIComponent(tk)}` });
        res.push({ label: `${tk} — Seguir / Quitar en Lista de seguimiento`, sub: "Acción rápida", run: () => toggleFollowTicker(tk) });
      }
    }
  });
  PAGES.forEach(p => {
    const lbl = t(p[1]);
    if (!s || lbl.toLowerCase().includes(s) || p[0].toLowerCase().includes(s)) {
      res.push({ label: `Ir a ${lbl}`, sub: t(p[3]), run: () => location.href = p[0] });
    }
  });
  res.push({ label: "Alternar tema claro / oscuro", sub: "Preferencia", run: () => $("#tema")?.click() });
  if (undoStack.length) res.push({ label: "Deshacer última acción (Ctrl+Z)", sub: "Historial local", run: triggerUndo });
  return res.slice(0, 18);
}

function renderCmdList() {
  cmdItems = buildCmdItems($("#cmd-in")?.value || "");
  cmdIdx = 0;
  const ul = $("#cmd-list");
  if (!ul) return;
  ul.innerHTML = cmdItems.map((it, i) => `<li role="option" data-i="${i}" aria-selected="${i === cmdIdx}"><span>${it.label}</span><span class="mut" style="font-size:.78rem">${it.sub}</span></li>`).join("") || `<li class="mut">Sin coincidencias</li>`;
  $$("li[data-i]", ul).forEach(li => li.addEventListener("click", () => {
    const it = cmdItems[Number(li.dataset.i)];
    $("#cmd-dlg").close();
    if (it) it.run();
  }));
}

function onCmdKey(e) {
  if (!cmdItems.length) return;
  if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = (cmdIdx + 1) % cmdItems.length; updateCmdSel(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = (cmdIdx - 1 + cmdItems.length) % cmdItems.length; updateCmdSel(); }
  else if (e.key === "Enter") { e.preventDefault(); const it = cmdItems[cmdIdx]; $("#cmd-dlg").close(); if (it) it.run(); }
}

function updateCmdSel() {
  $$("#cmd-list li[data-i]").forEach((li, i) => {
    li.setAttribute("aria-selected", i === cmdIdx ? "true" : "false");
    if (i === cmdIdx) li.scrollIntoView({ block: "nearest" });
  });
}

function openCmdPalette() {
  const d = $("#cmd-dlg");
  if (!d) return;
  if (!d.open) d.showModal();
  $("#cmd-in").value = "";
  renderCmdList();
  $("#cmd-in").focus();
}

/* ================= MENÚ CONTEXTUAL SOBRE CUALQUIER FILA DE ACTIVO [data-ticker] ================= */
function closeCtxAndDetails(target) {
  const cm = $("#ctx-menu");
  if (cm && !cm.hidden && (!target || !cm.contains(target))) cm.hidden = true;
  $$("details.nav-grp[open]").forEach(d => { if (!target || !d.contains(target)) d.open = false; });
}

document.addEventListener("click", e => closeCtxAndDetails(e.target));

document.addEventListener("contextmenu", e => {
  const row = e.target.closest("[data-ticker]");
  if (!row) return;
  e.preventDefault();
  const tk = row.dataset.ticker;
  openAssetContextMenu(tk, e.clientX, e.clientY);
});

function openAssetContextMenu(tk, x, y) {
  const cm = $("#ctx-menu");
  if (!cm) return;
  const w = store("eia_watch") || ["NVDA", "SPY", "EPU", "SCCO", "XLK"];
  const sig = w.includes(tk);
  cm.innerHTML = `
    <li role="none"><button role="menuitem" data-act="det">🔎 Detalle de ${tk} <kbd>Enter</kbd></button></li>
    <li role="none"><button role="menuitem" data-act="seg">${sig ? "★ Quitar de Lista" : "☆ Seguir en Lista"} <kbd>S</kbd></button></li>
    <li role="none"><button role="menuitem" data-act="reg">📈 Regresión a 30 sesiones (${tk})</button></li>
    <li role="none"><button role="menuitem" data-act="cmp">⚖ Comparar ${tk} con SPY</button></li>
    <li role="none"><button role="menuitem" data-act="trd">💼 Simular orden en ${tk}</button></li>
  `;
  cm.style.insetInlineStart = Math.min(x, window.innerWidth - 235) + "px";
  cm.style.top = Math.min(y, window.innerHeight - 210) + "px";
  cm.hidden = false;
  $$("button[data-act]", cm).forEach(b => b.onclick = () => {
    cm.hidden = true;
    const a = b.dataset.act;
    if (a === "det") location.href = `activo.html?t=${encodeURIComponent(tk)}`;
    if (a === "seg") toggleFollowTicker(tk);
    if (a === "reg") location.href = `regresion.html?t=${encodeURIComponent(tk)}`;
    if (a === "cmp") location.href = `comparador.html?activos=${encodeURIComponent(tk)},SPY`;
    if (a === "trd") location.href = `trading.html?t=${encodeURIComponent(tk)}`;
  });
  $("button", cm)?.focus();
}

/* ================= ATAJOS GLOBALES SIN SECUESTRAR NAVEGADOR ================= */
document.addEventListener("keydown", e => {
  const tag = (e.target?.tagName || "").toLowerCase();
  const typing = tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable;

  if (e.key === "Escape") { closeCtxAndDetails(null); return; }

  // Ctrl+K o "/" para abrir buscador global
  if (((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") || (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
    e.preventDefault();
    openCmdPalette();
    return;
  }

  // Ctrl+Z fuera de inputs: deshacer última operación del dominio
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "z" && !typing) {
    if (undoStack.length) { e.preventDefault(); triggerUndo(); }
    return;
  }

  // Shift+F10 sobre fila con [data-ticker]: menú contextual accesible por teclado
  if (e.shiftKey && e.key === "F10") {
    const row = e.target.closest?.("[data-ticker]");
    if (row) {
      e.preventDefault();
      const r = row.getBoundingClientRect();
      openAssetContextMenu(row.dataset.ticker, r.left + 24, r.bottom);
    }
    return;
  }

  // Tecla S sobre fila enfocada con [data-ticker]: seguir/quitar activo
  if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "s") {
    const row = e.target.closest?.("[data-ticker]") || (window.__activeTicker ? { dataset: { ticker: window.__activeTicker } } : null);
    if (row?.dataset?.ticker) {
      e.preventDefault();
      toggleFollowTicker(row.dataset.ticker);
    }
  }
});

/* ================= CONECTIVIDAD OFFLINE Y REGISTRO SERVICE WORKER ================= */
window.addEventListener("online", () => { const b = $("#offline-banner"); if (b) b.hidden = true; });
window.addEventListener("offline", () => { const b = $("#offline-banner"); if (b) { b.textContent = t("offline_msg"); b.hidden = false; } });

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

function showError(e) {
  const m = $("main");
  if (m) {
    const btnBack = getModo() === "real" ? ` <button type="button" class="sm primary" id="btn-back-datalab">Volver a DataLab</button>` : "";
    m.insertAdjacentHTML("afterbegin", `<p class="err" role="alert">${e.message}. ${getModo() === "real" ? "Puede volver al escenario fijo DataLab sin perder su sesión." : "Abra el sitio desde un servidor HTTP local o GitHub Pages."}${btnBack}</p>`);
    $("#btn-back-datalab")?.addEventListener("click", () => setModo("profesor"));
  }
}

const EIA = {
  TICKER_LIST,
  datos: loadJSON,
  getModo,
  setModo,
  getRealMeta: () => realMetaCache,
  getParams,
  pushParam: (patch, extra) => syncUrl(patch, "push", extra),
  replaceParam: (patch, extra) => syncUrl(patch, "replace", extra),
  updateTitleAndCrumbs,
  focusHeading,
  showInvalidRoute,
  clearInvalidRoute,
  notify,
  triggerUndo,
  toggleFollowTicker,
  openCmdPalette
};

if (typeof window !== "undefined") {
  window.EIA = EIA;
  window.fmt = fmt;
  window.t = t;
  window.store = store;
  window.applyI18n = applyI18n;
  window.setLocale = setLocale;
  window.setTZ = setTZ;
  window.setPseudo = setPseudo;
  window.getLocale = getLocale;
  window.getTZ = getTZ;
  window.isPseudo = isPseudo;
  window.LOCALES_INFO = LOCALES_INFO;
  window.loadJSON = loadJSON;
  window.$ = $;
  window.$$ = $$;
  window.buildShell = buildShell;
}

// Hidratar inmediatamente si <body> ya está en el DOM para minimizar cualquier salto visual (CLS -> 0)
if (typeof document !== "undefined") {
  if (document.body) {
    buildShell();
  }
  document.addEventListener("DOMContentLoaded", () => {
    if (!$("header.top .bar")) buildShell();
    else hydrateMainAndOverlays();
    if (window.init) Promise.resolve(window.init()).catch(showError);
  });
}
