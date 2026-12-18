export type UniversityFontPresetId =
  | 'heritage-serif'
  | 'condensed-modern'
  | 'clean-sans';

export interface UniversityFontPreset {
  id: UniversityFontPresetId;
  label: string;
  shortLabel: string;
  description: string;
  fontFamily: string;
  fontWeight: number;
  letterSpacingEm: number;
  textTransform: 'none' | 'uppercase';
  /** Multiplier applied relative to slots.university.fontSizePercent */
  sizeScale: number;
}

/**
 * Common institutional typography styles distilled from Indian & North Zone
 * university wordmarks:
 * - heritage-serif: Traditional central/state universities (DU, PU, BHU, AMU, GNDU, etc.)
 * - condensed-modern: Bold condensed identity (matches CGC University Mohali & modern private campuses)
 * - clean-sans: Technical/engineering institutes & contemporary universities (IIT, NIT, Thapar, DTU, etc.)
 */
export const UNIVERSITY_FONT_PRESETS: Record<
  UniversityFontPresetId,
  UniversityFontPreset
> = {
  'heritage-serif': {
    id: 'heritage-serif',
    label: 'Libre Baskerville',
    shortLabel: 'Heritage Serif',
    description: 'Classic serif style common to central & state universities',
    fontFamily: '"Libre Baskerville", Georgia, serif',
    fontWeight: 700,
    letterSpacingEm: 0.01,
    textTransform: 'none',
    sizeScale: 0.9,
  },
  'condensed-modern': {
    id: 'condensed-modern',
    label: 'Oswald',
    shortLabel: 'Condensed Display',
    description: 'Bold condensed style matching CGC University & modern campuses',
    fontFamily: '"Oswald", "Montserrat", sans-serif',
    fontWeight: 600,
    letterSpacingEm: 0.055,
    textTransform: 'uppercase',
    sizeScale: 1.08,
  },
  'clean-sans': {
    id: 'clean-sans',
    label: 'Montserrat',
    shortLabel: 'Modern Sans',
    description: 'Crisp geometric sans common to technical & research institutes',
    fontFamily: '"Montserrat", "Poppins", sans-serif',
    fontWeight: 600,
    letterSpacingEm: 0.02,
    textTransform: 'none',
    sizeScale: 0.94,
  },
};

export interface UniversityEntry {
  name: string;
  city: string;
  fontPreset: UniversityFontPresetId;
}

/**
 * Curated list of prominent AIU North Zone & Indian universities.
 * Participants can select from this list OR type any custom university name.
 */
