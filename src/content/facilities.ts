import type { Facility } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const facilityImage = (file: string, alt: string) =>
  responsiveImage(`/images/facilities/${file}`, [640, 1280], [4, 3], alt);

export const facilities: Facility[] = [
  {
    id: 'free-weights',
    title: 'Free Weights Zone',
    description: 'Dumbbells to 50 kg, competition plates and calibrated barbells.',
    icon: 'dumbbell',
    image: facilityImage('free-weights', 'Rows of dumbbells on racks in the free weights zone'),
  },
  {
    id: 'strength-floor',
    title: 'Strength Floor',
    description: 'Six power racks, deadlift platforms and plate-loaded machines.',
    icon: 'trophy',
    image: facilityImage('strength-floor', 'Bright strength floor with racks and machines'),
  },
  {
    id: 'cardio-zone',
    title: 'Cardio Zone',
    description: 'Treadmills, air bikes, rowers and stair climbers.',
    icon: 'heart-pulse',
    image: facilityImage('cardio-zone', 'Cardio zone with treadmills and training turf'),
  },
  {
    id: 'functional-area',
    title: 'Functional Area',
    description: 'Turf lane, sleds, kettlebells, rigs and open training space.',
    icon: 'move',
    image: facilityImage('functional-area', 'Large functional training area with rigs and benches'),
  },
  {
    id: 'machines',
    title: 'Selectorised Machines',
    description: 'Biomechanically designed machines for every muscle group.',
    icon: 'target',
    image: facilityImage('machines', 'Line of selectorised weight machines'),
  },
  {
    id: 'recovery',
    title: 'Lockers & Recovery',
    description: 'Digital lockers, hot showers and a stretching & recovery corner.',
    icon: 'droplets',
    image: facilityImage('dumbbell-rack', 'Close-up of a heavy dumbbell rack'),
  },
];

/** Smaller amenities without images, listed on the About page. */
export const amenities: Facility[] = [
  {
    id: 'coaches',
    title: 'Coaches on the floor',
    description: 'Qualified staff during all opening hours.',
    icon: 'shield-check',
  },
  { id: 'hours', title: 'Early to late hours', description: 'Open from 5:30 AM on weekdays.', icon: 'clock' },
  {
    id: 'hygiene',
    title: 'Cleaned every hour',
    description: 'Equipment and surfaces sanitised throughout the day.',
    icon: 'sparkles',
  },
  { id: 'parking', title: 'Member parking', description: 'Dedicated two- and four-wheeler parking.', icon: 'parking' },
  { id: 'wifi', title: 'High-speed Wi-Fi', description: 'Stream your playlist or log your training.', icon: 'wifi' },
  {
    id: 'nutrition',
    title: 'Nutrition guidance',
    description: 'Simple, sustainable nutrition coaching.',
    icon: 'apple',
  },
];
