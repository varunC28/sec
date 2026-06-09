// src/lib/mockData.js

export const electionMeta = {
  name: "Municipal Corporation of Chandigarh Election 2026",
  totalWards: 35,
  electionDate: "2026-02-15",
  phase: "Polling Day",
};

export const kpiData = {
  totalVoters: 614820,
  totalEVMs: 412,
  totalCandidates: 187,
  overallTurnout: 61.4,  // percentage
};

// Hourly turnout data for area chart (6 AM to 6 PM)
export const hourlyTurnout = [
  { time: "6 AM",  turnout: 0 },
  { time: "7 AM",  turnout: 4.2 },
  { time: "8 AM",  turnout: 11.8 },
  { time: "9 AM",  turnout: 19.3 },
  { time: "10 AM", turnout: 28.7 },
  { time: "11 AM", turnout: 37.4 },
  { time: "12 PM", turnout: 44.1 },
  { time: "1 PM",  turnout: 49.6 },
  { time: "2 PM",  turnout: 53.2 },
  { time: "3 PM",  turnout: 57.8 },
  { time: "4 PM",  turnout: 61.4 },
  { time: "5 PM",  turnout: 61.4 },  // polls closed
  { time: "6 PM",  turnout: 61.4 },
];

// 35 wards with status and turnout
export const wardsData = [
  { id: 1,  name: "Sector 1",        status: "Completed", turnout: 68.2, evms: 12, candidates: 6 },
  { id: 2,  name: "Sector 2",        status: "Completed", turnout: 71.4, evms: 10, candidates: 5 },
  { id: 3,  name: "Sector 3",        status: "Ongoing",   turnout: 55.1, evms: 11, candidates: 7 },
  { id: 4,  name: "Sector 4",        status: "Ongoing",   turnout: 48.9, evms: 9,  candidates: 4 },
  { id: 5,  name: "Sector 5",        status: "Ongoing",   turnout: 62.3, evms: 13, candidates: 6 },
  { id: 6,  name: "Sector 7",        status: "Completed", turnout: 74.1, evms: 11, candidates: 5 },
  { id: 7,  name: "Sector 8",        status: "Completed", turnout: 66.7, evms: 10, candidates: 8 },
  { id: 8,  name: "Sector 9",        status: "Ongoing",   turnout: 51.2, evms: 12, candidates: 6 },
  { id: 9,  name: "Sector 10",       status: "Ongoing",   turnout: 44.8, evms: 11, candidates: 5 },
  { id: 10, name: "Sector 11",       status: "Ongoing",   turnout: 58.6, evms: 10, candidates: 7 },
  { id: 11, name: "Sector 12",       status: "Completed", turnout: 69.3, evms: 13, candidates: 4 },
  { id: 12, name: "Sector 14",       status: "Ongoing",   turnout: 47.5, evms: 9,  candidates: 6 },
  { id: 13, name: "Sector 15",       status: "Completed", turnout: 73.8, evms: 12, candidates: 5 },
  { id: 14, name: "Sector 16",       status: "Ongoing",   turnout: 52.4, evms: 10, candidates: 7 },
  { id: 15, name: "Sector 17",       status: "Ongoing",   turnout: 60.1, evms: 11, candidates: 6 },
  { id: 16, name: "Sector 18",       status: "Completed", turnout: 67.9, evms: 12, candidates: 5 },
  { id: 17, name: "Sector 19",       status: "Ongoing",   turnout: 53.7, evms: 10, candidates: 8 },
  { id: 18, name: "Sector 20",       status: "Ongoing",   turnout: 45.2, evms: 11, candidates: 4 },
  { id: 19, name: "Sector 21",       status: "Completed", turnout: 70.6, evms: 9,  candidates: 6 },
  { id: 20, name: "Sector 22",       status: "Ongoing",   turnout: 56.8, evms: 13, candidates: 5 },
  { id: 21, name: "Sector 23",       status: "Ongoing",   turnout: 49.3, evms: 10, candidates: 7 },
  { id: 22, name: "Sector 24",       status: "Completed", turnout: 72.1, evms: 12, candidates: 6 },
  { id: 23, name: "Sector 25",       status: "Ongoing",   turnout: 54.9, evms: 11, candidates: 5 },
  { id: 24, name: "Sector 26",       status: "Ongoing",   turnout: 41.7, evms: 10, candidates: 6 },
  { id: 25, name: "Sector 27",       status: "Completed", turnout: 65.4, evms: 12, candidates: 4 },
  { id: 26, name: "Sector 28",       status: "Ongoing",   turnout: 57.2, evms: 9,  candidates: 7 },
  { id: 27, name: "Sector 29",       status: "Ongoing",   turnout: 50.8, evms: 11, candidates: 5 },
  { id: 28, name: "Sector 30",       status: "Completed", turnout: 69.7, evms: 10, candidates: 6 },
  { id: 29, name: "Sector 31",       status: "Ongoing",   turnout: 46.3, evms: 12, candidates: 8 },
  { id: 30, name: "Sector 32",       status: "Ongoing",   turnout: 59.4, evms: 11, candidates: 5 },
  { id: 31, name: "Manimajra",       status: "Completed", turnout: 76.2, evms: 14, candidates: 6 },
  { id: 32, name: "Mauli Jagran",    status: "Ongoing",   turnout: 43.6, evms: 10, candidates: 7 },
  { id: 33, name: "Maloya",          status: "Ongoing",   turnout: 38.9, evms: 9,  candidates: 5 },
  { id: 34, name: "Dhanas",          status: "Ongoing",   turnout: 52.1, evms: 11, candidates: 6 },
  { id: 35, name: "Industrial Area", status: "Ongoing",   turnout: 47.8, evms: 10, candidates: 4 },
];

export const evmStatusData = [
  { name: "Deployed",      value: 298, color: "#1e40af" },
  { name: "FLC Completed", value: 72,  color: "#15803d" },
  { name: "In Transit",    value: 24,  color: "#d97706" },
  { name: "In Reserve",    value: 18,  color: "#6b7280" },
];

export const complaintsData = [
  { id: 1, ward: "Sector 17", type: "Booth Capture Attempt", status: "In Progress", time: "14:32", officer: "RO Sharma" },
  { id: 2, ward: "Manimajra", type: "EVM Malfunction",       status: "Resolved",    time: "13:18", officer: "RO Verma" },
  { id: 3, ward: "Sector 22", type: "Voter Intimidation",    status: "Open",        time: "12:55", officer: "RO Singh" },
  { id: 4, ward: "Maloya",    type: "Long Queue Complaint",  status: "Resolved",    time: "11:40", officer: "RO Kaur" },
  { id: 5, ward: "Sector 9",  type: "MCC Violation",        status: "Open",        time: "10:22", officer: "RO Mehta" },
];