export const NORTH_ZONE_UNIVERSITIES: readonly UniversityEntry[] = [
  // Host & Chandigarh / Punjab
  { name: 'CGC University, Mohali', city: 'Mohali, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Panjab University, Chandigarh', city: 'Chandigarh', fontPreset: 'heritage-serif' },
  { name: 'Punjabi University, Patiala', city: 'Patiala, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Guru Nanak Dev University, Amritsar', city: 'Amritsar, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Chandigarh University', city: 'Mohali, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Lovely Professional University', city: 'Phagwara, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Thapar Institute of Engineering & Technology', city: 'Patiala, Punjab', fontPreset: 'clean-sans' },
  { name: 'Chitkara University, Punjab', city: 'Rajpura, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Punjab Agricultural University', city: 'Ludhiana, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Central University of Punjab', city: 'Bathinda, Punjab', fontPreset: 'heritage-serif' },
  { name: 'DAV University, Jalandhar', city: 'Jalandhar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Rayat Bahra University', city: 'Mohali, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Sant Longowal Institute of Engineering & Technology', city: 'Sangrur, Punjab', fontPreset: 'clean-sans' },
  { name: 'PEC University of Technology', city: 'Chandigarh', fontPreset: 'clean-sans' },
  { name: 'Dr. B. R. Ambedkar National Institute of Technology', city: 'Jalandhar, Punjab', fontPreset: 'clean-sans' },

  // Delhi NCR
  { name: 'University of Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Jawaharlal Nehru University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Jamia Millia Islamia', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Guru Gobind Singh Indraprastha University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Delhi Technological University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Netaji Subhas University of Technology', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Ambedkar University Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Indian Institute of Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Amity University, Noida', city: 'Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Sharda University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Bennett University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Galgotias University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Shiv Nadar University', city: 'Greater Noida, UP', fontPreset: 'clean-sans' },
  { name: 'Ashoka University', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },

  // Haryana
  { name: 'Kurukshetra University', city: 'Kurukshetra, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Maharshi Dayanand University, Rohtak', city: 'Rohtak, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Central University of Haryana', city: 'Mahendergarh, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Guru Jambheshwar University of Science & Technology', city: 'Hisar, Haryana', fontPreset: 'clean-sans' },
  { name: 'Chaudhary Devi Lal University', city: 'Sirsa, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Deenbandhu Chhotu Ram University of Science & Technology', city: 'Murthal, Haryana', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Kurukshetra', city: 'Kurukshetra, Haryana', fontPreset: 'clean-sans' },
  { name: 'O. P. Jindal Global University', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Manav Rachna University', city: 'Faridabad, Haryana', fontPreset: 'condensed-modern' },

  // Uttar Pradesh
  { name: 'Banaras Hindu University', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Aligarh Muslim University', city: 'Aligarh, UP', fontPreset: 'heritage-serif' },
  { name: 'University of Lucknow', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'University of Allahabad', city: 'Prayagraj, UP', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Charan Singh University, Meerut', city: 'Meerut, UP', fontPreset: 'heritage-serif' },
  { name: 'Babasaheb Bhimrao Ambedkar University', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Rammanohar Lohia Avadh University', city: 'Ayodhya, UP', fontPreset: 'heritage-serif' },
  { name: 'Chhatrapati Shahu Ji Maharaj University', city: 'Kanpur, UP', fontPreset: 'heritage-serif' },

  // Himachal Pradesh, Uttarakhand & Jammu & Kashmir
  { name: 'Himachal Pradesh University, Shimla', city: 'Shimla, HP', fontPreset: 'heritage-serif' },
  { name: 'Central University of Himachal Pradesh', city: 'Dharamshala, HP', fontPreset: 'heritage-serif' },
  { name: 'Shoolini University', city: 'Solan, HP', fontPreset: 'condensed-modern' },
  { name: 'Hemvati Nandan Bahuguna Garhwal University', city: 'Srinagar, UK', fontPreset: 'heritage-serif' },
  { name: 'Kumaun University', city: 'Nainital, UK', fontPreset: 'heritage-serif' },
  { name: 'Doon University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'Graphic Era University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'UPES, Dehradun', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'University of Kashmir', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Central University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Shri Mata Vaishno Devi University', city: 'Katra, J&K', fontPreset: 'clean-sans' },

  // Expanded Punjab, Chandigarh & Himachal Pradesh
  { name: 'Guru Angad Dev Veterinary & Animal Sciences University', city: 'Ludhiana, Punjab', fontPreset: 'heritage-serif' },
  { name: 'I. K. Gujral Punjab Technical University', city: 'Kapurthala, Punjab', fontPreset: 'clean-sans' },
  { name: 'Maharaja Ranjit Singh Punjab Technical University', city: 'Bathinda, Punjab', fontPreset: 'clean-sans' },
  { name: 'Baba Farid University of Health Sciences', city: 'Faridkot, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Guru Kashi University', city: 'Talwandi Sabo, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Desh Bhagat University', city: 'Mandi Gobindgarh, Punjab', fontPreset: 'condensed-modern' },
  { name: 'RIMT University', city: 'Mandi Gobindgarh, Punjab', fontPreset: 'condensed-modern' },
  { name: 'GNA University', city: 'Phagwara, Punjab', fontPreset: 'condensed-modern' },
  { name: 'CT University', city: 'Ludhiana, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Sri Guru Granth Sahib World University', city: 'Fatehgarh Sahib, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Lamrin Tech Skills University', city: 'Ropar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Plaksha University', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Ropar', city: 'Rupnagar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Science Education and Research Mohali', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'National Institute of Pharmaceutical Education & Research Mohali', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'Chaudhary Sarwan Kumar Himachal Pradesh Krishi Vishvavidyalaya', city: 'Palampur, HP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Y. S. Parmar University of Horticulture & Forestry', city: 'Solan, HP', fontPreset: 'heritage-serif' },
  { name: 'National Institute of Technology Hamirpur', city: 'Hamirpur, HP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Mandi', city: 'Mandi, HP', fontPreset: 'clean-sans' },
  { name: 'Bahra University', city: 'Waknaghat, HP', fontPreset: 'condensed-modern' },
  { name: 'Jaypee University of Information Technology', city: 'Solan, HP', fontPreset: 'clean-sans' },
  { name: 'Eternal University', city: 'Baru Sahib, HP', fontPreset: 'heritage-serif' },
  { name: 'Maharaja Agrasen University', city: 'Baddi, HP', fontPreset: 'condensed-modern' },
  { name: 'Chitkara University, Himachal Pradesh', city: 'Baddi, HP', fontPreset: 'condensed-modern' },

  // Expanded Haryana & Delhi NCR
  { name: 'Chaudhary Charan Singh Haryana Agricultural University', city: 'Hisar, Haryana', fontPreset: 'heritage-serif' },
  { name: 'J. C. Bose University of Science & Technology, YMCA', city: 'Faridabad, Haryana', fontPreset: 'clean-sans' },
  { name: 'Bhagat Phool Singh Mahila Vishwavidyalaya', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Indira Gandhi University, Meerpur', city: 'Rewari, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Bansi Lal University', city: 'Bhiwani, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Ranbir Singh University', city: 'Jind, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Gurugram University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'K. R. Mangalam University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'SGT University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'BML Munjal University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'GD Goenka University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'NorthCap University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'SRM University Delhi-NCR', city: 'Sonipat, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Maharishi Markandeshwar University', city: 'Mullana, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Indraprastha Institute of Information Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'National Law University, Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Indira Gandhi Delhi Technical University for Women', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'South Asian University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Delhi Skill and Entrepreneurship University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Jamia Hamdard University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'National Institute of Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Jaypee Institute of Information Technology', city: 'Noida, UP', fontPreset: 'clean-sans' },

  // Expanded Uttar Pradesh & Uttarakhand
  { name: 'Indian Institute of Technology Kanpur', city: 'Kanpur, UP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Roorkee', city: 'Roorkee, UK', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology (BHU) Varanasi', city: 'Varanasi, UP', fontPreset: 'clean-sans' },
  { name: 'Motilal Nehru National Institute of Technology', city: 'Prayagraj, UP', fontPreset: 'clean-sans' },
  { name: 'Dr. A. P. J. Abdul Kalam Technical University', city: 'Lucknow, UP', fontPreset: 'clean-sans' },
  { name: 'Madan Mohan Malaviya University of Technology', city: 'Gorakhpur, UP', fontPreset: 'clean-sans' },
  { name: 'Harcourt Butler Technical University', city: 'Kanpur, UP', fontPreset: 'clean-sans' },
  { name: 'Deen Dayal Upadhyaya Gorakhpur University', city: 'Gorakhpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Bundelkhand University', city: 'Jhansi, UP', fontPreset: 'heritage-serif' },
  { name: 'M. J. P. Rohilkhand University', city: 'Bareilly, UP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Bhimrao Ambedkar University', city: 'Agra, UP', fontPreset: 'heritage-serif' },
  { name: 'Dayalbagh Educational Institute', city: 'Agra, UP', fontPreset: 'heritage-serif' },
  { name: 'Mahatma Gandhi Kashi Vidyapith', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Sampurnanand Sanskrit Vishwavidyalaya', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Integral University', city: 'Lucknow, UP', fontPreset: 'condensed-modern' },
  { name: 'Babu Banarasi Das University', city: 'Lucknow, UP', fontPreset: 'condensed-modern' },
  { name: 'GLA University', city: 'Mathura, UP', fontPreset: 'condensed-modern' },
  { name: 'Teerthanker Mahaveer University', city: 'Moradabad, UP', fontPreset: 'condensed-modern' },
  { name: 'Gautam Buddha University', city: 'Greater Noida, UP', fontPreset: 'clean-sans' },
  { name: 'Govind Ballabh Pant University of Agriculture & Technology', city: 'Pantnagar, UK', fontPreset: 'heritage-serif' },
  { name: 'Uttarakhand Technical University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Uttarakhand', city: 'Srinagar, UK', fontPreset: 'clean-sans' },
  { name: 'Dev Sanskriti Vishwavidyalaya', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'Gurukula Kangri Vishwavidyalaya', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'Uttaranchal University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'DIT University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },

  // Expanded Jammu & Kashmir, Ladakh & Neighboring Major Universities
  { name: 'National Institute of Technology Srinagar', city: 'Srinagar, J&K', fontPreset: 'clean-sans' },
  { name: 'Cluster University of Srinagar', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'Cluster University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Baba Ghulam Shah Badshah University', city: 'Rajouri, J&K', fontPreset: 'heritage-serif' },
  { name: 'Islamic University of Science & Technology', city: 'Awantipora, J&K', fontPreset: 'clean-sans' },
  { name: 'Sher-e-Kashmir University of Agricultural Sciences', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'University of Ladakh', city: 'Leh, Ladakh', fontPreset: 'heritage-serif' },
  { name: 'University of Rajasthan', city: 'Jaipur, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Manipal University Jaipur', city: 'Jaipur, Rajasthan', fontPreset: 'condensed-modern' },
  { name: 'BITS Pilani', city: 'Pilani, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Malaviya National Institute of Technology Jaipur', city: 'Jaipur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Banasthali Vidyapith', city: 'Tonk, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Jawaharlal Nehru Technological University', city: 'Hyderabad, Telangana', fontPreset: 'clean-sans' },
  { name: 'University of Mumbai', city: 'Mumbai, Maharashtra', fontPreset: 'heritage-serif' },
  { name: 'Savitribai Phule Pune University', city: 'Pune, Maharashtra', fontPreset: 'heritage-serif' },
  { name: 'Christ University', city: 'Bengaluru, Karnataka', fontPreset: 'heritage-serif' },
  { name: 'SRM Institute of Science & Technology', city: 'Chennai, Tamil Nadu', fontPreset: 'condensed-modern' },
  { name: 'Vellore Institute of Technology', city: 'Vellore, Tamil Nadu', fontPreset: 'clean-sans' },
  { name: 'Symbiosis International University', city: 'Pune, Maharashtra', fontPreset: 'condensed-modern' },
  { name: 'NMIMS University', city: 'Mumbai, Maharashtra', fontPreset: 'condensed-modern' },
];

const HERITAGE_KEYWORDS = [
  'university of ',
  'panjab',
  'punjabi',
  'guru nanak',
  'banaras',
  'aligarh',
  'jamia',
  'jawaharlal',
  'jnu',
  'bhu',
  'amu',
  'du ',
  'kurukshetra',
  'maharshi dayanand',
  'mdu',
  'chaudhary',
  'lucknow',
  'allahabad',
  'himachal',
  'garhwal',
  'kumaun',
  'kashmir',
  'jammu',
  'central university',
  'state university',
  'agricultural',
  'ambedkar',
  'avadh',
  'shahu ji',
  'ashoka',
  'jindal',
  'sanskrit',
  'hindu university',
];

const TECHNICAL_KEYWORDS = [
  'iit',
  'nit',
  'iiit',
  'iim',
  'institute of technology',
  'institute of engineering',
  'technological',
  'science & technology',
  'science and technology',
  'thapar',
  'dtu',
  'nsut',
  'pec',
  'sliet',
  'upes',
  'bits',
  'vit',
  'engineering',
  'polytechnic',
  'doon university',
  'indraprastha',
  'shiv nadar',
];

const CONDENSED_KEYWORDS = [
  'cgc',
  'chandigarh university',
  'lovely professional',
  'lpu',
  'amity',
  'chitkara',
  'sharda',
  'galgotias',
  'bennett',
  'rayat bahra',
  'graphic era',
  'shoolini',
  'manav rachna',
  'global university',
  'parul',
  'srm',
];

/**
 * Automatically infer the most fitting institutional font preset for any
 * university name — either by exact directory match or keyword analysis.
 */
export function resolveUniversityFontPreset(
  universityName: string
): UniversityFontPreset {
  const normalized = universityName.trim().toLowerCase();
  if (!normalized) {
    return UNIVERSITY_FONT_PRESETS['condensed-modern'];
  }

  const exactMatch = NORTH_ZONE_UNIVERSITIES.find(
    (entry) => entry.name.toLowerCase() === normalized
  );
  if (exactMatch) {
    return UNIVERSITY_FONT_PRESETS[exactMatch.fontPreset];
  }

  if (CONDENSED_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return UNIVERSITY_FONT_PRESETS['condensed-modern'];
  }

  if (TECHNICAL_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return UNIVERSITY_FONT_PRESETS['clean-sans'];
  }

  if (HERITAGE_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return UNIVERSITY_FONT_PRESETS['heritage-serif'];
  }

  // Fallback: crisp modern institutional sans-serif
  return UNIVERSITY_FONT_PRESETS['clean-sans'];
}
