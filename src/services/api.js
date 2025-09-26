export const fetchActivities = async (page = 1, filters = {}) => {
  const url = new URL('/sales/customer-activity/ajax', window.location.origin);
  url.searchParams.append('page', page);

  // Append filters to URL
  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      url.searchParams.append(key, filters[key]);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return await response.json();
};
