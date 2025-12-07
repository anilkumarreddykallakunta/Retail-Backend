const { mockData } = require('../models/dataLoader');

const processSalesData = (queryParams) => {
  // 1. Add 'age' to the destructuring
  let { search, region, gender, category, age, sortBy, page = 1, limit = 10 } = queryParams;
  let data = [...mockData];

  // Search Implementation
  if (search) {
    const query = search.toLowerCase().trim();
    data = data.filter(item => 
      item.customerName.toLowerCase().includes(query) || 
      item.phone.includes(query)
    );
  }

  // Filter Implementation
  if (region) data = data.filter(item => item.region === region);
  if (gender) data = data.filter(item => item.gender === gender);
  if (category) data = data.filter(item => item.category === category);
  
  // NEW: Add Age Logic
  if (age) data = data.filter(item => item.age === parseInt(age));

  // Sorting Implementation
  if (sortBy) {
    data.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      
      if (['amount', 'quantity', 'age'].includes(sortBy)) {
        valA = Number(valA);
        valB = Number(valB);
      }
      
      if (sortBy === 'date') {
        valA = new Date(valA);
        valB = new Date(valB);
      }
      
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return -1;
      if (valA > valB) return 1;
      return 0;
    });
  }

  // Pagination
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / limit);
  const startIndex = (page - 1) * limit;
  const paginatedData = data.slice(startIndex, startIndex + parseInt(limit));

  return {
    data: paginatedData,
    pagination: {
      totalItems,
      totalPages,
      currentPage: parseInt(page),
      itemsPerPage: parseInt(limit)
    }
  };
};

module.exports = { processSalesData };