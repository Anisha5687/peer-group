const BASE_URL = "http://localhost:5000";

// ================== GROUP APIs ==================
export const getGroups = async () => {
  const res = await fetch(`${BASE_URL}/groups`);
  if (!res.ok) throw new Error("Failed to fetch groups");
  return res.json();
};

export const createGroup = async (data) => {
  const res = await fetch(`${BASE_URL}/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create group");
  return res.json();
};

export const joinGroup = async (id, user) => {
  const res = await fetch(`${BASE_URL}/groups/${id}/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user }),
  });

  // ✅ important: check if the response is ok
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Failed to join group");
  }

  // ✅ parse JSON only if the content-type is JSON
  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return res.json();
  } else {
    return { message: await res.text() }; // fallback
  }
};

export const getProfile = async (email) => {
  const res = await fetch(`${BASE_URL}/profile/${email}`);
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
};

export const updateProfile = async (data) => {
  const res = await fetch(`${BASE_URL}/profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update profile");
  return res.json();
};

// ================== MESSAGE APIs ==================
export const getMessages = async (groupId) => {
  const res = await fetch(`${BASE_URL}/messages/${groupId}`);
  if (!res.ok) throw new Error("Failed to fetch messages");
  return res.json();
};