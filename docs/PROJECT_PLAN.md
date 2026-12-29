# Pla Mestre: Web de Disseny Gràfic i d'Interiors (v2 — Auditat)

Aquest document consolida el pla inicial amb totes les millores de l'auditoria tècnica, de UX i d'arquitectura per a una web **multilingüe (6 idiomes)**, intuïtiva i capaç d'interpretar estils segons l'**origen geogràfic** i el **canal de captació**.

---

## 1. Arquitectura i Experiència d'Usuari (UX/UI)
* **Entrada dual i projectes 360°:**
  * Pàgina d'inici neta amb dos camins principals (*Disseny Gràfic* i *Disseny d'Interiors*) i una tercera via per a projectes integrals (*Branding + Espai*).
* **Portafolis amb prova tècnica (Casos d'Estudi):**
  * Filtres ràpids per *Disciplina*, *Estil* i *Sector*.
  * Fitxes de projecte amb detall real: *Abans / Després*, plànols o sistema tipogràfic, llista de materials/entregables i termini d'execució.
* **Sol·licitud guiada en 3 passos:**
  * Flux conversacional curt (Disciplina → Selecció visual d'estils + referències → Abast/Pressupost) en lloc de formularis llargs.

---

## 2. Arquitectura Multilingüe i Tipografia Global (6 Idiomes)
Idiomes confirmats: **Anglès (`en`), Castellà (`es`), Francès (`fr`), Alemany (`de`), Rus (`ru`) i Xinès (`zh`)**.

* **Rutes i SEO internacional:**
  * URLs localitzades (`/en`, `/es`, `/fr`, `/de`, `/ru`, `/zh`) amb etiquetes `hreflang` completes + `x-default` i *sitemaps* per idioma.
* **Taxonomia 100% traduïda:**
  * Diccionaris tipats (`next-intl`) que inclouen no només els textos de la web, sinó també els **noms d'estils, materials, unitats (`m²` vs `sq ft`), divises (`EUR`, `USD`, `RUB`, `CNY`), missatges d'error i correus de confirmació**.
* **Adaptació tipogràfica per alfabet:**
  * Regles CSS específiques per a `lang="zh"` (alçada de línia més generosa, cos mínim llegible) i botons/targetes flexibles per a `lang="de"` i `lang="ru"` (on els textos són un 25–35% més llargs).

---

## 3. Motor d'Intel·ligència d'Estils (Geo + Canal + IA Multimodal)

### A. Origen Geogràfic (Suggeriment reversible + RGPD)
* **Detecció suau a l'Edge (GeoIP):** Prioritza projectes i suggereix estils/unitats/moneda coherents amb la regió del visitant sense bloquejar-lo.
* **Selector discret de regió/moneda:** Permet corregir la ubicació en 1 clic (evita errors per VPNs o viatgers).
* **Compliment RGPD / CCPA:** Gestió de consentiment abans d'activar perfilat o analítica avançada.

### B. Origen de Canal (Atribució fiable amb UTMs)
* **Convenció d'enllaços UTM intel·ligents:** Tots els enllaços de biografies, campanyes i publicacions a Instagram, Pinterest, LinkedIn i Google Ads portaran paràmetres explícits (ex. `?utm_source=pinterest&utm_style=warm_med`). Així no es perd l'atribució encara que les apps mòbils eliminin la capçalera `Referer`.

### C. Qualificador Visual i Classificació Multimodal amb IA
* **Pujada de referències:** El client pot marcar fins a 3 targetes d'estil i/o pujar **1–3 imatges d'inspiració** (o enllaç de moodboard).
* **Anàlisi amb model de visió + text:** Extreu paleta cromàtica, materials predominants, to tipogràfic i retorna un **JSON estructurat** al CRM.
* **Càlcul real de confiança:** Si l'usuari arriba de trànsit directe i dona pocs senyals, el CRM rep *Confiança: Baixa/Mitjana* (evitant falses certeses).
* **Protecció anti-spam:** Cloudflare Turnstile i validació mínima abans d'executar la crida a la IA.

---

## 4. Stack Tecnològic i Infraestructura Global
* **Frontend:** **Next.js (App Router)** + **Tailwind CSS** + `next-intl`.
* **CMS:** **Sanity** o **Strapi** amb camps multilingües i etiquetatge d'estils/regions.
* **Imatges i Rendiment a la Xina (`zh`):** CDN global amb bona connectivitat a Europa, EUA, Rússia i Àsia (ex. **Cloudflare Images / R2** o **Cloudinary**), formats AVIF/WebP i sense dependència de recursos bloquejats a la Xina.
* **Automatització i CRM:** API Route / Edge Function → Classificador IA → **Notion / Airtable / HubSpot** + **correu automàtic immediat en l'idioma del client** amb 2 casos d'estudi afins.

---

## 5. Full de Ruta d'Execució
1. **Fase 1 – Taxonomia i Diccionaris:** Tancar la llista d'estils, etiquetes de materials, rangs de pressupost per divisa i convenció d'UTMs.
2. **Fase 2 – Disseny UI i Tipografia Multilingüe:** Validar prototips amb textos reals en alemany, rus i xinès.
3. **Fase 3 – Base Next.js + i18n + CMS:** Configuració de rutes `/en`..`/zh`, `hreflang` i estructura de casos d'estudi.
4. **Fase 4 – Motor d'Origen, Pujada d'Imatges i IA:** Connexió de GeoIP, UTMs, Turnstile, model multimodal i webhook cap al CRM + auto-resposta.
5. **Fase 5 – Proves globals i Llançament:** Auditoria de velocitat (incloent-hi càrrega per a `zh`), SEO i llançament.
