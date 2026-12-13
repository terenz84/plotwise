import { useEffect, useRef, useState } from "react";
import { crops } from "./data/crops";
import type { PlantingPlan } from "./lib/plan";

const examplePlan: PlantingPlan = {
  widthCm: 180,
  lengthCm: 150,
  areaM2: 2.7,
  rows: [
    {
      cropId: "pomodoro",
      cropName: "Pomodoro",
      emoji: "🍅",
      color: "#e87853",
      spacingCm: 45,
      rowSpacingCm: 70,
      plants: 4,
      yCm: 35,
    },
    {
      cropId: "lattuga",
      cropName: "Lattuga",
      emoji: "🥬",
      color: "#a7bd79",
      spacingCm: 25,
      rowSpacingCm: 30,
      plants: 7,
      yCm: 85,
    },
    {
      cropId: "basilico",
      cropName: "Basilico",
      emoji: "🌿",
      color: "#8aa789",
      spacingCm: 25,
      rowSpacingCm: 30,
      plants: 7,
      yCm: 115,
    },
  ],
  totalPlants: 18,
};

type ApiError = { error: string };

function App() {
  const [selectedCrops, setSelectedCrops] = useState<string[]>([
    "pomodoro",
    "lattuga",
    "basilico",
  ]);
  const [width, setWidth] = useState("1.8");
  const [length, setLength] = useState("1.5");
  const [photo, setPhoto] = useState<string>();
  const [plan, setPlan] = useState<PlantingPlan>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
  }, [photo]);

  function choosePhoto(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Scegli un file immagine.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("L'immagine deve pesare meno di 8 MB.");
      return;
    }
    setError("");
    setPhoto((current) => {
      if (current) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
  }

  function toggleCrop(id: string) {
    setSelectedCrops((current) =>
      current.includes(id)
        ? current.filter((cropId) => cropId !== id)
        : current.length < 8
          ? [...current, id]
          : current,
    );
  }

  async function generatePlan(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    setPlan(undefined);
    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          widthCm: Number(width.replace(",", ".")) * 100,
          lengthCm: Number(length.replace(",", ".")) * 100,
          cropIds: selectedCrops,
        }),
      });
      const result = (await response.json()) as PlantingPlan | ApiError;
      if (!response.ok) {
        throw new Error("error" in result ? result.error : "Errore imprevisto.");
      }
      setPlan(result as PlantingPlan);
      window.setTimeout(
        () => document.getElementById("il-tuo-piano")?.scrollIntoView({ behavior: "smooth" }),
        80,
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Non è stato possibile creare il piano. Riprova.",
      );
    } finally {
      setLoading(false);
    }
  }

  const visiblePlan = plan ?? examplePlan;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Plotwise, home">
          <span className="brand-mark">p.</span>
          <span>plotwise</span>
        </a>
        <a className="topbar-link" href="#come-funziona">Come funziona <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> IL TUO PICCOLO SPAZIO VERDE</div>
          <h1>Un orto felice<br />comincia da <em>qui.</em></h1>
          <p>Raccontaci il tuo spazio e cosa ti piacerebbe coltivare. Al piano ci pensiamo noi.</p>
          <a className="hero-cta" href="#inizia">Crea il tuo piano <span aria-hidden="true">↓</span></a>
          <div className="hero-note"><span>✳</span> Anche un balcone può diventare un orto.</div>
        </div>
        <div className="hero-art" aria-label="Illustrazione di un piccolo orto">
          <div className="sun" />
          <div className="art-label">COLTIVATO CON CURA <span>✳</span></div>
          <div className="plant plant-one"><i /><i /><i /><b /></div>
          <div className="plant plant-two"><i /><i /><i /><b /></div>
          <div className="plant plant-three"><i /><i /><i /><b /></div>
          <div className="garden-bed"><span /><span /><span /><span /><span /></div>
          <div className="art-stem" />
          <div className="art-caption">CRESCE BENE, INSIEME.</div>
        </div>
      </section>

      <section className="builder-section" id="inizia">
        <div className="section-heading">
          <div>
            <div className="eyebrow">IL TUO PROGETTO, PASSO DOPO PASSO</div>
            <h2>Facciamo spazio<br />alle cose buone.</h2>
          </div>
          <p>Non serve essere esperti. Bastano un metro, una foto e la voglia di cominciare.</p>
        </div>

        <form className="builder-grid" onSubmit={generatePlan}>
          <div className="builder-form">
            <section className="form-step">
              <div className="step-heading">
                <span className="step-number">01</span>
                <div><h3>Il tuo spazio</h3><p>Dove immagini di coltivare?</p></div>
              </div>
              <div
                className={`upload-box${photo ? " has-photo" : ""}`}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  choosePhoto(event.dataTransfer.files[0]);
                }}
              >
                {photo ? (
                  <>
                    <img className="photo-preview" src={photo} alt="Anteprima dello spazio da coltivare" />
                    <button className="change-photo" type="button" onClick={() => fileInput.current?.click()}>
                      Cambia foto
                    </button>
                  </>
                ) : (
                  <button className="upload-action" type="button" onClick={() => fileInput.current?.click()}>
                    <span className="upload-icon">↥</span>
                    <strong>Scatta o carica una foto</strong>
                    <span>JPG o PNG, massimo 8 MB</span>
                  </button>
                )}
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(event) => choosePhoto(event.target.files?.[0])}
                  hidden
                />
              </div>
              <p className="privacy-note"><span>⌑</span> La foto resta sul tuo dispositivo.</p>
              <div className="dimension-fields">
                <label>
                  Larghezza <span>metri</span>
                  <input type="number" min="0.3" max="20" step="0.1" value={width} onChange={(event) => setWidth(event.target.value)} required />
                </label>
                <label>
                  Lunghezza <span>metri</span>
                  <input type="number" min="0.3" max="20" step="0.1" value={length} onChange={(event) => setLength(event.target.value)} required />
                </label>
              </div>
              <p className="field-hint">Misura il rettangolo che vuoi dedicare all'orto.</p>
            </section>

            <section className="form-step crop-step">
              <div className="step-heading">
                <span className="step-number">02</span>
                <div><h3>Cosa ti piacerebbe coltivare?</h3><p>Scegli fino a 8 colture, anche diverse tra loro.</p></div>
              </div>
              <div className="crop-picker">
                {crops.map((crop) => {
                  const checked = selectedCrops.includes(crop.id);
                  return (
                    <button
                      className={`crop-option${checked ? " selected" : ""}`}
                      type="button"
                      key={crop.id}
                      aria-pressed={checked}
                      onClick={() => toggleCrop(crop.id)}
                    >
                      <span className="crop-emoji">{crop.emoji}</span>
                      <span className="crop-name">{crop.name}</span>
                      <span className="checkmark">{checked ? "✓" : "+"}</span>
                    </button>
                  );
                })}
              </div>
            </section>
            {error && <p className="error-message" role="alert">{error}</p>}
            <button className="submit-button" type="submit" disabled={loading}>
              {loading ? "Stiamo preparando il tuo piano…" : "Disegna il mio orto"} <span aria-hidden="true">→</span>
            </button>
            <p className="submit-note">Gratuito, senza registrazione.</p>
          </div>

          <aside className="plan-preview" id="il-tuo-piano">
            <div className="preview-top">
              <div className="preview-tag"><span /> {plan ? "IL TUO PIANO" : "UN PICCOLO ASSAGGIO"}</div>
              <span className="season-tag">PRIMAVERA · ESTATE</span>
            </div>
            <div className="preview-title">
              <div><h3>{plan ? "Il tuo orto" : "Un orto che cresce"}</h3><p>{(visiblePlan.areaM2).toFixed(1)} m² · {visiblePlan.rows.length} {visiblePlan.rows.length === 1 ? "fila" : "file"}</p></div>
              <span className="plan-sparkle">✳</span>
            </div>
            <div className="garden-map" role="img" aria-label={`Schema dell'orto: ${visiblePlan.rows.map((row) => row.cropName).join(", ")}`}>
              <div className="map-top-label"><span>☀</span> LATO SOLEGGIATO</div>
              <div className="map-ruler"><span>0</span><i /><span>{(visiblePlan.widthCm / 100).toFixed(1)} m</span></div>
              <div className="map-bed">
                {visiblePlan.rows.map((row, index) => (
                  <div
                    className="map-row"
                    key={`${row.cropId}-${index}`}
                    style={{ minHeight: `${Math.max(46, Math.min(80, row.rowSpacingCm * 0.62))}px` }}
                  >
                    <div className="map-plants">
                      {Array.from({ length: Math.min(row.plants, 24) }, (_, plantIndex) => (
                        <span
                          className="map-plant"
                          key={plantIndex}
                          style={{ backgroundColor: row.color, animationDelay: `${plantIndex * 35}ms` }}
                          title={`${row.cropName} · ${plantIndex + 1}`}
                        >{row.emoji}</span>
                      ))}
                    </div>
                  </div>
                ))}
                {!plan && <div className="map-watermark">IL TUO SPAZIO<br />PRENDE FORMA</div>}
              </div>
              <div className="map-bottom-label">IL TUO ORTO · {visiblePlan.lengthCm / 100} M</div>
            </div>
            <div className="plan-legend">
              {visiblePlan.rows.map((row, index) => (
                <div className="legend-row" key={`${row.cropId}-${index}`}>
                  <span className="legend-icon" style={{ backgroundColor: `${row.color}20` }}>{row.emoji}</span>
                  <span className="legend-name">{row.cropName}</span>
                  <span className="legend-count">{row.plants} piante</span>
                  <span className="legend-spacing">{row.spacingCm} cm</span>
                </div>
              ))}
            </div>
            <div className="plan-summary">
              <span><strong>{visiblePlan.totalPlants}</strong> piantine</span>
              <span className="summary-divider" />
              <span><strong>{visiblePlan.rows.length}</strong> file ordinate</span>
              <span className="summary-flower">✿</span>
            </div>
            <p className="preview-disclaimer">Uno schema iniziale: esposizione, stagione e varietà possono cambiare le distanze ideali.</p>
          </aside>
        </form>
      </section>

      <section className="how-section" id="come-funziona">
        <div className="eyebrow">PICCOLI PASSI, GRANDI SODDISFAZIONI</div>
        <h2>Dalla foto al primo raccolto.</h2>
        <div className="how-grid">
          <article><span>01</span><div className="how-icon">⌗</div><h3>Misura il tuo angolo</h3><p>Un balcone, un'aiuola o un pezzetto di giardino. Ogni spazio è quello giusto.</p></article>
          <article><span>02</span><div className="how-icon">♡</div><h3>Scegli cosa ti piace</h3><p>Pomodori per l'insalata? Fragole per merenda? Parti dai tuoi sapori preferiti.</p></article>
          <article><span>03</span><div className="how-icon">✿</div><h3>Coltiva con un piano</h3><p>Ricevi uno schema semplice, con le file e le distanze per iniziare con fiducia.</p></article>
        </div>
      </section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">p.</span><span>plotwise</span></a><span>Fatto per coltivare cose buone. <b>✿</b></span><span>© Plotwise 2026</span></footer>
    </main>
  );
}

export default App;
