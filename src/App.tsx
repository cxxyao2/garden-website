import { FormEvent, useEffect, useState } from "react";

type Feature = {
  id: number;
  title: string;
  description: string;
  displayOrder: number;
};

type FeatureResponse = {
  features: Feature[];
};

type Plant = {
  id: number;
  featureId: number;
  name: string;
  priceCents: number;
  stock: number;
  imageUrl: string;
  displayOrder: number;
};

type PlantResponse = {
  plants: Plant[];
};

const fallbackFeatures: Feature[] = [
  {
    id: 1,
    title: "To-Go Plants for Every Season",
    description:
      "Pick up easy-care herbs, flowers, and leafy favorites matched to the weather, sunlight, and your comfort level.",
    displayOrder: 1
  },
  {
    id: 2,
    title: "Plants on Sale",
    description:
      "Find healthy starter plants, planters, soil mixes, and seasonal bundles at approachable prices.",
    displayOrder: 2
  },
  {
    id: 3,
    title: "Other Gardening Help",
    description:
      "Get friendly advice for watering, repotting, plant placement, and fixing common beginner problems.",
    displayOrder: 3
  }
];

const fallbackPlantsByFeature: Record<string, Plant[]> = {
  "To-Go Plants for Every Season": [
    {
      id: 1,
      featureId: 1,
      name: "Sunny Basil Starter",
      priceCents: 899,
      stock: 24,
      imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
      displayOrder: 1
    },
    {
      id: 2,
      featureId: 1,
      name: "Lavender Patio Pot",
      priceCents: 1499,
      stock: 15,
      imageUrl: "https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=900&q=80",
      displayOrder: 2
    },
    {
      id: 3,
      featureId: 1,
      name: "Autumn Pansy Pack",
      priceCents: 1299,
      stock: 31,
      imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
      displayOrder: 3
    }
  ],
  "Plants on Sale": [
    {
      id: 4,
      featureId: 2,
      name: "Snake Plant",
      priceCents: 1799,
      stock: 10,
      imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=900&q=80",
      displayOrder: 1
    },
    {
      id: 5,
      featureId: 2,
      name: "Golden Pothos Basket",
      priceCents: 1199,
      stock: 18,
      imageUrl: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=900&q=80",
      displayOrder: 2
    }
  ],
  "Other Gardening Help": [
    {
      id: 6,
      featureId: 3,
      name: "Beginner Herb Trio",
      priceCents: 2199,
      stock: 12,
      imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=80",
      displayOrder: 1
    }
  ]
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

function App() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [plantsLoading, setPlantsLoading] = useState(false);
  const [plantsError, setPlantsError] = useState<string | null>(null);
  const [signupMessage, setSignupMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadFeatures() {
      try {
        const response = await fetch("/api/features");

        if (!response.ok) {
          throw new Error("Feature request failed");
        }

        const data = (await response.json()) as FeatureResponse;

        if (isMounted) {
          setFeatures(data.features);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setFeatures(fallbackFeatures);
          setError("Showing starter feature content until the database is connected.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadFeatures();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSignupMessage("Thanks! We'll send beginner-friendly garden ideas soon.");
  }

  async function handleFeatureSelect(feature: Feature) {
    setSelectedFeature(feature);
    setPlants([]);
    setPlantsLoading(true);
    setPlantsError(null);

    try {
      const response = await fetch(`/api/features/${feature.id}/plants`);

      if (!response.ok) {
        throw new Error("Plant request failed");
      }

      const data = (await response.json()) as PlantResponse;
      setPlants(data.plants);
    } catch {
      setPlants(fallbackPlantsByFeature[feature.title] ?? []);
      setPlantsError("Showing starter plant data until the database is connected.");
    } finally {
      setPlantsLoading(false);
      window.setTimeout(() => {
        document.getElementById("plant-list")?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  }

  function handleBackToFeatures() {
    setSelectedFeature(null);
    setPlants([]);
    setPlantsError(null);
    window.setTimeout(() => {
      document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  }

  const displayedFeatures = features.length > 0 ? features : fallbackFeatures;
  const showPlantList = selectedFeature !== null;

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="FreshSprout Gardening home">
          <span className="brand-mark" aria-hidden="true" />
          FreshSprout Gardening
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#features">Plants</a>
          <a href="#signup">Updates</a>
          <a href="#contact">Start</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">Simple gardening for fresh starts</p>
            <h1 id="hero-title">Grow a greener home, one easy plant at a time.</h1>
            <p className="subheadline">
              Beginner-friendly plants, seasonal picks, and gentle guidance for balconies,
              patios, windowsills, and backyard garden beds.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#signup">Get plant updates</a>
              <a className="button secondary" href="#features">Browse favorites</a>
            </div>
          </div>

          <div className="signup-card" id="signup" aria-labelledby="signup-title">
            <h2 id="signup-title">Join the garden list</h2>
            <p>Get weekly plant picks, care tips, and sale alerts.</p>
            <form className="signup-form" onSubmit={handleSignup}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
              <button type="submit">Sign up</button>
            </form>
            {signupMessage ? <p className="form-message">{signupMessage}</p> : null}
          </div>
        </section>

        <section className="features" id="features" aria-labelledby="features-title">
          <div className="section-heading">
            <p className="eyebrow">What we offer</p>
            <h2 id="features-title">Garden help that feels simple from day one.</h2>
          </div>

          {isLoading ? <p className="status-message">Loading garden features...</p> : null}
          {error ? <p className="status-message">{error}</p> : null}

          {!showPlantList ? (
            <div className="feature-grid">
              {displayedFeatures.map((feature) => (
                <button
                  className="feature-card"
                  key={feature.id}
                  type="button"
                  onClick={() => void handleFeatureSelect(feature)}
                >
                  <span className="feature-icon" aria-hidden="true">
                    {String(feature.displayOrder).padStart(2, "0")}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </button>
              ))}
            </div>
          ) : (
            <section className="plant-list" id="plant-list" aria-labelledby="plant-list-title">
              <button className="back-button" type="button" onClick={handleBackToFeatures}>
                Back to features
              </button>
              <div className="section-heading compact">
                <p className="eyebrow">Available now</p>
                <h2 id="plant-list-title">{selectedFeature.title}</h2>
              </div>

              {plantsLoading ? <p className="status-message">Loading plants...</p> : null}
              {plantsError ? <p className="status-message">{plantsError}</p> : null}

              {!plantsLoading && plants.length === 0 ? (
                <p className="status-message">No plants are listed for this section yet.</p>
              ) : null}

              <div className="plant-grid">
                {plants.map((plant) => (
                  <article className="plant-card" key={plant.id}>
                    <img src={plant.imageUrl} alt={plant.name} />
                    <div className="plant-card-body">
                      <h3>{plant.name}</h3>
                      <dl className="plant-meta">
                        <div>
                          <dt>Price</dt>
                          <dd>{currencyFormatter.format(plant.priceCents / 100)}</dd>
                        </div>
                        <div>
                          <dt>Stock</dt>
                          <dd>{plant.stock} available</dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </section>

        <section className="cta" id="contact" aria-labelledby="cta-title">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 id="cta-title">Bring home a plant you can actually keep happy.</h2>
          </div>
          <a className="button primary" href="mailto:hello@freshsprout.example">Start your garden</a>
        </section>
      </main>
    </>
  );
}

export default App;
