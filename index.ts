type Category =
  | "Sport"
  | "Cruiser"
  | "Touring"
  | "Dirt"
  | "Adventure"
  | "Naked"
  | "Electric";

interface Motorcycle {
  id: string;
  name: string;
  manufacturer: string;
  category: Category;
  price: number;
  image_url: string;
  created_at: Date;
  description: string;
  year: number;
}

async function fetchMotorcycles(): Promise<Motorcycle[]> {
  const response = await fetch(
    "https://cdn.freecodecamp.org/curriculum/labs/data/motorcycles.json"
  );

  const motorcycles = await response.json();

  return motorcycles.map(
    (motorcycle: Omit<Motorcycle, "created_at"> & { created_at: string }) => ({
      ...motorcycle,
      created_at: new Date(motorcycle.created_at),
    })
  );
}

function renderMotorcycleCard(motorcycle: Motorcycle): string {
  return `
    <div class="motorcycle-card">
      <img
        src="${motorcycle.image_url}"
        alt="${motorcycle.name}"
        class="motorcycle-card-image-container"
      />
      <div class="motorcycle-card-year-badge">${motorcycle.year}</div>
      <h2 class="motorcycle-card-title">${motorcycle.name}</h2>
      <p class="motorcycle-card-manufacturer">${motorcycle.manufacturer}</p>
      <p class="motorcycle-card-category">${motorcycle.category}</p>
      <p class="motorcycle-card-description">${motorcycle.description}</p>
      <p class="motorcycle-card-price">${motorcycle.price}</p>
      <p class="motorcycle-card-engine">Horsepower: 100 hp</p>
    </div>
  `;
}

class MotorcycleGalleryApp {
  private allMotorcycles: Motorcycle[] = [];

  constructor() {
    this.renderMotorcycles();

    const filterInput = document.querySelector<HTMLInputElement>("input");

    if (filterInput) {
      filterInput.addEventListener("input", () => {
        this.renderMotorcycles();
      });
    }
  }

  async renderMotorcycles(): Promise<void> {
    const motorcycleGrid = document.getElementById("motorcycle-grid");
    const resultsNumber = document.getElementById("results-number");
    const filterInput = document.querySelector<HTMLInputElement>("input");

    if (!motorcycleGrid || !resultsNumber) {
      return;
    }

    if (this.allMotorcycles.length === 0) {
      this.allMotorcycles = await fetchMotorcycles();
    }

    const searchTerm = filterInput ? filterInput.value.toLowerCase() : "";

    const filteredMotorcycles = this.allMotorcycles.filter((motorcycle) => {
      return (
        motorcycle.name.toLowerCase().includes(searchTerm) ||
        motorcycle.manufacturer.toLowerCase().includes(searchTerm) ||
        motorcycle.category.toLowerCase().includes(searchTerm)
      );
    });

    motorcycleGrid.innerHTML = filteredMotorcycles
      .map((motorcycle) => renderMotorcycleCard(motorcycle))
      .join("");

    resultsNumber.textContent = String(filteredMotorcycles.length);
  }
}

new MotorcycleGalleryApp();