
import mongoose from 'mongoose';
import { events } from '../repositories/event.repository.js';
import { categories } from '../repositories/category.repository.js';

const fail = (message, status) =>
  Object.assign(new Error(message), { status });

const validateDates = (data) => {
  if (!data.startsAt) {
    throw fail('La fecha de inicio es obligatoria', 400);
  }

  const startsAt = new Date(data.startsAt);

  if (Number.isNaN(startsAt.getTime())) {
    throw fail('La fecha de inicio no es válida', 400);
  }

  if (data.endsAt) {
    const endsAt = new Date(data.endsAt);

    if (Number.isNaN(endsAt.getTime())) {
      throw fail('La fecha de finalización no es válida', 400);
    }

    if (endsAt <= startsAt) {
      throw fail(
        'La fecha de finalización debe ser posterior a la fecha de inicio',
        400
      );
    }
  }
};

export const eventService = {
  list: ({ category, search, mine, userId }) => {
    const filter = {};

    if (category) filter.category = category;
    if (mine === 'true' && userId) filter.createdBy = userId;
    if (search) filter.$text = { $search: search };

    return events.list(filter);
  },

  async get(id) {
    if (!mongoose.isValidObjectId(id)) {
      throw fail('ID inválido', 400);
    }

    const event = await events.byId(id);

    if (!event) {
      throw fail('Evento no encontrado', 404);
    }

    return event;
  },

  async create(data, userId) {
    validateDates(data);

    if (!await categories.byId(data.category)) {
      throw fail('Categoría inexistente', 400);
    }

    return events.create({
      ...data,
      createdBy: userId
    });
  },

  async update(id, data, userId) {
    const event = await this.get(id);

    if (event.createdBy._id.toString() !== userId) {
      throw fail('No tenés permiso', 403);
    }

    // Comprobar las fechas nuevas junto con las existentes.
    validateDates({
      startsAt: data.startsAt ?? event.startsAt,
      endsAt: data.endsAt !== undefined ? data.endsAt : event.endsAt
    });

    if (data.category && !await categories.byId(data.category)) {
      throw fail('Categoría inexistente', 400);
    }

    return events.update(id, data);
  },

  async remove(id, userId) {
    const event = await this.get(id);

    if (event.createdBy._id.toString() !== userId) {
      throw fail('No tenés permiso', 403);
    }

    return events.remove(id);
  }
};
