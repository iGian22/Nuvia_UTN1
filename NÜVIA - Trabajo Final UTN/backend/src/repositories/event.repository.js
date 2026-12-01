
import Event from '../models/Event.js';

export const events = {
  list: (filter) =>
    Event.find(filter)
      .populate('category', 'name slug color')
      .populate('createdBy', 'name')
      .sort({ startsAt: 1 }),

  byId: (id) =>
    Event.findById(id)
      .populate('category', 'name slug color')
      .populate('createdBy', 'name'),

  countByCategory: (categoryId) =>
    Event.countDocuments({ category: categoryId }),

  create: (data) => Event.create(data),

  update: (id, data) =>
    Event.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    })
      .populate('category', 'name slug color')
      .populate('createdBy', 'name'),

  remove: (id) => Event.findByIdAndDelete(id)
};
