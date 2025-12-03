const applyFilters = (collection, filters) => {
  return collection.filter((item) => {
    return Object.entries(filters).every(([key, value]) => {
      if (value === undefined || value === null || value === '') return true;
      const target = item[key];
      if (Array.isArray(target)) {
        return target.includes(value);
      }
      if (typeof target === 'string') {
        return target.toLowerCase().includes(String(value).toLowerCase());
      }
      return target === value;
    });
  });
};

module.exports = { applyFilters };
