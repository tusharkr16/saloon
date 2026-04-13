"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aura-gilded';
const SalonSchema = new mongoose_1.default.Schema({ name: String, badge: String, tagline: String, rating: Number, reviewCount: Number, area: String, distance: String, address: String, image: String, about: String, hours: [{ day: String, time: String }], nextSlot: String, isActive: Boolean, featured: Boolean, categories: [String] }, { timestamps: true });
const StaffSchema = new mongoose_1.default.Schema({ salonId: mongoose_1.default.Schema.Types.ObjectId, name: String, role: String, rating: Number, image: String, isActive: Boolean }, { timestamps: true });
const ServiceSchema = new mongoose_1.default.Schema({ salonId: mongoose_1.default.Schema.Types.ObjectId, name: String, duration: String, price: Number, category: String, isActive: Boolean }, { timestamps: true });
const UserSchema = new mongoose_1.default.Schema({ phone: String, countryCode: String, name: String, otp: String, otpExpiresAt: Date, isVerified: Boolean, role: String }, { timestamps: true });
const SalonModel = mongoose_1.default.model('Salon', SalonSchema);
const StaffModel = mongoose_1.default.model('Staff', StaffSchema);
const ServiceModel = mongoose_1.default.model('Service', ServiceSchema);
const UserModel = mongoose_1.default.model('User', UserSchema);
const SALONS = [
    {
        name: 'Ethereal Studio & Spa',
        badge: 'PREMIER DESTINATION',
        tagline: 'A curated space where architectural minimalism meets personalized artistry.',
        rating: 4.9,
        reviewCount: 312,
        area: 'Bandra West',
        distance: '0.4 km',
        address: '480 Bandra Link, Suite 12 · Bandra West',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
        about: 'Located in the heart of Bandra West, Ethereal Studio & Spa offers a transformative approach to beauty. Our master artisans specialize in precision cutting and bespoke color palettes tailored to your unique lifestyle.',
        hours: [{ day: 'Mon – Fri', time: '10:00 – 20:00' }, { day: 'Saturday', time: '09:00 – 18:00' }, { day: 'Sunday', time: 'Closed' }],
        nextSlot: 'Tomorrow, 10:30 AM',
        featured: true,
        categories: ['HAIR', 'SPA', 'FACIAL'],
    },
    {
        name: 'Gilded Tips',
        badge: 'NAIL SPECIALIST',
        tagline: 'Precision nail artistry in the heart of Juhu.',
        rating: 4.8,
        reviewCount: 198,
        area: 'Juhu',
        distance: '1.2 km',
        address: '14 Juhu Tara Road, Shop 3 · Juhu',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop',
        about: 'Gilded Tips is Juhu\'s premier nail salon offering a serene escape for those who demand perfection. From gel extensions to intricate nail art, our certified technicians deliver results that last.',
        hours: [{ day: 'Mon – Fri', time: '11:00 – 19:00' }, { day: 'Saturday', time: '10:00 – 18:00' }, { day: 'Sunday', time: '11:00 – 16:00' }],
        nextSlot: 'Today, 3:00 PM',
        featured: true,
        categories: ['NAILS'],
    },
    {
        name: 'The Grooming Lounge',
        badge: "GENTLEMEN'S CLUB",
        tagline: 'Classic barbering elevated to a fine art.',
        rating: 4.7,
        reviewCount: 241,
        area: 'Andheri West',
        distance: '0.8 km',
        address: '7 Versova Road, Ground Floor · Andheri West',
        image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop',
        about: 'The Grooming Lounge is where the modern gentleman comes to unwind. Our master barbers blend traditional techniques with contemporary style, delivering cuts and shaves that speak volumes.',
        hours: [{ day: 'Mon – Sat', time: '09:00 – 20:00' }, { day: 'Sunday', time: '10:00 – 17:00' }],
        nextSlot: 'Today, 5:30 PM',
        featured: true,
        categories: ['HAIR', 'BEARD'],
    },
    {
        name: 'Aura Wellness Collective',
        badge: 'WELLNESS HUB',
        tagline: 'Holistic hair & scalp therapy in the heart of the city.',
        rating: 4.8,
        reviewCount: 176,
        area: 'Lower Parel',
        distance: '0.2 km',
        address: '22 Senapati Bapat Marg · Lower Parel',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop',
        about: 'Aura Wellness Collective takes a 360° approach to beauty, combining ancient Ayurvedic wisdom with modern dermatological expertise. Every treatment is personalised to your hair and skin type.',
        hours: [{ day: 'Mon – Fri', time: '10:00 – 20:00' }, { day: 'Saturday', time: '09:00 – 19:00' }, { day: 'Sunday', time: '10:00 – 16:00' }],
        nextSlot: 'Today, 2:00 PM',
        featured: false,
        categories: ['HAIR', 'SPA', 'FACIAL'],
    },
    {
        name: 'The Skin Lab',
        badge: 'CLINICAL PRECISION',
        tagline: 'Clinical precision meets artisan care for radiant results.',
        rating: 4.6,
        reviewCount: 134,
        area: 'Powai',
        distance: '1.1 km',
        address: '45 Hiranandani Gardens · Powai',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop',
        about: 'The Skin Lab merges clinical skincare science with the warmth of a luxury spa. Our certified dermaticians use medical-grade products to treat, restore, and rejuvenate every skin concern.',
        hours: [{ day: 'Mon – Fri', time: '09:00 – 20:00' }, { day: 'Saturday', time: '10:00 – 18:00' }, { day: 'Sunday', time: 'Closed' }],
        nextSlot: 'Tomorrow, 11:00 AM',
        featured: false,
        categories: ['FACIAL', 'SPA'],
    },
    {
        name: 'Velvet & Blade',
        badge: 'PREMIUM GROOMING',
        tagline: 'Premium grooming for the modern gentleman.',
        rating: 4.7,
        reviewCount: 209,
        area: 'Worli',
        distance: '2.3 km',
        address: '88 Worli Sea Face · Worli',
        image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=600&fit=crop',
        about: 'Velvet & Blade redefines male grooming with its signature blend of old-school barbering and modern grooming science. Straight-razor shaves, scalp massages, and beard sculpting served with single malt.',
        hours: [{ day: 'Mon – Sat', time: '10:00 – 21:00' }, { day: 'Sunday', time: '11:00 – 18:00' }],
        nextSlot: 'Today, 5:30 PM',
        featured: false,
        categories: ['HAIR', 'BEARD', 'SPA'],
    },
    {
        name: 'Lumière Beauty Studio',
        badge: 'LUXURY BEAUTY',
        tagline: 'Where light meets beauty, and beauty meets brilliance.',
        rating: 4.9,
        reviewCount: 287,
        area: 'Colaba',
        distance: '3.2 km',
        address: '12 Colaba Causeway · Colaba',
        image: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?w=800&h=600&fit=crop',
        about: 'Lumière Beauty Studio is Mumbai\'s most celebrated luxury salon. With a team of internationally trained stylists and a curated product range from Paris, every visit is a bespoke experience.',
        hours: [{ day: 'Mon – Fri', time: '10:00 – 21:00' }, { day: 'Saturday', time: '09:00 – 20:00' }, { day: 'Sunday', time: '10:00 – 18:00' }],
        nextSlot: 'Tomorrow, 9:30 AM',
        featured: true,
        categories: ['HAIR', 'MAKEUP', 'FACIAL', 'NAILS'],
    },
    {
        name: 'Zen Scalp & Spa',
        badge: 'SCALP SPECIALIST',
        tagline: 'Restore your scalp, reclaim your confidence.',
        rating: 4.6,
        reviewCount: 118,
        area: 'Malad West',
        distance: '4.5 km',
        address: '33 Link Road · Malad West',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop',
        about: 'Zen Scalp & Spa is a specialist clinic for scalp health and hair restoration. Using trichology-based diagnostics and cold laser therapy, we address hair loss, dandruff, and scalp inflammation.',
        hours: [{ day: 'Mon – Sat', time: '09:00 – 19:00' }, { day: 'Sunday', time: 'Closed' }],
        nextSlot: 'Today, 4:00 PM',
        featured: false,
        categories: ['SPA', 'HAIR'],
    },
    {
        name: 'Raven & Rose',
        badge: 'BRIDAL SPECIALIST',
        tagline: 'Crafting the most beautiful version of you for your biggest day.',
        rating: 5.0,
        reviewCount: 93,
        area: 'Santacruz West',
        distance: '1.8 km',
        address: '5 Perry Road · Santacruz West',
        image: 'https://images.unsplash.com/photo-1487412947147-5cebf100d0a1?w=800&h=600&fit=crop',
        about: 'Raven & Rose is Mumbai\'s top bridal studio. Our award-winning artists have worked backstage at Lakmé Fashion Week and crafted looks for over 500 brides. Trial packages, mehndi, and full-day bridal packages available.',
        hours: [{ day: 'Mon – Sun', time: '09:00 – 20:00' }],
        nextSlot: 'Tomorrow, 10:00 AM',
        featured: false,
        categories: ['MAKEUP', 'HAIR', 'NAILS'],
    },
    {
        name: 'The Mane Society',
        badge: 'HAIR AUTHORITY',
        tagline: 'Dedicated entirely to the art and science of exceptional hair.',
        rating: 4.8,
        reviewCount: 332,
        area: 'Dadar West',
        distance: '2.7 km',
        address: '101 Gokhale Road · Dadar West',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=600&fit=crop',
        about: 'The Mane Society is a hair-only atelier staffed by graduates of the L\'Oréal Professionnel academy. Balayage, keratin, Brazilian blowouts, scalp facials — all executed with scientific precision and artistic flair.',
        hours: [{ day: 'Mon – Fri', time: '10:00 – 20:00' }, { day: 'Saturday', time: '09:00 – 19:00' }, { day: 'Sunday', time: '10:00 – 17:00' }],
        nextSlot: 'Today, 6:00 PM',
        featured: true,
        categories: ['HAIR'],
    },
];
const STAFF_BY_SALON = {
    'Ethereal Studio & Spa': [
        { name: 'Priya Sharma', role: 'Master Stylist', rating: 5.0, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop' },
        { name: 'Rohan Mehta', role: 'Color Expert', rating: 4.9, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
        { name: 'Anya Kapoor', role: 'Spa Therapist', rating: 4.8, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop' },
        { name: 'Dev Patel', role: 'Facial Expert', rating: 4.7, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop' },
    ],
    'Gilded Tips': [
        { name: 'Meera Joshi', role: 'Nail Artist', rating: 5.0, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop' },
        { name: 'Sana Khan', role: 'Gel Specialist', rating: 4.8, image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop' },
        { name: 'Pooja Verma', role: 'Nail Technician', rating: 4.7, image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop' },
    ],
    'The Grooming Lounge': [
        { name: 'Arjun Singh', role: 'Head Barber', rating: 5.0, image: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&h=200&fit=crop' },
        { name: 'Kabir Nair', role: 'Senior Barber', rating: 4.9, image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&h=200&fit=crop' },
        { name: 'Vikram Das', role: 'Beard Stylist', rating: 4.7, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop' },
    ],
    'Aura Wellness Collective': [
        { name: 'Nisha Reddy', role: 'Trichologist', rating: 5.0, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop' },
        { name: 'Kavya Iyer', role: 'Spa Therapist', rating: 4.8, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop' },
        { name: 'Rahul Bose', role: 'Hair Therapist', rating: 4.7, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop' },
    ],
    'The Skin Lab': [
        { name: 'Dr. Shruti Menon', role: 'Dermatician', rating: 5.0, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop' },
        { name: 'Aisha Fernandes', role: 'Facial Expert', rating: 4.9, image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=200&h=200&fit=crop' },
    ],
    'Velvet & Blade': [
        { name: 'Sameer Khan', role: 'Master Barber', rating: 5.0, image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=200&h=200&fit=crop' },
        { name: 'Rishi Malhotra', role: 'Grooming Specialist', rating: 4.8, image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop' },
        { name: 'Tarun Gill', role: 'Beard Artist', rating: 4.7, image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200&h=200&fit=crop' },
    ],
    'Lumière Beauty Studio': [
        { name: 'Sophie Laurent', role: 'Artistic Director', rating: 5.0, image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&fit=crop' },
        { name: 'Isabelle Cho', role: 'Color Maestro', rating: 4.9, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop' },
        { name: 'Neha D\'Souza', role: 'Makeup Artist', rating: 4.9, image: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=200&h=200&fit=crop' },
        { name: 'Riya Shah', role: 'Nail Technician', rating: 4.7, image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=200&h=200&fit=crop' },
    ],
    'Zen Scalp & Spa': [
        { name: 'Dr. Vivek Anand', role: 'Trichology Specialist', rating: 5.0, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop' },
        { name: 'Tara Krishnan', role: 'Scalp Therapist', rating: 4.8, image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&h=200&fit=crop' },
    ],
    'Raven & Rose': [
        { name: 'Alisha Mehrotra', role: 'Bridal Director', rating: 5.0, image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop' },
        { name: 'Zara Hussain', role: 'Makeup Artist', rating: 5.0, image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=200&h=200&fit=crop' },
        { name: 'Preeti Sood', role: 'Hair Stylist', rating: 4.9, image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=200&h=200&fit=crop' },
    ],
    'The Mane Society': [
        { name: 'Jacques Moreau', role: 'Head Colorist', rating: 5.0, image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&h=200&fit=crop' },
        { name: 'Sneha Kulkarni', role: 'Senior Stylist', rating: 4.9, image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop' },
        { name: 'Aditya Bhatt', role: 'Keratin Expert', rating: 4.8, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop' },
        { name: 'Lena Rodrigues', role: 'Balayage Specialist', rating: 4.8, image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=200&h=200&fit=crop' },
    ],
};
const SERVICES_BY_SALON = {
    'Ethereal Studio & Spa': [
        { name: 'Artisan Haircut & Style', duration: '75 MIN · MASTER STYLIST', price: 145, category: 'HAIR' },
        { name: 'Bespoke Balayage', duration: '180 MIN · CUSTOM COLOR', price: 320, category: 'HAIR' },
        { name: 'Silk Gloss Treatment', duration: '45 MIN · NOURISHING', price: 85, category: 'HAIR' },
        { name: 'Deep Tissue Massage', duration: '60 MIN · FULL BODY', price: 200, category: 'SPA' },
        { name: 'Hot Stone Ritual', duration: '75 MIN · RELAXING', price: 240, category: 'SPA' },
        { name: 'Luminous Facial', duration: '50 MIN · HYDRATING', price: 175, category: 'FACIAL' },
        { name: 'Anti-Aging Facial', duration: '60 MIN · REJUVENATING', price: 220, category: 'FACIAL' },
    ],
    'Gilded Tips': [
        { name: 'Gel Extension Set', duration: '90 MIN · FULL SET', price: 120, category: 'NAILS' },
        { name: 'Nail Art Design', duration: '60 MIN · CUSTOM', price: 80, category: 'NAILS' },
        { name: 'French Manicure', duration: '45 MIN · CLASSIC', price: 65, category: 'NAILS' },
        { name: 'Pedicure Ritual', duration: '60 MIN · RELAXING', price: 90, category: 'NAILS' },
        { name: 'Chrome Powder Nails', duration: '75 MIN · METALLIC', price: 110, category: 'NAILS' },
        { name: 'Nail Repair & Strengthen', duration: '30 MIN · RESTORATIVE', price: 45, category: 'NAILS' },
    ],
    'The Grooming Lounge': [
        { name: 'Signature Haircut', duration: '45 MIN · PRECISION CUT', price: 80, category: 'HAIR' },
        { name: 'Beard Sculpt & Shape', duration: '30 MIN · BLADE FINISH', price: 55, category: 'BEARD' },
        { name: 'Hot Towel Shave', duration: '40 MIN · CLASSIC STRAIGHT', price: 70, category: 'BEARD' },
        { name: 'Hair & Beard Combo', duration: '75 MIN · FULL GROOM', price: 120, category: 'HAIR' },
        { name: 'Scalp Treatment', duration: '35 MIN · NOURISHING', price: 65, category: 'SPA' },
        { name: 'Grey Coverage Color', duration: '60 MIN · NATURAL', price: 95, category: 'HAIR' },
    ],
    'Aura Wellness Collective': [
        { name: 'Ayurvedic Scalp Ritual', duration: '60 MIN · THERAPEUTIC', price: 130, category: 'SPA' },
        { name: 'Holistic Hair Therapy', duration: '90 MIN · RESTORATIVE', price: 185, category: 'HAIR' },
        { name: 'Aromatherapy Massage', duration: '60 MIN · RELAXING', price: 160, category: 'SPA' },
        { name: 'Vitamin C Glow Facial', duration: '45 MIN · BRIGHTENING', price: 145, category: 'FACIAL' },
        { name: 'Hair Spa Treatment', duration: '75 MIN · NOURISHING', price: 155, category: 'HAIR' },
    ],
    'The Skin Lab': [
        { name: 'HydraFacial', duration: '60 MIN · CLINICAL', price: 250, category: 'FACIAL' },
        { name: 'Chemical Peel', duration: '45 MIN · EXFOLIATING', price: 180, category: 'FACIAL' },
        { name: 'LED Light Therapy', duration: '30 MIN · REJUVENATING', price: 120, category: 'FACIAL' },
        { name: 'Microneedling', duration: '60 MIN · COLLAGEN BOOST', price: 320, category: 'FACIAL' },
        { name: 'Body Scrub & Wrap', duration: '75 MIN · DETOX', price: 195, category: 'SPA' },
    ],
    'Velvet & Blade': [
        { name: 'Classic Cut & Style', duration: '45 MIN · PRECISION', price: 90, category: 'HAIR' },
        { name: 'Royal Shave Experience', duration: '45 MIN · STRAIGHT RAZOR', price: 85, category: 'BEARD' },
        { name: 'Beard Design & Color', duration: '50 MIN · CUSTOM', price: 100, category: 'BEARD' },
        { name: 'Full Groom Package', duration: '90 MIN · HAIR + BEARD', price: 160, category: 'HAIR' },
        { name: 'Scalp Massage', duration: '30 MIN · THERAPEUTIC', price: 60, category: 'SPA' },
        { name: 'Eyebrow Grooming', duration: '20 MIN · PRECISION', price: 35, category: 'BEARD' },
    ],
    'Lumière Beauty Studio': [
        { name: 'Couture Haircut', duration: '60 MIN · ARTISTIC', price: 180, category: 'HAIR' },
        { name: 'Parisian Balayage', duration: '210 MIN · CUSTOM', price: 450, category: 'HAIR' },
        { name: 'Airbrush Makeup', duration: '75 MIN · FLAWLESS', price: 280, category: 'MAKEUP' },
        { name: 'Bridal Makeup Trial', duration: '90 MIN · FULL LOOK', price: 350, category: 'MAKEUP' },
        { name: 'Diamond Facial', duration: '60 MIN · LUXURY', price: 290, category: 'FACIAL' },
        { name: 'Gel Manicure & Pedicure', duration: '90 MIN · SPA', price: 160, category: 'NAILS' },
        { name: 'Keratin Smoothing', duration: '150 MIN · FRIZZ-FREE', price: 380, category: 'HAIR' },
    ],
    'Zen Scalp & Spa': [
        { name: 'Trichology Consultation', duration: '45 MIN · DIAGNOSTIC', price: 120, category: 'HAIR' },
        { name: 'Cold Laser Hair Therapy', duration: '30 MIN · RESTORATION', price: 200, category: 'HAIR' },
        { name: 'Deep Scalp Detox', duration: '60 MIN · CLEANSING', price: 155, category: 'SPA' },
        { name: 'PRP Hair Treatment', duration: '60 MIN · GROWTH', price: 350, category: 'HAIR' },
        { name: 'Anti-Dandruff Ritual', duration: '45 MIN · SOOTHING', price: 110, category: 'SPA' },
    ],
    'Raven & Rose': [
        { name: 'Bridal Makeup Package', duration: '120 MIN · FULL GLAM', price: 500, category: 'MAKEUP' },
        { name: 'Engagement Look', duration: '90 MIN · RADIANT', price: 380, category: 'MAKEUP' },
        { name: 'Bridal Hair Styling', duration: '90 MIN · UPDO/WAVES', price: 320, category: 'HAIR' },
        { name: 'Mehendi Design', duration: '120 MIN · INTRICATE', price: 280, category: 'MAKEUP' },
        { name: 'Bridal Glow Facial', duration: '60 MIN · PRE-WEDDING', price: 240, category: 'FACIAL' },
        { name: 'Bridal Nail Art', duration: '90 MIN · EMBELLISHED', price: 180, category: 'NAILS' },
    ],
    'The Mane Society': [
        { name: 'Signature Balayage', duration: '180 MIN · FREEHAND', price: 380, category: 'HAIR' },
        { name: 'Brazilian Blowout', duration: '120 MIN · SMOOTHING', price: 290, category: 'HAIR' },
        { name: 'Bond Repair Treatment', duration: '60 MIN · OLAPLEX', price: 180, category: 'HAIR' },
        { name: 'Precision Haircut', duration: '60 MIN · MASTER CUT', price: 120, category: 'HAIR' },
        { name: 'Full Color', duration: '120 MIN · VIVID/NATURAL', price: 220, category: 'HAIR' },
        { name: 'Scalp Facial', duration: '45 MIN · EXFOLIATING', price: 110, category: 'HAIR' },
        { name: 'Hair Gloss', duration: '30 MIN · SHINE BOOST', price: 85, category: 'HAIR' },
    ],
};
const LOOKS_SALON = {
    name: 'Looks Salon',
    badge: 'OPERATOR VERIFIED',
    tagline: 'Where every look tells a story of elegance and style.',
    rating: 4.7,
    reviewCount: 284,
    area: 'Linking Road',
    distance: '0.6 km',
    address: '22 Linking Road, Shop 5 · Bandra West',
    operatorPhone: '+919999999999',
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=600&fit=crop',
    about: 'Looks Salon has been a trusted name in premium styling for over a decade. Our expert team delivers everything from precision cuts and bold color transformations to relaxing spa treatments — all under one roof.',
    hours: [
        { day: 'Mon – Fri', time: '10:00 – 20:00' },
        { day: 'Saturday', time: '09:00 – 19:00' },
        { day: 'Sunday', time: '10:00 – 17:00' },
    ],
    nextSlot: 'Today, 3:30 PM',
    featured: true,
    categories: ['HAIR', 'SPA', 'NAILS', 'MAKEUP'],
    isActive: true,
};
const LOOKS_STAFF = [
    { name: 'Sunita Rao', role: 'Head Stylist', rating: 5.0, image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&fit=crop' },
    { name: 'Manish Gupta', role: 'Color Expert', rating: 4.9, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop' },
    { name: 'Divya Pillai', role: 'Spa Therapist', rating: 4.8, image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&h=200&fit=crop' },
    { name: 'Ravi Shankar', role: 'Nail Artist', rating: 4.7, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop' },
];
const LOOKS_SERVICES = [
    { name: 'Signature Haircut & Blow Dry', duration: '60 MIN · PRECISION', price: 95, category: 'HAIR' },
    { name: 'Global Color', duration: '90 MIN · FULL COLOR', price: 180, category: 'HAIR' },
    { name: 'Highlights & Balayage', duration: '150 MIN · CUSTOM', price: 280, category: 'HAIR' },
    { name: 'Keratin Smoothing', duration: '120 MIN · FRIZZ-FREE', price: 240, category: 'HAIR' },
    { name: 'Swedish Massage', duration: '60 MIN · RELAXING', price: 150, category: 'SPA' },
    { name: 'Deep Cleansing Facial', duration: '50 MIN · PURIFYING', price: 130, category: 'FACIAL' },
    { name: 'Gel Manicure', duration: '45 MIN · LONG-LASTING', price: 70, category: 'NAILS' },
    { name: 'Luxury Pedicure', duration: '60 MIN · INDULGENT', price: 90, category: 'NAILS' },
    { name: 'Party Makeup', duration: '75 MIN · GLAM', price: 220, category: 'MAKEUP' },
];
async function seed() {
    await mongoose_1.default.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    await SalonModel.deleteMany({});
    await StaffModel.deleteMany({});
    await ServiceModel.deleteMany({});
    console.log('🗑️  Cleared existing salons, staff, services');
    for (const salonData of SALONS) {
        const salon = await SalonModel.create({ ...salonData, isActive: true });
        console.log(`✅ Created salon: ${salon.name}`);
        const staffList = STAFF_BY_SALON[salonData.name] ?? [];
        for (const s of staffList) {
            await StaffModel.create({ ...s, salonId: salon._id, isActive: true });
        }
        console.log(`   └ ${staffList.length} staff members added`);
        const serviceList = SERVICES_BY_SALON[salonData.name] ?? [];
        for (const svc of serviceList) {
            await ServiceModel.create({ ...svc, salonId: salon._id, isActive: true });
        }
        console.log(`   └ ${serviceList.length} services added`);
    }
    const looksSalon = await SalonModel.create(LOOKS_SALON);
    console.log(`✅ Created salon: ${looksSalon.name}`);
    for (const s of LOOKS_STAFF) {
        await StaffModel.create({ ...s, salonId: looksSalon._id, isActive: true });
    }
    console.log(`   └ ${LOOKS_STAFF.length} staff members added`);
    for (const svc of LOOKS_SERVICES) {
        await ServiceModel.create({ ...svc, salonId: looksSalon._id, isActive: true });
    }
    console.log(`   └ ${LOOKS_SERVICES.length} services added`);
    await UserModel.deleteOne({ phone: '+919999999999' });
    await UserModel.create({
        phone: '+919999999999',
        countryCode: '+91',
        name: 'Looks Salon Operator',
        otp: '1234',
        otpExpiresAt: new Date('2099-01-01'),
        isVerified: true,
        role: 'staff',
    });
    console.log('✅ Operator user seeded: +919999999999 / OTP: 1234');
    console.log('\n🎉 Seed complete!');
    await mongoose_1.default.disconnect();
}
seed().catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map