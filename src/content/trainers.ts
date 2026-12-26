import type { Trainer } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const portrait = (file: string, alt: string) => responsiveImage(`/images/trainers/${file}`, [480, 960], [4, 5], alt);

export const trainers: Trainer[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Head Coach',
    specializations: ['Strength', 'Powerlifting', 'Program design'],
    experienceYears: 11,
    bio: 'Arjun leads our coaching team and has helped hundreds of members hit their first bodyweight squat, double-bodyweight deadlift and everything between.',
    image: portrait('trainer-1', 'Portrait of coach Arjun Mehta training on a cable machine'),
    certifications: ['NSCA-CSCS', 'Precision Nutrition L1'],
    featured: true,
    isSample: true,
  },
  {
    id: 'nina-costa',
    name: 'Nina Costa',
    role: 'Performance Coach',
    specializations: ['Functional training', 'Core', 'Weight loss'],
    experienceYears: 8,
    bio: 'Nina blends strength and conditioning so members move better and feel stronger. She specialises in sustainable fat loss and postnatal return to training.',
    image: portrait('trainer-2', 'Portrait of coach Nina Costa'),
    certifications: ['ACE-CPT', 'FRC Mobility Specialist'],
    featured: true,
    isSample: true,
  },
  {
    id: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    role: 'Hypertrophy Coach',
    specializations: ['Muscle building', 'Bodybuilding', 'Contest prep'],
    experienceYears: 7,
    bio: 'A former competitive bodybuilder, Kabir writes smart, high-volume programs and coaches the details that make the difference in muscle growth.',
    image: portrait('trainer-3', 'Portrait of coach Kabir Malhotra in the weights area'),
    certifications: ['ISSA Bodybuilding Specialist', 'K11 Certified'],
    featured: true,
    isSample: true,
  },
  {
    id: 'ananya-iyer',
    name: 'Ananya Iyer',
    role: 'Conditioning & Group Lead',
    specializations: ['HIIT', 'Group fitness', 'Mobility'],
    experienceYears: 6,
    bio: 'Ananya runs our group programme. Her classes are known for high energy, clear coaching and making every fitness level feel welcome.',
    image: portrait('trainer-4', 'Portrait of coach Ananya Iyer holding battle ropes'),
    certifications: ['ACSM-CPT', 'Les Mills Certified'],
    isSample: true,
  },
];
