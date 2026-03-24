const BASE_URL = "http://localhost:5000";

export const getGroups = async () => {
  const res = await fetch(`${BASE_URL}/groups`);
  return res.json();
};

export const createGroup = async (data) => {
  const res = await fetch(`${BASE_URL}/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const joinGroup = async (id, user) => {
  await fetch(`${BASE_URL}/groups/${id}/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user })
  });
};