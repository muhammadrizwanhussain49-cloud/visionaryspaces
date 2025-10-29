import { FaWhatsapp } from "react-icons/fa";
import { Github, Linkedin, Instagram, X, Mail, Phone, MapPin, Building2, Palette, Trees, Store, Brain } from "lucide-react";
import projectHouse from "@/assets/project-house.jpg";
import projectMarquee from "@/assets/project-marquee.jpg";
import projectShowroom from "@/assets/project-showroom.jpg";
import projectApartment from "@/assets/project-apartment.jpg";
import projectClub from "@/assets/project-club.jpg";
import projectLandscape from "@/assets/project-landscape.jpg";
import projectInterior from "@/assets/project-interior.jpg";

// Personal Contact Information
export const CONTACT_INFO = {
    email: "muhammadrizwanhussain49@gmail.com",
    phone: "+923094987070",
    whatsapp: "923094987070",
    location: "Lahore, Pakistan",
    name: "Muhammad Rizwan",
    title: "Architect & Designer"
};

// Social Media URLs
export const SOCIAL_LINKS = {
    whatsapp: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    linkedin: "https://www.linkedin.com/in/visionaryspacesbyrizwan",
    instagram: "https://www.instagram.com/visionbyrizwan",
    github: "https://github.com/muhammadrizwanhussain49-cloud",
    x: "https://x.com/VisionByRizwan"
}

// Contact Information Array for Contact Section
export const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: CONTACT_INFO.location,
      href: "#",
    },
];

// Social Links with Icons and Styling for Navbar
export const socialLinksForNavbar = [
    { 
      name: "GitHub", 
      icon: Github, 
      url: SOCIAL_LINKS.github,
      hoverColor: "hover:text-white hover:bg-gray-800",
      glowEffect: "hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      url: SOCIAL_LINKS.linkedin,
      hoverColor: "hover:text-white hover:bg-blue-600",
      glowEffect: "hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
    },
    { 
      name: "Instagram", 
      icon: Instagram, 
      url: SOCIAL_LINKS.instagram,
      hoverColor: "hover:text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500",
      glowEffect: "hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
    },
    { 
      name: "X", 
      icon: X, 
      url: SOCIAL_LINKS.x,
      hoverColor: "hover:text-white hover:bg-black",
      glowEffect: "hover:shadow-[0_0_20px_rgba(148,163,184,0.3)]"
    }
];

// Social Links for Contact & Footer sections
export const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: SOCIAL_LINKS.linkedin,
      hover: "hover:bg-gradient-to-tr hover:from-blue-600 hover:to-cyan-400",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: SOCIAL_LINKS.instagram,
      hover: "hover:bg-gradient-to-tr hover:from-pink-500 hover:via-red-500 hover:to-yellow-500",
    },
    {
      icon: Github,
      label: "Github",
      href: SOCIAL_LINKS.github,
      hover: "hover:bg-gradient-to-tr hover:from-gray-800 hover:via-gray-700 hover:to-black",
    },
    {
      icon: X,
      label: "X",
      href: SOCIAL_LINKS.x,
      hover: "hover:bg-gradient-to-tr hover:from-gray-800 hover:via-gray-700 hover:to-black",
    },
];
 

