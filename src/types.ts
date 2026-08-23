export interface DentalService {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  indications: string[];
  materials: string;
  turnaroundDays: string;
  warranty: string;
  shadeSystem: string;
  iconType: 'crown' | 'emax' | 'pfm' | 'veneer' | 'bridge' | 'denture' | 'implant' | 'ortho';
  badge: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'zirconia' | 'emax' | 'veneers' | 'implants' | 'full-arch';
  categoryLabel: string;
  material: string;
  shade: string;
  units: string;
  description: string;
  image: string;
  beforeImage?: string;
  clinicalNotes: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
}

export interface LabFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stats: string;
  iconName: 'Cpu' | 'ShieldCheck' | 'Users' | 'Clock';
}

export interface PrescriptionFormData {
  doctorName: string;
  clinicName: string;
  phone: string;
  patientInitials: string;
  serviceId: string;
  toothNumbers: string;
  shade: string;
  deliveryDate: string;
  notes: string;
  urgency: 'Standard' | 'Rush (24-48h)' | 'Emergency';
}
