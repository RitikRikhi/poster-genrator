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
 * university wordmarks.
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
 * Comprehensive directory covering North India universities across Punjab,
 * Chandigarh, Haryana, Himachal Pradesh, Uttarakhand, Delhi NCR, Uttar Pradesh,
 * Jammu & Kashmir, Ladakh, and Rajasthan (Central, State, Deemed, Private,
 * IIT, NIT, IIIT, IIM, AIIMS, NLU, Agricultural, Health, and Technical).
 */
export const NORTH_ZONE_UNIVERSITIES: readonly UniversityEntry[] = [
  // Host First
  { name: 'CGC University, Mohali', city: 'Mohali, Punjab', fontPreset: 'condensed-modern' },

  // Chandigarh (UT)
  { name: 'Panjab University, Chandigarh', city: 'Chandigarh', fontPreset: 'heritage-serif' },
  { name: 'PEC University of Technology', city: 'Chandigarh', fontPreset: 'clean-sans' },
  { name: 'Post Graduate Institute of Medical Education & Research', city: 'Chandigarh', fontPreset: 'heritage-serif' },
  { name: 'Punjab Engineering College', city: 'Chandigarh', fontPreset: 'clean-sans' },

  // Punjab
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
  { name: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar', city: 'Jalandhar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Ropar', city: 'Rupnagar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Science Education and Research Mohali', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Amritsar', city: 'Amritsar, Punjab', fontPreset: 'clean-sans' },
  { name: 'National Institute of Pharmaceutical Education & Research Mohali', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'AIIMS Bathinda', city: 'Bathinda, Punjab', fontPreset: 'clean-sans' },
  { name: 'Guru Angad Dev Veterinary & Animal Sciences University', city: 'Ludhiana, Punjab', fontPreset: 'heritage-serif' },
  { name: 'I. K. Gujral Punjab Technical University', city: 'Kapurthala, Punjab', fontPreset: 'clean-sans' },
  { name: 'Maharaja Ranjit Singh Punjab Technical University', city: 'Bathinda, Punjab', fontPreset: 'clean-sans' },
  { name: 'Baba Farid University of Health Sciences', city: 'Faridkot, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Rajiv Gandhi National University of Law', city: 'Patiala, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Guru Ravidas Ayurved University', city: 'Hoshiarpur, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Jagat Guru Nanak Dev Punjab State Open University', city: 'Patiala, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Maharaja Bhupinder Singh Punjab Sports University', city: 'Patiala, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Sri Guru Granth Sahib World University', city: 'Fatehgarh Sahib, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Adesh University', city: 'Bathinda, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Akal University', city: 'Talwandi Sabo, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Amity University Punjab', city: 'Mohali, Punjab', fontPreset: 'condensed-modern' },
  { name: 'CT University', city: 'Ludhiana, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Desh Bhagat University', city: 'Mandi Gobindgarh, Punjab', fontPreset: 'condensed-modern' },
  { name: 'GNA University', city: 'Phagwara, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Guru Kashi University', city: 'Talwandi Sabo, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Lamrin Tech Skills University', city: 'Ropar, Punjab', fontPreset: 'clean-sans' },
  { name: 'Plaksha University', city: 'Mohali, Punjab', fontPreset: 'clean-sans' },
  { name: 'RIMT University', city: 'Mandi Gobindgarh, Punjab', fontPreset: 'condensed-modern' },
  { name: 'Sant Baba Bhag Singh University', city: 'Jalandhar, Punjab', fontPreset: 'heritage-serif' },
  { name: 'Sri Guru Ram Das University of Health Sciences', city: 'Amritsar, Punjab', fontPreset: 'heritage-serif' },

  // Delhi (NCT)
  { name: 'University of Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Jawaharlal Nehru University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Jamia Millia Islamia', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Guru Gobind Singh Indraprastha University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Delhi Technological University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Netaji Subhas University of Technology', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Indraprastha Institute of Information Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Indira Gandhi Delhi Technical University for Women', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'AIIMS New Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Dr. B. R. Ambedkar University Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'National Law University, Delhi', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Jamia Hamdard University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'South Asian University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Indira Gandhi National Open University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Delhi Skill and Entrepreneurship University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Delhi Pharmaceutical Sciences and Research University', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Delhi Sports University', city: 'New Delhi', fontPreset: 'condensed-modern' },
  { name: 'Delhi Teachers University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Shri Lal Bahadur Shastri National Sanskrit University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Central Sanskrit University', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'Indian Agricultural Research Institute', city: 'New Delhi', fontPreset: 'heritage-serif' },
  { name: 'National Institute of Fashion Technology Delhi', city: 'New Delhi', fontPreset: 'condensed-modern' },
  { name: 'School of Planning and Architecture Delhi', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'TERI School of Advanced Studies', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Foreign Trade', city: 'New Delhi', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Mass Communication', city: 'New Delhi', fontPreset: 'condensed-modern' },
  { name: 'National Museum Institute', city: 'New Delhi', fontPreset: 'heritage-serif' },

  // Haryana
  { name: 'Kurukshetra University', city: 'Kurukshetra, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Maharshi Dayanand University, Rohtak', city: 'Rohtak, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Central University of Haryana', city: 'Mahendergarh, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Charan Singh Haryana Agricultural University', city: 'Hisar, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Guru Jambheshwar University of Science & Technology', city: 'Hisar, Haryana', fontPreset: 'clean-sans' },
  { name: 'Deenbandhu Chhotu Ram University of Science & Technology', city: 'Murthal, Haryana', fontPreset: 'clean-sans' },
  { name: 'J. C. Bose University of Science & Technology, YMCA', city: 'Faridabad, Haryana', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Kurukshetra', city: 'Kurukshetra, Haryana', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Rohtak', city: 'Rohtak, Haryana', fontPreset: 'clean-sans' },
  { name: 'Chaudhary Devi Lal University', city: 'Sirsa, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Ranbir Singh University', city: 'Jind, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Bansi Lal University', city: 'Bhiwani, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Indira Gandhi University, Meerpur', city: 'Rewari, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Bhagat Phool Singh Mahila Vishwavidyalaya', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Gurugram University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'Lala Lajpat Rai University of Veterinary & Animal Sciences', city: 'Hisar, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Pt. Bhagwat Dayal Sharma University of Health Sciences', city: 'Rohtak, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Shri Krishna AYUSH University', city: 'Kurukshetra, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Shri Vishwakarma Skill University', city: 'Palwal, Haryana', fontPreset: 'clean-sans' },
  { name: 'Dr. B. R. Ambedkar National Law University, Sonipat', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Maharana Pratap Horticultural University', city: 'Karnal, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Dada Lakhmi Chand State University of Performing & Visual Arts', city: 'Rohtak, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Ashoka University', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'O. P. Jindal Global University', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Amity University Gurugram', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'BML Munjal University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'GD Goenka University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'K. R. Mangalam University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'SGT University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'NorthCap University', city: 'Gurugram, Haryana', fontPreset: 'clean-sans' },
  { name: 'Sushant University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'IILM University, Gurugram', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Manav Rachna University', city: 'Faridabad, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Manav Rachna International Institute of Research & Studies', city: 'Faridabad, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Lingaya’s Vidyapeeth', city: 'Faridabad, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Maharishi Markandeshwar University, Mullana', city: 'Ambala, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Maharishi Markandeshwar University, Sadopur', city: 'Ambala, Haryana', fontPreset: 'condensed-modern' },
  { name: 'SRM University Delhi-NCR', city: 'Sonipat, Haryana', fontPreset: 'condensed-modern' },
  { name: 'World University of Design', city: 'Sonipat, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Baba Mastnath University', city: 'Rohtak, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Geeta University', city: 'Panipat, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Jagan Nath University, NCR', city: 'Jhajjar, Haryana', fontPreset: 'condensed-modern' },
  { name: 'PDM University', city: 'Bahadurgarh, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Rishihood University', city: 'Sonipat, Haryana', fontPreset: 'heritage-serif' },
  { name: 'Starex University', city: 'Gurugram, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Om Sterling Global University', city: 'Hisar, Haryana', fontPreset: 'condensed-modern' },
  { name: 'NIILM University', city: 'Kaithal, Haryana', fontPreset: 'condensed-modern' },
  { name: 'Al-Falah University', city: 'Faridabad, Haryana', fontPreset: 'heritage-serif' },

  // Himachal Pradesh
  { name: 'Himachal Pradesh University, Shimla', city: 'Shimla, HP', fontPreset: 'heritage-serif' },
  { name: 'Central University of Himachal Pradesh', city: 'Dharamshala, HP', fontPreset: 'heritage-serif' },
  { name: 'Indian Institute of Technology Mandi', city: 'Mandi, HP', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Hamirpur', city: 'Hamirpur, HP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Sirmaur', city: 'Sirmaur, HP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Information Technology Una', city: 'Una, HP', fontPreset: 'clean-sans' },
  { name: 'AIIMS Bilaspur', city: 'Bilaspur, HP', fontPreset: 'clean-sans' },
  { name: 'Chaudhary Sarwan Kumar Himachal Pradesh Krishi Vishvavidyalaya', city: 'Palampur, HP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Y. S. Parmar University of Horticulture & Forestry', city: 'Solan, HP', fontPreset: 'heritage-serif' },
  { name: 'Himachal Pradesh Technical University', city: 'Hamirpur, HP', fontPreset: 'clean-sans' },
  { name: 'Himachal Pradesh National Law University', city: 'Shimla, HP', fontPreset: 'heritage-serif' },
  { name: 'Atal Medical and Research University', city: 'Mandi, HP', fontPreset: 'heritage-serif' },
  { name: 'Sardar Patel University, Mandi', city: 'Mandi, HP', fontPreset: 'heritage-serif' },
  { name: 'Shoolini University', city: 'Solan, HP', fontPreset: 'condensed-modern' },
  { name: 'Chitkara University, Himachal Pradesh', city: 'Baddi, HP', fontPreset: 'condensed-modern' },
  { name: 'Bahra University', city: 'Waknaghat, HP', fontPreset: 'condensed-modern' },
  { name: 'Jaypee University of Information Technology', city: 'Solan, HP', fontPreset: 'clean-sans' },
  { name: 'Baddi University of Emerging Sciences & Technology', city: 'Baddi, HP', fontPreset: 'clean-sans' },
  { name: 'Maharaja Agrasen University', city: 'Baddi, HP', fontPreset: 'condensed-modern' },
  { name: 'Eternal University', city: 'Baru Sahib, HP', fontPreset: 'heritage-serif' },
  { name: 'Arni University', city: 'Kangra, HP', fontPreset: 'condensed-modern' },
  { name: 'Abhilashi University', city: 'Mandi, HP', fontPreset: 'condensed-modern' },
  { name: 'Career Point University, Hamirpur', city: 'Hamirpur, HP', fontPreset: 'condensed-modern' },
  { name: 'IEC University', city: 'Baddi, HP', fontPreset: 'condensed-modern' },
  { name: 'Maharishi Markandeshwar University, Solan', city: 'Solan, HP', fontPreset: 'condensed-modern' },
  { name: 'Manav Bharti University', city: 'Solan, HP', fontPreset: 'condensed-modern' },
  { name: 'AP Goyal Shimla University', city: 'Shimla, HP', fontPreset: 'condensed-modern' },
  { name: 'Indus International University', city: 'Una, HP', fontPreset: 'condensed-modern' },
  { name: 'Sri Sai University', city: 'Palampur, HP', fontPreset: 'condensed-modern' },

  // Uttarakhand
  { name: 'Indian Institute of Technology Roorkee', city: 'Roorkee, UK', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Uttarakhand', city: 'Srinagar, UK', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Kashipur', city: 'Kashipur, UK', fontPreset: 'clean-sans' },
  { name: 'AIIMS Rishikesh', city: 'Rishikesh, UK', fontPreset: 'clean-sans' },
  { name: 'Hemvati Nandan Bahuguna Garhwal University', city: 'Srinagar, UK', fontPreset: 'heritage-serif' },
  { name: 'Kumaun University', city: 'Nainital, UK', fontPreset: 'heritage-serif' },
  { name: 'Soban Singh Jeena University', city: 'Almora, UK', fontPreset: 'heritage-serif' },
  { name: 'Sri Dev Suman Uttarakhand University', city: 'Tehri Garhwal, UK', fontPreset: 'heritage-serif' },
  { name: 'Doon University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'Govind Ballabh Pant University of Agriculture & Technology', city: 'Pantnagar, UK', fontPreset: 'heritage-serif' },
  { name: 'Veer Madho Singh Bhandari Uttarakhand Technical University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'Uttarakhand Ayurved University', city: 'Dehradun, UK', fontPreset: 'heritage-serif' },
  { name: 'Uttarakhand Open University', city: 'Haldwani, UK', fontPreset: 'heritage-serif' },
  { name: 'Uttarakhand Sanskrit University', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'HNB Uttarakhand Medical Education University', city: 'Dehradun, UK', fontPreset: 'heritage-serif' },
  { name: 'Forest Research Institute University', city: 'Dehradun, UK', fontPreset: 'heritage-serif' },
  { name: 'Gurukula Kangri (Deemed to be University)', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'Dev Sanskriti Vishwavidyalaya', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'Graphic Era University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'Graphic Era Hill University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'UPES, Dehradun', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'DIT University', city: 'Dehradun, UK', fontPreset: 'clean-sans' },
  { name: 'Uttaranchal University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'Quantum University', city: 'Roorkee, UK', fontPreset: 'condensed-modern' },
  { name: 'Swami Rama Himalayan University', city: 'Dehradun, UK', fontPreset: 'heritage-serif' },
  { name: 'Patanjali University', city: 'Haridwar, UK', fontPreset: 'heritage-serif' },
  { name: 'IMS Unison University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'ICFAI University, Dehradun', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'Himgiri Zee University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'Dev Bhoomi Uttarakhand University', city: 'Dehradun, UK', fontPreset: 'condensed-modern' },
  { name: 'Sardar Bhagwan Singh University', city: 'Dehradun, UK', fontPreset: 'heritage-serif' },
  { name: 'Motherhood University', city: 'Roorkee, UK', fontPreset: 'condensed-modern' },
  { name: 'Surajmal University', city: 'Kichha, UK', fontPreset: 'condensed-modern' },

  // Uttar Pradesh
  { name: 'Banaras Hindu University', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Aligarh Muslim University', city: 'Aligarh, UP', fontPreset: 'heritage-serif' },
  { name: 'University of Lucknow', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'University of Allahabad', city: 'Prayagraj, UP', fontPreset: 'heritage-serif' },
  { name: 'Chaudhary Charan Singh University, Meerut', city: 'Meerut, UP', fontPreset: 'heritage-serif' },
  { name: 'Babasaheb Bhimrao Ambedkar University', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Rammanohar Lohia Avadh University', city: 'Ayodhya, UP', fontPreset: 'heritage-serif' },
  { name: 'Chhatrapati Shahu Ji Maharaj University', city: 'Kanpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Indian Institute of Technology Kanpur', city: 'Kanpur, UP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology (BHU) Varanasi', city: 'Varanasi, UP', fontPreset: 'clean-sans' },
  { name: 'Motilal Nehru National Institute of Technology Allahabad', city: 'Prayagraj, UP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Information Technology Allahabad', city: 'Prayagraj, UP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Information Technology Lucknow', city: 'Lucknow, UP', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Lucknow', city: 'Lucknow, UP', fontPreset: 'clean-sans' },
  { name: 'Dr. A. P. J. Abdul Kalam Technical University', city: 'Lucknow, UP', fontPreset: 'clean-sans' },
  { name: 'Madan Mohan Malaviya University of Technology', city: 'Gorakhpur, UP', fontPreset: 'clean-sans' },
  { name: 'Harcourt Butler Technical University', city: 'Kanpur, UP', fontPreset: 'clean-sans' },
  { name: 'Deen Dayal Upadhyaya Gorakhpur University', city: 'Gorakhpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Bundelkhand University', city: 'Jhansi, UP', fontPreset: 'heritage-serif' },
  { name: 'M. J. P. Rohilkhand University', city: 'Bareilly, UP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Bhimrao Ambedkar University, Agra', city: 'Agra, UP', fontPreset: 'heritage-serif' },
  { name: 'Dayalbagh Educational Institute', city: 'Agra, UP', fontPreset: 'heritage-serif' },
  { name: 'Mahatma Gandhi Kashi Vidyapith', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Sampurnanand Sanskrit Vishwavidyalaya', city: 'Varanasi, UP', fontPreset: 'heritage-serif' },
  { name: 'Veer Bahadur Singh Purvanchal University', city: 'Jaunpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Prof. Rajendra Singh (Rajju Bhaiya) University', city: 'Prayagraj, UP', fontPreset: 'heritage-serif' },
  { name: 'Raja Mahendra Pratap Singh State University', city: 'Aligarh, UP', fontPreset: 'heritage-serif' },
  { name: 'Maa Shakumbhari University', city: 'Saharanpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Siddharth University', city: 'Kapilvastu, UP', fontPreset: 'heritage-serif' },
  { name: 'Jananayak Chandrashekhar University', city: 'Ballia, UP', fontPreset: 'heritage-serif' },
  { name: 'Khwaja Moinuddin Chishti Language University', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'Dr. Ram Manohar Lohiya National Law University', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'King George’s Medical University', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'Gautam Buddha University', city: 'Greater Noida, UP', fontPreset: 'clean-sans' },
  { name: 'Amity University, Noida', city: 'Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Sharda University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Bennett University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Galgotias University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Shiv Nadar University', city: 'Greater Noida, UP', fontPreset: 'clean-sans' },
  { name: 'Jaypee Institute of Information Technology', city: 'Noida, UP', fontPreset: 'clean-sans' },
  { name: 'Noida International University', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'IILM University, Greater Noida', city: 'Greater Noida, UP', fontPreset: 'condensed-modern' },
  { name: 'Integral University', city: 'Lucknow, UP', fontPreset: 'condensed-modern' },
  { name: 'Babu Banarasi Das University', city: 'Lucknow, UP', fontPreset: 'condensed-modern' },
  { name: 'Amity University Lucknow', city: 'Lucknow, UP', fontPreset: 'condensed-modern' },
  { name: 'GLA University', city: 'Mathura, UP', fontPreset: 'condensed-modern' },
  { name: 'Teerthanker Mahaveer University', city: 'Moradabad, UP', fontPreset: 'condensed-modern' },
  { name: 'Invertis University', city: 'Bareilly, UP', fontPreset: 'condensed-modern' },
  { name: 'IFTM University', city: 'Moradabad, UP', fontPreset: 'condensed-modern' },
  { name: 'Mangalayatan University', city: 'Aligarh, UP', fontPreset: 'condensed-modern' },
  { name: 'Sanskriti University', city: 'Mathura, UP', fontPreset: 'condensed-modern' },
  { name: 'Subharti University (Swami Vivekanand Subharti)', city: 'Meerut, UP', fontPreset: 'condensed-modern' },
  { name: 'Shobhit University', city: 'Meerut, UP', fontPreset: 'condensed-modern' },
  { name: 'IIMT University', city: 'Meerut, UP', fontPreset: 'condensed-modern' },
  { name: 'Chandra Shekhar Azad University of Agriculture & Technology', city: 'Kanpur, UP', fontPreset: 'heritage-serif' },
  { name: 'Sardar Vallabhbhai Patel University of Agriculture & Technology', city: 'Meerut, UP', fontPreset: 'heritage-serif' },
  { name: 'Sam Higginbottom University of Agriculture, Technology & Sciences', city: 'Prayagraj, UP', fontPreset: 'heritage-serif' },
  { name: 'Bhatkhande Sanskriti Vishwavidyalaya', city: 'Lucknow, UP', fontPreset: 'heritage-serif' },
  { name: 'Rani Lakshmi Bai Central Agricultural University', city: 'Jhansi, UP', fontPreset: 'heritage-serif' },
  { name: 'Rajiv Gandhi Institute of Petroleum Technology', city: 'Amethi, UP', fontPreset: 'clean-sans' },

  // Jammu & Kashmir and Ladakh
  { name: 'University of Kashmir', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Central University of Kashmir', city: 'Ganderbal, J&K', fontPreset: 'heritage-serif' },
  { name: 'Central University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Shri Mata Vaishno Devi University', city: 'Katra, J&K', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Technology Jammu', city: 'Jammu, J&K', fontPreset: 'clean-sans' },
  { name: 'National Institute of Technology Srinagar', city: 'Srinagar, J&K', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Jammu', city: 'Jammu, J&K', fontPreset: 'clean-sans' },
  { name: 'AIIMS Jammu', city: 'Jammu, J&K', fontPreset: 'clean-sans' },
  { name: 'Cluster University of Srinagar', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'Cluster University of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'Baba Ghulam Shah Badshah University', city: 'Rajouri, J&K', fontPreset: 'heritage-serif' },
  { name: 'Islamic University of Science & Technology', city: 'Awantipora, J&K', fontPreset: 'clean-sans' },
  { name: 'Sher-e-Kashmir University of Agricultural Sciences & Technology of Kashmir', city: 'Srinagar, J&K', fontPreset: 'heritage-serif' },
  { name: 'Sher-e-Kashmir University of Agricultural Sciences & Technology of Jammu', city: 'Jammu, J&K', fontPreset: 'heritage-serif' },
  { name: 'University of Ladakh', city: 'Leh, Ladakh', fontPreset: 'heritage-serif' },

  // Rajasthan (North-West Region)
  { name: 'University of Rajasthan', city: 'Jaipur, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Central University of Rajasthan', city: 'Ajmer, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Indian Institute of Technology Jodhpur', city: 'Jodhpur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Malaviya National Institute of Technology Jaipur', city: 'Jaipur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Indian Institute of Management Udaipur', city: 'Udaipur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'AIIMS Jodhpur', city: 'Jodhpur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'BITS Pilani', city: 'Pilani, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'National Law University, Jodhpur', city: 'Jodhpur, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Banasthali Vidyapith', city: 'Tonk, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Manipal University Jaipur', city: 'Jaipur, Rajasthan', fontPreset: 'condensed-modern' },
  { name: 'LNM Institute of Information Technology', city: 'Jaipur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Mohanlal Sukhadia University', city: 'Udaipur, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Jai Narain Vyas University', city: 'Jodhpur, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Maharshi Dayanand Saraswati University', city: 'Ajmer, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Maharaja Ganga Singh University', city: 'Bikaner, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'University of Kota', city: 'Kota, Rajasthan', fontPreset: 'heritage-serif' },
  { name: 'Rajasthan Technical University', city: 'Kota, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Amity University Jaipur', city: 'Jaipur, Rajasthan', fontPreset: 'condensed-modern' },
  { name: 'JECRC University', city: 'Jaipur, Rajasthan', fontPreset: 'condensed-modern' },
  { name: 'Poornima University', city: 'Jaipur, Rajasthan', fontPreset: 'condensed-modern' },
  { name: 'JK Lakshmipat University', city: 'Jaipur, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'NIIT University', city: 'Neemrana, Rajasthan', fontPreset: 'clean-sans' },
  { name: 'Mody University of Science & Technology', city: 'Lakshmangarh, Rajasthan', fontPreset: 'heritage-serif' },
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
  'ayurved',
  'horticulture',
  'veterinary',
  'law university',
  'open university',
  'rajasthan',
];

const TECHNICAL_KEYWORDS = [
  'iit',
  'nit',
  'iiit',
  'iim',
  'aiims',
  'iiser',
  'niper',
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
  'plaksha',
  'dit university',
  'bml munjal',
  'niit',
  'lnmiit',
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
  'jecrc',
  'poornima',
  'manipal',
  'sgt',
  'gd goenka',
  'gla',
  'integral',
  'uttaranchal',
  'quantum',
  'geeta',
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

  return UNIVERSITY_FONT_PRESETS['clean-sans'];
}
