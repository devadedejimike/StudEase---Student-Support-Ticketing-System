const API_BASE = "http://localhost:3001/api/v1";

// Get token from localStorage
const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token || "";
};

// Headers helper
const getHeaders = (isJson = true) => {
  const headers = {};
  if (isJson) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

// ----------------------
// Tickets
// ----------------------
export const fetchTickets = async () => {
  const res = await fetch(`${API_BASE}/tickets`, { headers: getHeaders() });
  return res.json();
};

export const fetchTicketById = async (id) => {
  const res = await fetch(`${API_BASE}/tickets/${id}`, { headers: getHeaders() });
  return res.json();
};

// Create ticket (FormData)
export const createTicket = async (ticketData) => {
  const formData = new FormData();

  for (const key in ticketData) {
    if (key === "attachments" && ticketData[key]) {
      Array.from(ticketData[key]).forEach(file => formData.append("attachments", file));
    } else {
      formData.append(key, ticketData[key]);
    }
  }

  const res = await fetch(`${API_BASE}/tickets`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData
  });

  return res.json();
};

export const updateTicket = async (id, ticketData) => {
  const res = await fetch(`${API_BASE}/tickets/${id}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(ticketData),
  });
  return res.json();
};


export const addComment = async (ticketId, message) => {
  const res = await fetch(`${API_BASE}/tickets/${ticketId}/comments`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ message }), 
  });
  return res.json();
};



// ----------------------
// Admin: Stats & Export
// ----------------------
export const fetchStats = async () => {
  const res = await fetch(`${API_BASE}/admin/stats`, { headers: getHeaders() });
  return res.json();
};

export const exportTickets = async (format = "csv") => {
  const res = await fetch(`${API_BASE}/admin/export?format=${format}`, { headers: getHeaders(false) });
  if (!res.ok) throw new Error("Failed to export tickets");
  return await res.blob();
};

// ----------------------
// Auth
// ----------------------
export const loginUser = async (credentials) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(credentials)
  });
  return res.json();
};

export const registerUser = async (userData) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(userData)
  });
  return res.json();
};

