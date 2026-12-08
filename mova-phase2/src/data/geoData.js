// Sample coordinates around Indore. Routes are straight lines between stops, not road geometry.
const campus = { name: 'College Campus', pos: [22.7005, 75.9052], time: '08:35' };
export const routes = {
  'R1 Vijay Nagar': [
    { name: 'Vijay Nagar Square', pos: [22.7533, 75.8937], time: '07:40' },
    { name: 'LIG Square', pos: [22.7367, 75.8905], time: '07:52' },
    { name: 'Palasia', pos: [22.7244, 75.8839], time: '08:03' }, campus],
  'R2 Rajwada': [
    { name: 'Rajwada', pos: [22.7186, 75.8553], time: '07:45' },
    { name: 'Regal Square', pos: [22.7208, 75.8700], time: '07:57' },
    { name: 'Palasia', pos: [22.7244, 75.8839], time: '08:06' }, campus],
  'R3 Bhawarkua': [
    { name: 'Bhawarkua', pos: [22.6930, 75.8673], time: '07:50' },
    { name: 'Navlakha', pos: [22.6990, 75.8766], time: '07:58' }, campus],
  'R4 Rau': [{ name: 'Rau', pos: [22.6410, 75.8100], time: '07:30' }, campus],
};
