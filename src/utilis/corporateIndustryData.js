import { rateText } from '@/utilis/groupVehicleRates';
// Corporate Industry Data
// SEO-optimized content for industry-specific corporate transportation pages

export const corporateIndustries = {
  'it-companies': {
    id: 'it-companies',
    slug: 'it-companies',
    name: 'IT Companies',
    title: 'Corporate Cab Service for IT Companies',
    metaTitle: 'Corporate Cab Service for IT Companies | Tech Park Transport',
    metaDescription: 'Specialized corporate transportation for IT companies. Tech park shuttles, shift-based transport, employee pickup-drop. Serving Gurgaon, Noida, Jaipur IT hubs.',
    heroImage: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500',
    tagline: 'Powering IT Workforce Mobility',
    subtitle: 'Trusted by Tech Parks Across North India',
    description: 'Triveni Cabs™ provides specialized corporate transportation solutions for IT companies, software firms, and tech startups. We understand the unique challenges of tech workforce mobility - multiple shift timings, flexible work schedules, and the need for reliable, trackable transportation.',

    challenges: [
      {
        title: 'Multiple Shift Timings',
        description: 'IT companies operate on various shift schedules - morning, afternoon, and night batches',
        solution: 'We handle multiple login/logout times with precision routing'
      },
      {
        title: 'Work From Office Days',
        description: 'Hybrid work means unpredictable office attendance',
        solution: 'Flexible booking system that adapts to daily requirements'
      },
      {
        title: 'Night Shift Safety',
        description: 'Late-night operations need secure transportation',
        solution: 'GPS-tracked vehicles, verified drivers, women safety protocols'
      },
      {
        title: 'Project Ramp-ups',
        description: 'Sudden increase in workforce during project peaks',
        solution: 'Scalable fleet that grows with your requirements'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', areas: 'All tech parks, business districts & corporate hubs - Gurgaon, Noida, Faridabad, Ghaziabad' },
      { city: 'Jaipur', areas: 'Complete city coverage - All IT parks, SEZs, industrial areas & corporate locations' },
      { city: 'Chandigarh', areas: 'Tricity coverage - Chandigarh, Mohali, Panchkula & surrounding areas' },
      { city: 'Dehradun', areas: 'Full city coverage - IT hub, industrial areas & all business locations' },
      { city: 'Agra', areas: 'Complete Agra coverage - All business districts & corporate areas' }
    ],

    features: [
      { icon: '📱', title: 'Employee App', description: 'Track rides, book on-demand, raise concerns' },
      { icon: '📍', title: 'Real-time GPS', description: 'Live tracking for employees and admin' },
      { icon: '📊', title: 'MIS Reports', description: 'Detailed monthly reports for expense management' },
      { icon: '🔄', title: 'Roster Integration', description: 'Sync with your HR systems' },
      { icon: '👨‍💼', title: 'Account Manager', description: 'Dedicated point of contact' },
      { icon: '🚗', title: 'Backup Guarantee', description: 'Replacement vehicle within 30 minutes' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Individual executives, leads', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Small teams, managers', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Client visits, offshore team pickups', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Team transport', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Large team shuttles', price: '₹55-85/km' }
    ],

    pricing: [
      { model: 'Per Trip', description: 'Pay per pickup/drop', ideal: 'Small teams, variable attendance' },
      { model: 'Monthly Package', description: 'Fixed monthly rate', ideal: 'Regular daily transport' },
      { model: 'Annual Contract', description: 'Best rates, committed volume', ideal: 'Large enterprises' }
    ],

    faqs: [
      {
        question: 'Do you handle multiple shift timings for IT companies?',
        answer: 'Yes, we specialize in managing multiple shift timings. Whether you have 2 shifts or 5 different login times, our routing system optimizes pickups for each batch efficiently.'
      },
      {
        question: 'Can you scale up quickly during project ramp-ups?',
        answer: 'Absolutely. With a fleet from 4 to 56 seats in our fleet, we can quickly scale up your transport capacity within 24-48 hours notice for project requirements.'
      },
      {
        question: 'Do you provide GPS tracking for employee safety?',
        answer: 'Yes, all our vehicles are GPS-enabled. Both employees and administrators can track vehicles in real-time. We also have SOS features for emergencies.'
      },
      {
        question: 'How do you handle hybrid work scenarios?',
        answer: 'We offer flexible booking where daily rosters can be updated by 6 PM previous day. This helps manage Work From Office days without paying for unutilized capacity.'
      }
    ],

    keywords: ['IT company cab service', 'tech park transport', 'software company employee transport', 'IT park shuttle service', 'corporate cab for IT companies']
  },

  'bpo-call-centers': {
    id: 'bpo-call-centers',
    slug: 'bpo-call-centers',
    name: 'BPO & Call Centers',
    title: 'Corporate Cab Service for BPO & Call Centers',
    metaTitle: 'BPO Cab Service | Call Center Transport | Night Shift Cabs',
    metaDescription: '24/7 corporate transport for BPO and call centers. Night shift cabs, women safety protocols, rotational shift coverage. Gurgaon, Noida, Jaipur. Call 7668570551.',
    heroImage: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    icon: '🎧',
    color: 'from-purple-500 to-pink-500',
    tagline: '24/7 Transport for Round-the-Clock Operations',
    subtitle: 'Trusted by Leading BPOs for Night Shift Safety',
    description: 'BPO and call center operations never stop, and neither does our service. Triveni Cabs™ specializes in providing safe, reliable transportation for the BPO industry with special focus on night shift operations, women employee safety, and rotational shift management.',

    challenges: [
      {
        title: 'Night Shift Operations',
        description: 'Late night and early morning shifts need reliable transport',
        solution: '24/7 operations with dedicated night shift fleet'
      },
      {
        title: 'Women Employee Safety',
        description: 'Safety is paramount for female employees during odd hours',
        solution: 'Women safety protocols, verified drivers, live tracking, guard service'
      },
      {
        title: 'Rotational Shifts',
        description: 'Multiple shift patterns that change weekly',
        solution: 'Flexible roster management with daily updates'
      },
      {
        title: 'Last-Minute Extensions',
        description: 'Overtime and extended shifts happen frequently',
        solution: 'On-demand booking for unplanned requirements'
      }
    ],

    safetyFeatures: [
      { icon: '👮', title: 'Verified Drivers', description: 'Police verification and background checks for all drivers' },
      { icon: '📍', title: 'Live GPS Tracking', description: 'Real-time location visible to employees, managers, and family' },
      { icon: '🆘', title: 'SOS Button', description: 'Emergency alert system in all vehicles' },
      { icon: '👩', title: 'Women Safety Protocol', description: 'Female guards for night drops, well-lit drop points' },
      { icon: '📞', title: '24/7 Control Room', description: 'Round-the-clock monitoring and support' },
      { icon: '🔒', title: 'No Unauthorized Stops', description: 'Route lock ensures direct travel only' }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete NCR coverage - Gurgaon, Noida, Faridabad, Ghaziabad & all BPO locations' },
      { city: 'Jaipur', coverage: 'Full city coverage - All BPO clusters, IT parks & business areas' },
      { city: 'Chandigarh', coverage: 'Tricity coverage - Chandigarh, Mohali, Panchkula & surrounding areas' },
      { city: 'Dehradun', coverage: 'Complete Dehradun coverage - All business & industrial locations' },
      { city: 'Agra', coverage: 'Full Agra coverage - All commercial & corporate areas' }
    ],

    features: [
      { icon: '🌙', title: 'Night Shift Specialist', description: 'Dedicated fleet for night operations' },
      { icon: '🔄', title: 'Shift Rotation Support', description: 'Handle weekly shift changes seamlessly' },
      { icon: '⏰', title: 'Overtime Coverage', description: 'On-demand vehicles for extended shifts' },
      { icon: '📱', title: 'Employee App', description: 'Track your ride, share location with family' },
      { icon: '👨‍💼', title: '24/7 Support', description: 'Human support available round the clock' },
      { icon: '🚗', title: 'Backup Vehicle', description: 'Replacement within 30 minutes' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Team leads, individual drops', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Small groups, managers', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Client audits, management visits', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Team transport', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Large shift batches', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'How do you ensure safety for women employees during night shifts?',
        answer: 'We follow strict women safety protocols including verified drivers only, live GPS tracking shareable with family, female guards for late-night drops, well-lit drop points, SOS emergency button, and 24/7 control room monitoring.'
      },
      {
        question: 'Can you handle last-minute overtime requests?',
        answer: 'Yes, we have a dedicated on-demand fleet for overtime and extended shifts. Just inform us 2 hours in advance, and we\'ll arrange transport for your extended shift employees.'
      },
      {
        question: 'How do you manage rotational shift changes?',
        answer: 'Our system allows daily roster updates. You can update the next day\'s roster by 6 PM, and our routing team will optimize pickups accordingly for any shift rotation.'
      },
      {
        question: 'Do you operate during festivals and holidays?',
        answer: 'Yes, we operate 365 days a year, 24/7. BPO operations don\'t stop on holidays, and neither do we. We ensure full coverage during festivals with advance planning.'
      }
    ],

    keywords: ['BPO cab service', 'call center transport', 'night shift cab', 'BPO employee transport', '24/7 cab service', 'women safety cab']
  },

  'pharma-companies': {
    id: 'pharma-companies',
    slug: 'pharma-companies',
    name: 'Pharma & Healthcare',
    title: 'Corporate Transport for Pharma & Healthcare Companies',
    metaTitle: 'Pharma Company Transport | Healthcare Employee Cab',
    metaDescription: 'Reliable corporate transport for pharmaceutical and healthcare companies. Industrial area connectivity, shift-based operations, clean vehicles. Call 7668570551.',
    heroImage: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg',
    icon: '💊',
    color: 'from-green-500 to-teal-500',
    tagline: 'Reliable Transport for Pharma Excellence',
    subtitle: 'Connecting Pharmaceutical Hubs Across North India',
    description: 'The pharmaceutical industry demands precision and reliability in every operation, including employee transportation. Triveni Cabs™ provides specialized transport solutions for pharma companies, healthcare facilities, and medical device manufacturers with focus on punctuality and hygiene.',

    challenges: [
      {
        title: 'Industrial Area Connectivity',
        description: 'Pharma plants are often in remote industrial areas',
        solution: 'Extensive coverage of all major pharma industrial zones'
      },
      {
        title: 'Strict Shift Timings',
        description: 'Manufacturing shifts have zero tolerance for delays',
        solution: 'Punctuality-focused routing with buffer time'
      },
      {
        title: 'Clean Vehicle Standards',
        description: 'Pharma employees expect hygiene standards',
        solution: 'Daily sanitized, clean vehicles with hygiene protocols'
      },
      {
        title: 'Multiple Plant Locations',
        description: 'Companies have multiple manufacturing sites',
        solution: 'Inter-plant connectivity and multi-location coverage'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete NCR coverage - All pharma hubs, industrial areas including Manesar, Bawal, Greater Noida' },
      { city: 'Jaipur', coverage: 'Full coverage - RIICO areas, pharma clusters, healthcare facilities & all industrial zones' },
      { city: 'Chandigarh', coverage: 'Tricity & surrounding - Baddi, Nalagarh connectivity available' },
      { city: 'Dehradun', coverage: 'Full coverage - Selaqui, SIDCUL Haridwar, Pantnagar & all industrial areas' },
      { city: 'Agra', coverage: 'Complete coverage - All industrial estates & manufacturing zones' }
    ],

    features: [
      { icon: '🧹', title: 'Clean Vehicles', description: 'Daily sanitized, hygiene-maintained fleet' },
      { icon: '⏰', title: 'Punctuality Focus', description: 'On-time arrival at factory gates' },
      { icon: '🏭', title: 'Industrial Coverage', description: 'All major pharma zones covered' },
      { icon: '🔄', title: 'Shift Management', description: 'Handle 3-shift operations smoothly' },
      { icon: '📊', title: 'Compliance Ready', description: 'Documentation for audits available' },
      { icon: '🚗', title: 'Fleet Variety', description: 'From sedans to buses for all levels' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Managers, QA executives', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Plant heads, senior staff', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'MR conferences, principal visits', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Staff transport', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Worker transport', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'Do you cover remote industrial areas where pharma plants are located?',
        answer: 'Yes, we have extensive coverage of all major pharma industrial zones including Baddi, Haridwar SIDCUL, Selaqui, Pantnagar, and other industrial areas across North India.'
      },
      {
        question: 'How do you ensure vehicle cleanliness for pharma company employees?',
        answer: 'All our vehicles undergo daily cleaning and sanitization. We maintain hygiene logs and can provide documentation for compliance purposes if required for audits.'
      },
      {
        question: 'Can you handle 3-shift manufacturing operations?',
        answer: 'Absolutely. We specialize in shift-based transport and can seamlessly manage morning, afternoon, and night shift rotations with dedicated vehicles for each batch.'
      },
      {
        question: 'Do you provide transport between multiple plant locations?',
        answer: 'Yes, we offer inter-plant shuttle services for companies with multiple manufacturing units. This includes employee transport as well as management visits between plants.'
      }
    ],

    keywords: ['pharma company transport', 'pharmaceutical plant cab', 'healthcare employee transport', 'industrial area cab service', 'Baddi transport service']
  },

  'manufacturing': {
    id: 'manufacturing',
    slug: 'manufacturing',
    name: 'Manufacturing & Industrial',
    title: 'Corporate Transport for Manufacturing Industries',
    metaTitle: 'Factory Employee Transport | Manufacturing Plant Cab Service',
    metaDescription: 'Workforce transport for manufacturing industries. Factory employee pickup-drop, 3-shift coverage, large workforce handling. Call 7668570551.',
    heroImage: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg',
    icon: '🏭',
    color: 'from-orange-500 to-red-500',
    tagline: 'Workforce Mobility for Manufacturing Excellence',
    subtitle: 'Moving India\'s Manufacturing Workforce',
    description: 'Manufacturing success depends on your workforce reaching the factory floor on time, every shift. Triveni Cabs™ provides large-scale employee transportation for manufacturing plants, handling everything from blue-collar worker transport to management commutes.',

    challenges: [
      {
        title: 'Large Workforce',
        description: 'Manufacturing units have hundreds to thousands of employees',
        solution: 'fleet from 4 to 56 seats capable of handling large-scale transport'
      },
      {
        title: '3-Shift Operations',
        description: 'Round-the-clock manufacturing requires constant transport',
        solution: 'Dedicated fleet for each shift with seamless handovers'
      },
      {
        title: 'Remote Factory Locations',
        description: 'Plants are often outside city limits',
        solution: 'Extensive rural and semi-urban coverage'
      },
      {
        title: 'Mixed Workforce',
        description: 'Workers, staff, and management have different needs',
        solution: 'Tiered transport solutions from buses to sedans'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete coverage - Manesar, Bawal, Greater Noida, Noida, all IMT & industrial areas' },
      { city: 'Jaipur', coverage: 'Full coverage - Neemrana, Bhiwadi, all RIICO areas & manufacturing zones' },
      { city: 'Chandigarh', coverage: 'Tricity & beyond - All industrial townships & manufacturing hubs' },
      { city: 'Dehradun', coverage: 'Full coverage - SIDCUL Haridwar, Pantnagar, all industrial areas' },
      { city: 'Agra', coverage: 'Complete coverage - All industrial estates & manufacturing zones' }
    ],

    features: [
      { icon: '🚌', title: 'Bus Fleet', description: '40+ buses for large workforce' },
      { icon: '🔄', title: '3-Shift Coverage', description: 'Round-the-clock operations' },
      { icon: '📍', title: 'Rural Pickups', description: 'Village and semi-urban coverage' },
      { icon: '⏰', title: 'Gate Time Adherence', description: 'Strict shift timing compliance' },
      { icon: '👷', title: 'Worker Transport', description: 'Comfortable worker commutes' },
      { icon: '📊', title: 'Headcount Reports', description: 'Daily attendance integration' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Plant managers, executives', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Senior staff, supervisors', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Client plant audits, delegations', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Staff, operators', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Workers, large teams', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'Can you handle transport for 500+ employees?',
        answer: 'Yes, we have experience managing transport for large manufacturing units with 500-2000+ employees. Our fleet of a fleet from 4 to 56 seats including 40+ buses makes large-scale operations feasible.'
      },
      {
        question: 'Do you cover rural areas for worker pickups?',
        answer: 'Yes, manufacturing workers often come from surrounding villages. We have extensive rural and semi-urban coverage to ensure all employees are picked up from their locations.'
      },
      {
        question: 'How do you ensure workers reach before shift time?',
        answer: 'We plan routes with buffer time to ensure arrival 15-30 minutes before shift. Our routing considers traffic patterns, and we have real-time tracking to monitor all vehicles.'
      },
      {
        question: 'Do you provide different vehicles for workers and management?',
        answer: 'Yes, we offer tiered transport solutions. Buses for workers, tempo travellers for supervisors/staff, and sedans/SUVs for management - all coordinated efficiently.'
      }
    ],

    keywords: ['factory transport service', 'manufacturing employee cab', 'industrial worker transport', 'plant employee pickup drop', 'Manesar cab service']
  },

  'banks-financial': {
    id: 'banks-financial',
    slug: 'banks-financial',
    name: 'Banks & Financial Services',
    title: 'Corporate Transport for Banks & Financial Institutions',
    metaTitle: 'Bank Employee Transport | BFSI Corporate Cab',
    metaDescription: 'Premium corporate transport for banks and financial services. Executive car rental, branch visit transport, professional chauffeurs. Call 7668570551.',
    heroImage: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg',
    icon: '🏦',
    color: 'from-indigo-500 to-blue-500',
    tagline: 'Premium Transport for Banking Excellence',
    subtitle: 'Serving India\'s Leading Financial Institutions',
    description: 'Banking and financial services demand the highest standards of professionalism, reliability, and discretion. Triveni Cabs™ provides premium corporate transportation for banks, NBFCs, insurance companies, and other financial institutions with focus on executive comfort and security.',

    challenges: [
      {
        title: 'Executive Standards',
        description: 'Senior bankers expect premium service',
        solution: 'Luxury fleet with professional chauffeurs'
      },
      {
        title: 'Multi-Branch Operations',
        description: 'Employees travel between multiple branches',
        solution: 'Inter-branch connectivity and branch visit transport'
      },
      {
        title: 'Client Meeting Transport',
        description: 'Transport for meeting HNI clients',
        solution: 'Premium vehicles for client-facing travel'
      },
      {
        title: 'Confidentiality',
        description: 'Banking discussions need privacy',
        solution: 'Trained drivers, confidentiality protocols'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete coverage - All bank headquarters, branches & financial districts' },
      { city: 'Jaipur', coverage: 'Full city coverage - All banking hubs, financial institutions & corporate offices' },
      { city: 'Chandigarh', coverage: 'Tricity coverage - All banking & financial service locations' },
      { city: 'Dehradun', coverage: 'Complete coverage - All branches & corporate offices' },
      { city: 'Agra', coverage: 'Full coverage - All banking & financial locations' }
    ],

    clientTypes: [
      { type: 'Public Sector Banks', examples: 'SBI, PNB, Bank of Baroda' },
      { type: 'Private Banks', examples: 'HDFC, ICICI, Axis, Kotak' },
      { type: 'Foreign Banks', examples: 'Citi, HSBC, Standard Chartered' },
      { type: 'NBFCs', examples: 'Bajaj Finance, L&T Finance' },
      { type: 'Insurance Companies', examples: 'LIC, HDFC Life, ICICI Prudential' },
      { type: 'Asset Management', examples: 'Mutual fund houses, PMS providers' }
    ],

    features: [
      { icon: '🚘', title: 'Premium Fleet', description: 'Luxury sedans and SUVs' },
      { icon: '👔', title: 'Professional Chauffeurs', description: 'Well-groomed, trained drivers' },
      { icon: '🔒', title: 'Confidentiality', description: 'Discrete service, privacy respected' },
      { icon: '🏢', title: 'Branch Connectivity', description: 'Inter-branch travel solutions' },
      { icon: '📱', title: 'Easy Booking', description: 'Quick booking for ad-hoc needs' },
      { icon: '📋', title: 'GST Compliant', description: 'Proper invoicing for accounts' }
    ],

    fleet: [
      { type: 'Premium Sedan', capacity: '4 pax', useCase: 'Executives, branch heads', price: '₹18-25/km' },
      { type: 'Luxury Sedan', capacity: '4 pax', useCase: 'CXOs, senior management', price: 'On Request' },
      { type: 'Premium SUV', capacity: '6-7 pax', useCase: 'Team visits, client meetings', price: '₹36/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Regional heads, auditor visits', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-17 pax', useCase: 'Branch team outings', price: rateText('deluxe', 12) }
    ],

    faqs: [
      {
        question: 'Do you provide premium vehicles suitable for bank executives?',
        answer: 'Yes, we have a premium fleet including Toyota Camry, Honda Accord, Innova Crysta, and on request, luxury vehicles like Mercedes and BMW for senior executives.'
      },
      {
        question: 'Can drivers maintain confidentiality during travel?',
        answer: 'Absolutely. Our drivers are trained in professional etiquette and understand the importance of confidentiality. They do not engage in conversations unless required and maintain discretion at all times.'
      },
      {
        question: 'Do you provide transport for branch visits across cities?',
        answer: 'Yes, we offer inter-branch transport within cities as well as outstation travel for branch visits, audits, and regional meetings across our 5-city network.'
      },
      {
        question: 'Can you arrange transport for visiting foreign bank executives?',
        answer: 'Yes, we provide premium meet-and-greet services for visiting executives including airport pickup with nameboard, luxury vehicle, and professional chauffeur who can communicate in English.'
      }
    ],

    keywords: ['bank employee transport', 'BFSI cab service', 'financial services transport', 'executive car for bankers', 'premium corporate cab']
  },

  'hospitals-healthcare': {
    id: 'hospitals-healthcare',
    slug: 'hospitals-healthcare',
    name: 'Hospitals & Healthcare',
    title: 'Corporate Transport for Hospitals & Healthcare',
    metaTitle: 'Hospital Staff Transport | Healthcare Employee Cab Service',
    metaDescription: 'Reliable transport for hospital staff, doctors, nurses. 24/7 shift-based operations, emergency availability, clean sanitized vehicles. Call 7668570551.',
    heroImage: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    icon: '🏥',
    color: 'from-red-500 to-pink-500',
    tagline: 'Reliable Transport for Healthcare Heroes',
    subtitle: 'Trusted by Leading Hospitals Across North India',
    description: 'Healthcare never sleeps, and neither does our transport service. Triveni Cabs™ provides specialized transportation for hospitals, clinics, diagnostic centers, and healthcare companies. We understand the critical nature of healthcare operations with 24/7 availability, sanitized vehicles, and punctual service for all shift timings.',

    challenges: [
      {
        title: '24/7 Shift Operations',
        description: 'Hospitals run round-the-clock with multiple shift changes',
        solution: 'Dedicated fleet for morning, evening, and night shifts with seamless handovers'
      },
      {
        title: 'Emergency Availability',
        description: 'Staff may need urgent transport during emergencies',
        solution: 'On-call vehicles available within 30 minutes for emergency situations'
      },
      {
        title: 'Hygiene Standards',
        description: 'Healthcare workers require clean, sanitized transport',
        solution: 'Daily sanitized vehicles with hygiene protocols and clean interiors'
      },
      {
        title: 'Multiple Locations',
        description: 'Hospital chains have branches across the city',
        solution: 'Multi-branch connectivity and inter-hospital transfer service'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete NCR coverage - AIIMS, Fortis, Max, Medanta & all hospital chains' },
      { city: 'Jaipur', coverage: 'Full city coverage - SMS Hospital, Fortis, Narayana & all medical facilities' },
      { city: 'Chandigarh', coverage: 'Tricity coverage - PGI, GMCH & all healthcare locations' },
      { city: 'Dehradun', coverage: 'Complete coverage - Max, Synergy & all hospital facilities' },
      { city: 'Agra', coverage: 'Full coverage - SN Medical College, Pushpanjali & all hospitals' }
    ],

    features: [
      { icon: '🏥', title: '24/7 Operations', description: 'Round-the-clock transport for all shifts' },
      { icon: '🧹', title: 'Sanitized Fleet', description: 'Daily cleaned and sanitized vehicles' },
      { icon: '🚨', title: 'Emergency Ready', description: 'On-call vehicles for urgent needs' },
      { icon: '⏰', title: 'Punctual Service', description: 'Zero tolerance for delays in healthcare' },
      { icon: '👩‍⚕️', title: 'Staff Safety', description: 'GPS tracking and women safety protocols' },
      { icon: '📋', title: 'Compliance Ready', description: 'Documentation for hospital audits' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Doctors, specialists', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Medical teams, HODs', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Visiting consultants, conference panels', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Nursing staff, technicians', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Large hospital staff', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'Do you provide 24/7 transport for hospital shift changes?',
        answer: 'Yes, we operate 24/7 with dedicated fleet for all hospital shifts - morning, afternoon, and night. Our routing is optimized for hospital gate timings and we ensure punctual arrival for every shift change.'
      },
      {
        question: 'Are your vehicles sanitized for healthcare staff?',
        answer: 'Absolutely. All vehicles serving healthcare clients undergo daily sanitization with medical-grade disinfectants. We maintain hygiene logs and can provide documentation for compliance and hospital audits.'
      },
      {
        question: 'Can you provide emergency transport for hospital staff?',
        answer: 'Yes, we have on-call vehicles available within 30 minutes for emergency situations. Hospital administrators can contact our 24/7 helpline for urgent staff transport needs.'
      },
      {
        question: 'Do you serve multiple hospital branches in a city?',
        answer: 'Yes, we provide inter-hospital transfer services for hospital chains with multiple branches. Our fleet covers all major hospitals and medical facilities across our 5-city network.'
      }
    ],

    keywords: ['hospital staff transport service', 'healthcare employee cab', 'hospital shift cab', 'doctor transport service', 'nurse pickup drop', 'medical staff transport']
  },

  'education-schools': {
    id: 'education-schools',
    slug: 'education-schools',
    name: 'Education & Schools',
    title: 'Corporate Transport for Schools & Education',
    metaTitle: 'School Staff Transport | Teacher Cab Service | Education Employee',
    metaDescription: 'Reliable transport for school teachers, college staff, education sector employees. Safe, GPS-tracked vehicles with verified drivers. Call 7668570551.',
    heroImage: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg',
    icon: '🎓',
    color: 'from-amber-500 to-orange-500',
    tagline: 'Safe Transport for Education Excellence',
    subtitle: 'Trusted by Schools & Universities Across India',
    description: 'Education institutions need reliable, safe, and punctual transportation for their staff and faculty. Triveni Cabs™ provides comprehensive transport solutions for schools, colleges, coaching centers, and universities with focus on safety, timeliness, and cost efficiency.',

    challenges: [
      {
        title: 'Early Morning Operations',
        description: 'Schools start early and staff need to arrive before students',
        solution: 'Early morning fleet with 5:30 AM pickup capability'
      },
      {
        title: 'Female Staff Safety',
        description: 'Education sector has high percentage of women employees',
        solution: 'Verified drivers, GPS tracking, women safety protocols, guard service'
      },
      {
        title: 'Multiple Campus Locations',
        description: 'Education groups operate across multiple campuses',
        solution: 'Multi-campus connectivity and inter-branch shuttle services'
      },
      {
        title: 'Seasonal Variations',
        description: 'Transport needs change with exam season, holidays, events',
        solution: 'Flexible fleet that scales with academic calendar'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete NCR coverage - All schools, colleges, universities & coaching centers' },
      { city: 'Jaipur', coverage: 'Full city coverage - All educational institutions & university campuses' },
      { city: 'Chandigarh', coverage: 'Tricity coverage - Punjab University, schools & all education hubs' },
      { city: 'Dehradun', coverage: 'Complete coverage - Boarding schools, UPES, DIT & all institutions' },
      { city: 'Agra', coverage: 'Full coverage - All schools, colleges & educational institutions' }
    ],

    features: [
      { icon: '🌅', title: 'Early Start', description: 'Fleet ready from 5:30 AM daily' },
      { icon: '👩', title: 'Women Safety', description: 'Verified drivers, GPS, SOS system' },
      { icon: '🏫', title: 'Campus Connect', description: 'Multi-campus shuttle services' },
      { icon: '📅', title: 'Calendar Sync', description: 'Fleet scales with academic calendar' },
      { icon: '💰', title: 'Budget Friendly', description: 'Special education sector pricing' },
      { icon: '🚗', title: 'Reliable Fleet', description: 'Well-maintained, clean vehicles' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Principals, HODs', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Senior faculty', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Accreditation panels, guest faculty', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Teaching staff groups', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Large staff transport', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'Can you provide early morning transport for school staff?',
        answer: 'Yes, our fleet is operational from 5:30 AM to ensure school teachers and staff arrive well before the first bell. We plan routes with buffer time for punctual arrival.'
      },
      {
        question: 'How do you ensure safety for female teaching staff?',
        answer: 'We follow strict safety protocols including police-verified drivers, live GPS tracking, SOS buttons in all vehicles, and optional female guard service for early morning and late evening drops.'
      },
      {
        question: 'Do you offer special pricing for educational institutions?',
        answer: 'Yes, we have special education sector packages with competitive pricing. We understand budget constraints in education and offer flexible monthly and annual contracts.'
      },
      {
        question: 'Can transport be adjusted during exam season and holidays?',
        answer: 'Absolutely. Our fleet scales with your academic calendar. You can increase vehicles during exam season and scale down during holidays, paying only for what you use.'
      }
    ],

    keywords: ['school staff transport service', 'teacher cab service', 'education employee transport', 'school bus rental', 'college staff transport', 'coaching center cab']
  },

  'government-psu': {
    id: 'government-psu',
    slug: 'government-psu',
    name: 'Government & PSU',
    title: 'Vehicle Rental for Government & PSU Organizations',
    metaTitle: 'Government Vehicle Rental | PSU Car Hire | Tender Cab Service',
    metaDescription: 'Government and PSU vehicle rental service. Tender compliant, GST billing, fleet for official use. Competitive rates for government departments. Call 7668570551.',
    heroImage: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg',
    icon: '🏛️',
    color: 'from-slate-500 to-zinc-600',
    tagline: 'Trusted Partner for Government Mobility',
    subtitle: 'Serving Central & State Government Organizations',
    description: 'Triveni Cabs™ provides professional vehicle rental services for government departments, PSUs, and public sector organizations. We are fully compliant with government procurement standards, offer competitive tender pricing, GST-compliant billing, and maintain a large fleet suitable for official duties, VIP movement, and departmental operations.',

    challenges: [
      {
        title: 'Tender & Procurement',
        description: 'Government hiring requires formal procurement process',
        solution: 'Tender compliant documentation, rate contracts, and formal proposals'
      },
      {
        title: 'VIP Protocol',
        description: 'Government officials require protocol-compliant transport',
        solution: 'Trained chauffeurs in protocol, premium vehicles for VIP movement'
      },
      {
        title: 'GST & Billing Compliance',
        description: 'Government departments need proper GST invoicing',
        solution: 'Fully GST-compliant billing with proper documentation for audit'
      },
      {
        title: 'Large Fleet Requirements',
        description: 'Government events and tours need multiple vehicles',
        solution: 'fleet from 4 to 56 seats with buses, tempos, SUVs, and sedans'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete coverage - All government offices, ministries, PSU headquarters' },
      { city: 'Jaipur', coverage: 'Full coverage - Rajasthan government offices, secretariat & all departments' },
      { city: 'Chandigarh', coverage: 'Tricity coverage - Punjab & Haryana government offices, UT administration' },
      { city: 'Dehradun', coverage: 'Complete coverage - Uttarakhand government offices, BHEL & PSUs' },
      { city: 'Agra', coverage: 'Full coverage - District administration, government offices & PSU branches' }
    ],

    features: [
      { icon: '📄', title: 'Tender Compliant', description: 'Full documentation for government tenders' },
      { icon: '🧾', title: 'GST Billing', description: 'Proper GST-compliant invoicing' },
      { icon: '🎖️', title: 'VIP Protocol', description: 'Trained drivers for official movement' },
      { icon: '🚗', title: 'Large Fleet', description: 'a fleet from 4 to 56 seats for any requirement' },
      { icon: '📊', title: 'Usage Reports', description: 'Detailed monthly duty reports' },
      { icon: '🔒', title: 'Secure Transport', description: 'Vetted drivers for government duty' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Officers, official duty', price: 'As per tender' },
      { type: 'Premium Sedan', capacity: '4 pax', useCase: 'Senior officials, VIP', price: 'As per tender' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Field visits, inspections', price: 'As per tender' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Department tours, events', price: 'As per tender' }
    ],

    faqs: [
      {
        question: 'Are you registered for government vehicle rental tenders?',
        answer: 'Yes, we are a registered vendor for government and PSU vehicle rental services. We regularly participate in government tenders and have experience serving central and state government departments.'
      },
      {
        question: 'Do you provide GST-compliant billing for government departments?',
        answer: 'Absolutely. All our invoicing is fully GST-compliant with proper tax breakdowns, duty slips, and documentation suitable for government audit and reconciliation purposes.'
      },
      {
        question: 'Can you handle VIP movement for senior government officials?',
        answer: 'Yes, our chauffeurs are trained in VIP protocol and official etiquette. We provide premium vehicles with professional drivers who understand the requirements of government official movement.'
      },
      {
        question: 'Do you offer rate contracts for government organizations?',
        answer: 'Yes, we offer annual rate contracts with fixed pricing for government departments and PSUs. This simplifies the booking process and ensures budget predictability for the organization.'
      }
    ],

    keywords: ['government vehicle rental tender', 'PSU cab service', 'government car hire', 'official vehicle rental', 'government department transport', 'PSU employee cab']
  },

  'ecommerce-logistics': {
    id: 'ecommerce-logistics',
    slug: 'ecommerce-logistics',
    name: 'E-commerce & Logistics',
    title: 'Corporate Transport for E-commerce & Logistics',
    metaTitle: 'E-commerce Employee Transport | Logistics Company Cab',
    metaDescription: 'Employee transport for e-commerce and logistics companies. Warehouse staff pickup, 24/7 shift coverage, large fleet for peak seasons. Call 7668570551.',
    heroImage: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    icon: '📦',
    color: 'from-yellow-500 to-amber-600',
    tagline: 'Powering E-commerce Workforce Mobility',
    subtitle: 'Serving India\'s Largest E-commerce & Logistics Companies',
    description: 'The e-commerce and logistics industry operates at lightning speed with massive workforce requirements. Triveni Cabs™ provides scalable employee transportation for warehouses, fulfillment centers, sorting hubs, and corporate offices of e-commerce and logistics companies with special expertise in handling peak season surges.',

    challenges: [
      {
        title: 'Peak Season Surges',
        description: 'Festival and sale seasons require 3-5x transport capacity',
        solution: 'Rapid fleet scaling with 48-hour surge capacity deployment'
      },
      {
        title: 'Warehouse Locations',
        description: 'Warehouses are in remote industrial areas outside cities',
        solution: 'Extensive coverage of industrial belts and warehouse zones'
      },
      {
        title: 'Multiple Shift Operations',
        description: 'Fulfillment centers run 24/7 with 3+ shifts',
        solution: 'Dedicated fleet for each shift with seamless 24/7 operations'
      },
      {
        title: 'Large Workforce',
        description: 'E-commerce warehouses employ thousands of workers',
        solution: 'Bus fleet for large-scale workforce transport, optimized routing'
      }
    ],

    serviceCities: [
      { city: 'Delhi NCR', coverage: 'Complete coverage - Manesar, Bhiwadi, Greater Noida warehouses & all fulfillment centers' },
      { city: 'Jaipur', coverage: 'Full coverage - Neemrana, RIICO areas & all logistics hubs' },
      { city: 'Chandigarh', coverage: 'Tricity & surrounding - All warehouse locations & logistics parks' },
      { city: 'Dehradun', coverage: 'Complete coverage - SIDCUL, industrial areas & logistics centers' },
      { city: 'Agra', coverage: 'Full coverage - All industrial estates & warehouse locations' }
    ],

    features: [
      { icon: '📈', title: 'Surge Scaling', description: 'Rapid fleet expansion for peak season' },
      { icon: '🏭', title: 'Warehouse Coverage', description: 'Remote industrial area connectivity' },
      { icon: '🔄', title: '24/7 Operations', description: 'Round-the-clock shift coverage' },
      { icon: '🚌', title: 'Bus Fleet', description: 'Large buses for warehouse workers' },
      { icon: '📍', title: 'GPS Tracking', description: 'Real-time fleet monitoring' },
      { icon: '💰', title: 'Cost Effective', description: 'Volume-based competitive pricing' }
    ],

    fleet: [
      { type: 'Sedan', capacity: '4 pax', useCase: 'Managers, supervisors', price: '₹11/km' },
      { type: 'SUV', capacity: '6-7 pax', useCase: 'Senior staff, team leads', price: '₹15–18/km' },
      { type: 'Force Urbania', capacity: '10-17 pax', useCase: 'Vendor delegations, leadership visits', price: '₹25-30/km' },
      { type: 'Tempo Traveller', capacity: '12-26 pax', useCase: 'Staff transport', price: '₹25/km' },
      { type: 'Bus', capacity: '32-56 pax', useCase: 'Warehouse workers', price: '₹55-85/km' }
    ],

    faqs: [
      {
        question: 'Can you scale fleet rapidly during festival and sale seasons?',
        answer: 'Yes, we specialize in surge capacity for e-commerce peak seasons. With a fleet of a fleet from 4 to 56 seats, we can deploy additional capacity within 48 hours to handle 3-5x normal requirements during Big Billion Days, Great Indian Festival, and other sale events.'
      },
      {
        question: 'Do you cover remote warehouse and fulfillment center locations?',
        answer: 'Yes, our fleet covers all major warehouse zones including Manesar, Bhiwadi, Greater Noida, Neemrana, and other industrial areas where e-commerce fulfillment centers are typically located.'
      },
      {
        question: 'How do you handle 24/7 shift operations at fulfillment centers?',
        answer: 'We have dedicated fleet for each shift with seamless handovers. Our routing is optimized for warehouse gate timings, and we ensure punctual arrival for all shift changes including night shifts.'
      },
      {
        question: 'Can you transport thousands of warehouse workers daily?',
        answer: 'Absolutely. Our bus fleet of 40+ vehicles combined with tempo travellers can handle large-scale workforce transport. We have experience managing transport for warehouses with 1000+ daily employees.'
      }
    ],

    keywords: ['ecommerce employee transport', 'logistics company cab', 'warehouse staff transport', 'fulfillment center cab service', 'Amazon employee transport', 'Flipkart warehouse cab']
  }
};

export const getAllIndustries = () => {
  return Object.values(corporateIndustries);
};

export const getIndustryBySlug = (slug) => {
  return corporateIndustries[slug] || null;
};

export const getAllIndustrySlugs = () => {
  return Object.keys(corporateIndustries);
};