export const projects = [
    {
      id: 1,
      title: "Luxury Marquee Design",
      category: "Event Design",
      image: projectMarquee,
      description: "Large-scale marquee design for premium wedding events featuring elegant draping, lighting systems, and spatial optimization.",
      tools: ["AutoCAD", "3D Modeling", "Lighting Design"],
      year: "2024",
      location: "Lahore, Pakistan",
      featured: true
    },
    {
      id: 2,
      title: "Contemporary House Design",
      category: "Residential Architecture",
      image: projectHouse,
      description: "Modern residential design with sustainable features, open-plan layouts, and integrated landscape elements.",
      tools: ["AutoCAD", "Photoshop", "3D Rendering"],
      year: "2024",
      location: "Islamabad, Pakistan"
    },
    {
      id: 3,
      title: "Furniture Showroom",
      category: "Commercial Interior",
      image: projectShowroom,
      description: "Contemporary furniture showroom design focusing on product display optimization and customer flow management.",
      tools: ["AutoCAD", "Interior Design", "Lighting"],
      year: "2023",
      location: "Karachi, Pakistan"
    },
    {
      id: 4,
      title: "Apartment Complex",
      category: "Residential Development",
      image: projectApartment,
      description: "Multi-story apartment building with modern amenities, sustainable design principles, and community spaces.",
      tools: ["AutoCAD", "Structural Design", "Planning"],
      year: "2023",
      location: "Lahore, Pakistan"
    },
    {
      id: 5,
      title: "Premium Club Design",
      category: "Hospitality",
      image: projectClub,
      description: "Luxury club interior with sophisticated atmosphere, VIP areas, and state-of-the-art facilities.",
      tools: ["Interior Design", "Lighting", "Acoustics"],
      year: "2024",
      location: "Islamabad, Pakistan"
    },
    {
      id: 6,
      title: "Landscape Architecture",
      category: "Landscape Design",
      image: projectLandscape,
      description: "Comprehensive landscape design with water features, walkways, and sustainable plant selection.",
      tools: ["Landscape Design", "Irrigation Planning"],
      year: "2023",
      location: "Lahore, Pakistan"
    },
    {
      id: 7,
      title: "Modern Interior Design",
      category: "Interior Design",
      image: projectInterior,
      description: "Contemporary interior spaces with minimalist aesthetic, smart storage solutions, and natural lighting.",
      tools: ["Interior Design", "Color Theory", "Space Planning"],
      year: "2024",
      location: "Karachi, Pakistan"
    }
  ];


