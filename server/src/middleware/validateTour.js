const isText = (v) => typeof v === 'string' && v.trim() !== '';

export function validateTour(req, res, next) {
  const { title, country, price, days } = req.body ?? {};
  let message;
  if (!isText(title)) message = 'title is required and must be a non-empty string';
  else if (!isText(country)) message = 'country is required and must be a non-empty string';
  else if (!Number.isFinite(price) || price <= 0) message = 'price is required and must be a positive number';
  else if (!Number.isInteger(days) || days < 1 || days > 60) message = 'days is required and must be an integer from 1 to 60';
  if (message) return res.status(400).json({ message });

  req.tour = { title: title.trim(), country: country.trim(), price, days };
  next();
}
