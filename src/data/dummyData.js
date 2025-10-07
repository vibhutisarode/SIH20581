// Dummy data for trainsets and constraints
// 25 trainsets, 9 lanes, realistic dummy data
const brands = ['Adidas', 'Nike', 'CocaCola', 'Pepsi', 'Samsung', 'Apple', 'Reliance', 'Tata', 'Amazon'];
const cleaningStatuses = ['Scheduled', 'Due', 'In Progress', 'Completed'];
const stablingLanes = Array.from({ length: 9 }, (_, i) => `Lane ${i + 1}`);
const jobCardStatuses = ['Open', 'Closed'];
const trainStatuses = ['Ready', 'Standby', 'Maintenance'];

export const trainsets = Array.from({ length: 25 }, (_, i) => {
  const id = `KM${(i + 1).toString().padStart(2, '0')}`;
  const status = trainStatuses[Math.floor(Math.random() * trainStatuses.length)];
  const fitness = status !== 'Maintenance' ? Math.random() > 0.1 : false;
  const jobCard = jobCardStatuses[Math.random() > 0.3 ? 1 : 0];
  const branding = brands[i % brands.length];
  const mileage = 110000 + Math.floor(Math.random() * 20000);
  const cleaning = cleaningStatuses[Math.floor(Math.random() * cleaningStatuses.length)];
  const stabling = stablingLanes[i % stablingLanes.length];
  return { id, status, fitness, jobCard, branding, mileage, cleaning, stabling };
});

export const constraints = [
  {
    name: 'Fitness Certificate',
    description: 'Validity windows from Rolling-Stock, Signalling, Telecom',
    status: 'OK',
  },
  {
    name: 'Job Card Status',
    description: 'Open vs. closed work orders from Maximo',
    status: 'Attention',
  },
  {
    name: 'Branding Priorities',
    description: 'Contractual wrap exposure hours',
    status: 'OK',
  },
  {
    name: 'Mileage Balancing',
    description: 'Equalise bogie, brake-pad, HVAC wear',
    status: 'OK',
  },
  {
    name: 'Cleaning & Detailing',
    description: 'Manpower and bay occupancy',
    status: 'Due',
  },
  {
    name: 'Stabling Geometry',
    description: 'Lane assignments to minimise shunting and optimize turn-out',
    status: 'OK',
  },
];