export const projectsDetails = [
    {
      id: 1,
      title: "Luxury Marquee Design",
      category: "Event Design",
      image: projectMarquee,
      description: "Large-scale marquee design for premium wedding events featuring elegant draping, lighting systems, and spatial optimization.",
      fullDescription: "This premium marquee design project represents the pinnacle of event architecture, combining functionality with breathtaking aesthetics. The design features a sophisticated structural system that can accommodate up to 500 guests while maintaining an intimate atmosphere. The project incorporates advanced lighting design with programmable LED systems, elegant fabric draping with fire-resistant materials, and optimized spatial planning for multiple event zones including dining, entertainment, and ceremonial areas.",
      tools: ["AutoCAD", "3D Modeling", "Lighting Design"],
      year: "2024",
      location: "Lahore, Pakistan",
      featured: true,
      client: "Elite Events Pakistan",
      duration: "3 months",
      budget: "$50,000 - $75,000",
      challenges: [
        "Weather resistance and structural stability",
        "Acoustic design for different event zones",
        "Emergency evacuation planning",
        "Integration of modern AV systems"
      ],
      solutions: [
        "Implemented tensioned fabric structure with reinforced anchoring",
        "Created acoustic zones using strategic draping and sound barriers",
        "Designed multiple exit routes with clear signage systems",
        "Integrated hidden cable management for seamless AV installation"
      ],
      features: [
        "Modular design allowing for different configurations",
        "Climate control integration",
        "Professional lighting system",
        "High-quality sound acoustic treatment",
        "Luxury restroom facilities",
        "Catering preparation areas"
      ],
      gallery: [projectMarquee, projectMarquee, projectMarquee] // In real app, these would be different images
    },
    {
      id: 2,
      title: "Contemporary House Design",
      category: "Residential Architecture",
      image: projectHouse,
      description: "Modern residential design with sustainable features, open-plan layouts, and integrated landscape elements.",
      fullDescription: "This contemporary house design exemplifies modern living with a focus on sustainability and family functionality. The 3,500 sq ft home features an open-plan living concept that seamlessly integrates indoor and outdoor spaces. The design incorporates passive solar heating, rainwater harvesting, and energy-efficient systems throughout. Large windows and skylights maximize natural light while strategic overhangs provide optimal shading.",
      tools: ["AutoCAD", "Photoshop", "3D Rendering"],
      year: "2024",
      location: "Islamabad, Pakistan",
      client: "The Ahmad Family",
      duration: "6 months",
      budget: "$150,000 - $200,000",
      challenges: [
        "Sloping site with drainage issues",
        "Building regulations compliance",
        "Sustainable material sourcing",
        "Budget optimization"
      ],
      solutions: [
        "Designed stepped foundation following natural contours",
        "Worked closely with local authorities for approval",
        "Sourced eco-friendly materials from certified suppliers",
        "Value-engineered design without compromising quality"
      ],
      features: [
        "4 bedrooms with ensuite bathrooms",
        "Open-plan kitchen and living area",
        "Home office with separate entrance",
        "Covered outdoor entertaining area",
        "Solar panel ready roof design",
        "Rainwater collection system"
      ],
      gallery: [projectHouse, projectHouse, projectHouse]
    },
    {
      id: 3,
      title: "Furniture Showroom",
      category: "Commercial Interior",
      image: projectShowroom,
      description: "Contemporary furniture showroom design focusing on product display optimization and customer flow management.",
      fullDescription: "This 8,000 sq ft furniture showroom design maximizes product visibility while creating an inspiring shopping experience. The layout strategically guides customers through different furniture categories using visual merchandising principles and intuitive wayfinding. The design incorporates flexible display systems that can be reconfigured for different product launches and seasonal collections.",
      tools: ["AutoCAD", "Interior Design", "Lighting"],
      year: "2023",
      location: "Karachi, Pakistan",
      client: "Modern Living Furniture",
      duration: "4 months",
      budget: "$75,000 - $100,000",
      challenges: [
        "Maximizing product display in limited space",
        "Creating flexible layouts for changing inventory",
        "Lighting design for various furniture types",
        "Customer flow optimization"
      ],
      solutions: [
        "Implemented modular display systems",
        "Created themed room vignettes",
        "Designed layered lighting system",
        "Developed clear circulation paths with strategic focal points"
      ],
      features: [
        "Flexible modular display systems",
        "LED track lighting throughout",
        "Customer consultation areas",
        "Storage and warehouse integration",
        "Point-of-sale integration",
        "Interactive digital displays"
      ],
      gallery: [projectShowroom, projectShowroom, projectShowroom]
    },
    {
      id: 4,
      title: "Apartment Complex",
      category: "Residential Development",
      image: projectApartment,
      description: "Multi-story apartment building with modern amenities, sustainable design principles, and community spaces.",
      fullDescription: "This 24-unit apartment complex represents modern urban living with a focus on community and sustainability. The 4-story building features a mix of 1, 2, and 3-bedroom units, each designed for maximum natural light and cross-ventilation. The project incorporates shared amenities including a rooftop garden, fitness center, and community lounge area.",
      tools: ["AutoCAD", "Structural Design", "Planning"],
      year: "2023",
      location: "Lahore, Pakistan",
      client: "Urban Development Corporation",
      duration: "8 months",
      budget: "$500,000 - $750,000",
      challenges: [
        "Maximizing units while maintaining quality",
        "Parking and traffic management",
        "Structural efficiency",
        "Community space integration"
      ],
      solutions: [
        "Optimized unit layouts with shared walls",
        "Implemented automated parking system",
        "Used post-tensioned concrete for longer spans",
        "Created multi-purpose community spaces"
      ],
      features: [
        "24 residential units in various configurations",
        "Rooftop garden and recreation area",
        "Fitness center and community lounge",
        "Automated parking system",
        "Energy-efficient HVAC systems",
        "Secured entry and surveillance"
      ],
      gallery: [projectApartment, projectApartment, projectApartment]
    },
    {
      id: 5,
      title: "Premium Club Design",
      category: "Hospitality",
      image: projectClub,
      description: "Luxury club interior with sophisticated atmosphere, VIP areas, and state-of-the-art facilities.",
      fullDescription: "This exclusive members' club design creates an atmosphere of refined luxury and sophistication. The 12,000 sq ft space includes multiple dining areas, private meeting rooms, a cigar lounge, and recreational facilities. The design emphasizes privacy, comfort, and prestige while incorporating modern technology and sustainable practices.",
      tools: ["Interior Design", "Lighting", "Acoustics"],
      year: "2024",
      location: "Islamabad, Pakistan",
      client: "Elite Members Club",
      duration: "5 months",
      budget: "$200,000 - $300,000",
      challenges: [
        "Creating intimate spaces within large area",
        "Acoustic separation between zones",
        "Luxury material sourcing",
        "Technology integration"
      ],
      solutions: [
        "Used varied ceiling heights and partitions",
        "Implemented acoustic panels and sound masking",
        "Sourced premium materials from international suppliers",
        "Integrated smart building systems"
      ],
      features: [
        "Multiple dining and lounge areas",
        "Private meeting and conference rooms",
        "Cigar lounge with specialized ventilation",
        "Wine cellar and tasting room",
        "Recreational facilities",
        "Smart home automation systems"
      ],
      gallery: [projectClub, projectClub, projectClub]
    },
    {
      id: 6,
      title: "Landscape Architecture",
      category: "Landscape Design",
      image: projectLandscape,
      description: "Comprehensive landscape design with water features, walkways, and sustainable plant selection.",
      fullDescription: "This comprehensive landscape architecture project transforms a 5-acre site into a sustainable outdoor environment that complements the built structures. The design includes water features, walking trails, native plant gardens, and recreational areas. The project emphasizes water conservation, biodiversity, and low-maintenance landscaping solutions.",
      tools: ["Landscape Design", "Irrigation Planning"],
      year: "2023",
      location: "Lahore, Pakistan",
      client: "Green Spaces Development",
      duration: "4 months",
      budget: "$100,000 - $150,000",
      challenges: [
        "Soil quality and drainage issues",
        "Water conservation requirements",
        "Native plant integration",
        "Maintenance accessibility"
      ],
      solutions: [
        "Implemented soil improvement and drainage systems",
        "Designed efficient drip irrigation system",
        "Created plant palette with native species",
        "Designed maintenance paths and access points"
      ],
      features: [
        "Water features and retention ponds",
        "Walking trails and seating areas",
        "Native plant gardens",
        "Recreational spaces",
        "Efficient irrigation system",
        "Sustainable material selection"
      ],
      gallery: [projectLandscape, projectLandscape, projectLandscape]
    },
    {
      id: 7,
      title: "Modern Interior Design",
      category: "Interior Design",
      image: projectInterior,
      description: "Contemporary interior spaces with minimalist aesthetic, smart storage solutions, and natural lighting.",
      fullDescription: "This modern interior design project focuses on creating serene, functional spaces that maximize natural light and incorporate smart storage solutions. The design philosophy embraces minimalism while ensuring comfort and practicality. The project includes custom furniture design, integrated technology, and sustainable material selection throughout the 2,800 sq ft space.",
      tools: ["Interior Design", "Color Theory", "Space Planning"],
      year: "2024",
      location: "Karachi, Pakistan",
      client: "Tech Entrepreneur Family",
      duration: "3 months",
      budget: "$80,000 - $120,000",
      challenges: [
        "Maximizing storage in minimalist design",
        "Technology integration without visual clutter",
        "Natural light optimization",
        "Budget-conscious material selection"
      ],
      solutions: [
        "Designed built-in storage solutions",
        "Integrated technology into architectural elements",
        "Strategic window placement and light wells",
        "Mixed high-end and budget materials strategically"
      ],
      features: [
        "Custom built-in storage solutions",
        "Integrated smart home technology",
        "Natural material palette",
        "Maximized natural lighting",
        "Minimalist aesthetic",
        "Energy-efficient systems"
      ],
      gallery: [projectInterior, projectInterior, projectInterior]
    }
  ];