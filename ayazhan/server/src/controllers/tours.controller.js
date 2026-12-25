import * as model from '../models/tours.model.js';

const missing = (res) => res.status(404).json({ message: 'Tour not found' });

export function list(req, res) {
  const { search, limit } = req.query;
  if (search !== undefined && typeof search !== 'string') {
    return res.status(400).json({ message: 'search must be a single string' });
  }
  if (limit !== undefined && !(Number.isInteger(Number(limit)) && Number(limit) > 0)) {
    return res.status(400).json({ message: 'limit must be a positive integer' });
  }
  res.status(200).json(model.findAll({ search, limit: Number(limit) || undefined }));
}

export function getOne(req, res) {
  const tour = model.findById(req.tourId);
  if (!tour) return missing(res);
  res.status(200).json(tour);
}

export function create(req, res) {
  res.status(201).json(model.create(req.tour));
}

export function update(req, res) {
  const tour = model.update(req.tourId, req.tour);
  if (!tour) return missing(res);
  res.status(200).json(tour);
}

export function remove(req, res) {
  if (!model.remove(req.tourId)) return missing(res);
  res.status(204).end();
}
