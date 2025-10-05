export const saveRecentSearch = (search) => {
  let searches = JSON.parse(localStorage.getItem("recentSearches") || "[]");
  searches = [search, ...searches.filter((s) => s !== search)].slice(0, 10);
  localStorage.setItem("recentSearches", JSON.stringify(searches));
};

export const getRecentSearches = () => {
  return JSON.parse(localStorage.getItem("recentSearches") || "[]");
};

export const saveExpert = (expert) => {
  let experts = JSON.parse(localStorage.getItem("savedExperts") || "[]");
  experts = [expert, ...experts.filter((e) => e.id !== expert.id)].slice(0, 20);
  localStorage.setItem("savedExperts", JSON.stringify(experts));
};

export const getSavedExperts = () => {
  return JSON.parse(localStorage.getItem("savedExperts") || "[]");
};

export const saveDraft = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getDraft = (key) => {
  return JSON.parse(localStorage.getItem(key) || "null");
};

export const saveUserPrefs = (prefs) => {
  localStorage.setItem("userPrefs", JSON.stringify(prefs));
};

export const getUserPrefs = () => {
  return JSON.parse(localStorage.getItem("userPrefs") || "{}" );
};
