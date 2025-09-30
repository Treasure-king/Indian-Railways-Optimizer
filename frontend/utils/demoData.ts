export const demoTrainData = [
  {
    id: 'T101',
    type: 'Express',
    speed: 120,
    delay: 5,
    distance: 500,
    route: 'Station A → Station B',
    priority: 'High',
    status: 'On Time',
    timeOfArrival: '2023-09-26T08:15:00Z',
    currentLocation: 'Station B',
    capacity: 150,
    passengersOnboard: 120,
  },
  {
    id: 'T102',
    type: 'Local',
    speed: 80,
    delay: 10,
    distance: 300,
    route: 'Station A → Junction X',
    priority: 'Medium',
    status: 'Delayed',
    timeOfArrival: '2023-09-26T09:05:00Z',
    currentLocation: 'Junction X',
    capacity: 100,
    passengersOnboard: 85,
  },
  {
    id: 'T103',
    type: 'Freight',
    speed: 60,
    delay: 15,
    distance: 600,
    route: 'Station A → Freight Depot',
    priority: 'Low',
    status: 'Delayed',
    timeOfArrival: '2023-09-26T10:30:00Z',
    currentLocation: 'Freight Depot',
    capacity: 50,
    passengersOnboard: 0, // No passengers for freight
  },
  {
    id: 'T104',
    type: 'Express',
    speed: 110,
    delay: 2,
    distance: 450,
    route: 'Junction X → Station B',
    priority: 'High',
    status: 'On Time',
    timeOfArrival: '2023-09-26T09:20:00Z',
    currentLocation: 'Station B',
    capacity: 200,
    passengersOnboard: 180,
  },
  // More trains to simulate larger data
  {
    id: 'T105',
    type: 'Express',
    speed: 130,
    delay: 0,
    distance: 550,
    route: 'Station A → Station B',
    priority: 'High',
    status: 'On Time',
    timeOfArrival: '2023-09-26T11:00:00Z',
    currentLocation: 'Station A',
    capacity: 180,
    passengersOnboard: 170,
  },
  {
    id: 'T106',
    type: 'Local',
    speed: 90,
    delay: 3,
    distance: 450,
    route: 'Station A → Junction X',
    priority: 'Medium',
    status: 'On Time',
    timeOfArrival: '2023-09-26T10:45:00Z',
    currentLocation: 'Station A',
    capacity: 120,
    passengersOnboard: 100,
  },
  {
    id: 'T107',
    type: 'Freight',
    speed: 70,
    delay: 20,
    distance: 700,
    route: 'Station A → Freight Depot',
    priority: 'Low',
    status: 'Delayed',
    timeOfArrival: '2023-09-26T12:00:00Z',
    currentLocation: 'Junction X',
    capacity: 0, // No passengers for freight
    passengersOnboard: 0,
  },
  // Add more trains to simulate a larger dataset...
];


export const demoTimeData = [
  { timestamp: '2023-09-26T08:00:00Z', totalTrains: 50, averageDelay: 6, averageSpeed: 90, totalPassengers: 4000, onTimePercentage: 0.85 },
  { timestamp: '2023-09-26T09:00:00Z', totalTrains: 45, averageDelay: 7, averageSpeed: 95, totalPassengers: 3900, onTimePercentage: 0.80 },
  { timestamp: '2023-09-26T10:00:00Z', totalTrains: 60, averageDelay: 5, averageSpeed: 85, totalPassengers: 5000, onTimePercentage: 0.75 },
  { timestamp: '2023-09-26T11:00:00Z', totalTrains: 55, averageDelay: 4, averageSpeed: 100, totalPassengers: 4500, onTimePercentage: 0.90 },
  { timestamp: '2023-09-26T12:00:00Z', totalTrains: 70, averageDelay: 6, averageSpeed: 95, totalPassengers: 5500, onTimePercentage: 0.80 },
  // Add more hourly data points...
];


export const demoDailyStats = [
  { date: '2023-09-25', totalTrains: 150, averageDelay: 7, averageSpeed: 85, onTimePercentage: 0.80 },
  { date: '2023-09-26', totalTrains: 180, averageDelay: 6, averageSpeed: 90, onTimePercentage: 0.82 },
  { date: '2023-09-27', totalTrains: 160, averageDelay: 5, averageSpeed: 95, onTimePercentage: 0.85 },
  // Add more daily data...
];

export const demoWeeklyStats = [
  { week: '2023-09-01', totalTrains: 1050, averageDelay: 6.2, averageSpeed: 88, onTimePercentage: 0.81 },
  { week: '2023-09-08', totalTrains: 1100, averageDelay: 5.9, averageSpeed: 90, onTimePercentage: 0.83 },
  // More weekly aggregates...
];

export const demoMonthlyStats = [
  { month: '2023-08', totalTrains: 4600, averageDelay: 6.5, averageSpeed: 85, onTimePercentage: 0.78 },
  { month: '2023-09', totalTrains: 4800, averageDelay: 5.8, averageSpeed: 90, onTimePercentage: 0.82 },
  // More monthly aggregates...
];

