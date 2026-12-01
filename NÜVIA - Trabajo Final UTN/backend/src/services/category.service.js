
import { categories } from '../repositories/category.repository.js';
import { events } from '../repositories/event.repository.js';
import { slugify } from '../utils/slug.js';

export const categoryService = {
  list: () => categories.list(),

  create: (data) =>
    categories.create({
      ...data,
      slug: slugify(data.name)
    }),

  async update(id, data) {
    if (data.name) {
      data.slug = slugify(data.name);
    }

    const category = await categories.update(id, data);

    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }

    return category;
  },

  async remove(id) {
    const category = await categories.byId(id);

    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }

    const eventCount = await events.countByCategory(id);

    if (eventCount > 0) {
      const error = new Error(
        `No se puede eliminar esta categoría porque tiene ${eventCount} evento(s) asociado(s).`
      );
      error.status = 409;
      throw error;
    }

    await categories.remove(id);

    return category;
  }
};
