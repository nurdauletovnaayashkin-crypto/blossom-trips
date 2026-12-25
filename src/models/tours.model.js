const tours = [
  { id: 1, title: 'Cherry Blossom Week', country: 'Japan', price: 1800, days: 7 },
  { id: 2, title: 'Spring in Paris', country: 'France', price: 1400, days: 5 },
];
let nextId = 3;

export function findAll({ search, limit }) {
  let result = tours;
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((t) => `${t.title} ${t.country}`.toLowerCase().includes(term));
  }
  return limit ? result.slice(0, limit) : result;
}

export const findById = (id) => tours.find((t) => t.id === id);

export function create(data) {
  const tour = { id: nextId++, ...data };
  tours.push(tour);
  return tour;
}

export function update(id, data) {
  const tour = findById(id);
  if (tour) Object.assign(tour, data);
  return tour;
}

export function remove(id) {
  const index = tours.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tours.splice(index, 1);
  return true;
}
