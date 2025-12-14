const API_URL = process.env.API_URL

export const fetchPosts = async () => {
  const res = await fetch(`${API_URL}/posts`);
  return res.json();
};

export const fetchImportance = async () => {
  const res = await fetch(`${API_URL}/importance`);
  return res.json();
};

export const getPostById = async (id: number) => {
  const res = await fetch(`${API_URL}/posts/${id}`);
  return res.json();
};