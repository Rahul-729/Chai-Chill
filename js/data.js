/**
 * Chai & Chill — Centralized Outlet Data & Sample Catalogue
 * ---------------------------------------------------------------------------
 * Update café details, menu items, ₹ prices, facilities, offers, and events
 * right here. All pages read from `window.CHAI_CHILL_DATA`.
 */
window.CHAI_CHILL_DATA = {
  brand: {
    name: "Chai & Chill",
    tagline: "Good Chai. Great Ideas. Better Breaks.",
    demoNotice:
      "Sample Menu & Demo Ordering: Prices, availability, and bookings shown here are illustrative defaults until final café launch.",
    location: {
      short: "HSR Layout, Bangalore (Near Quad School of Technology)",
      addressLine1: "27th Main Road, Sector 1, HSR Layout",
      addressLine2: "Near Quad School of Technology, Bengaluru, Karnataka 560102",
      hours: "Daily: 8:00 AM – 11:00 PM",
      phone: "+91 80 4123 7890 (Sample)",
      email: "hello@chaiandchill.example (Sample)",
      mapQuery: "HSR+Layout+Sector+1+Bangalore"
    }
  },

  categories: [
    "All",
    "Chai",
    "Hot Coffee",
    "Cold Coffee & Other Drinks",
    "Snacks",
    "Sandwiches & Meals",
    "Desserts"
  ],

  /**
   * Sample menu items & indicative ₹ prices — edit freely once final menu is locked.
   */
  menu: [
    {
      id: "kulhad-masala-chai",
      name: "Kulhad Masala Chai",
      category: "Chai",
      price: 45,
      veg: true,
      bestseller: true,
      featured: true,
      image: "images/chai-collection.jpg",
      description:
        "Slow-brewed Assam CTC with crushed green cardamom, fresh ginger, and cinnamon served piping hot in a terracotta kulhad."
    },
    {
      id: "adrak-elaichi-chai",
      name: "Adrak Elaichi Kadak Chai",
      category: "Chai",
      price: 40,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/chai-collection.jpg",
      description:
        "Bold everyday ginger-cardamom chai crafted for morning lectures and evening code sprints."
    },
    {
      id: "kesar-badam-chai",
      name: "Kesar Badam Chai",
      category: "Chai",
      price: 65,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/chai-collection.jpg",
      description:
        "Creamy saffron-infused chai finished with toasted almond slivers."
    },
    {
      id: "hsr-filter-coffee",
      name: "Bengaluru Filter Kaapi",
      category: "Hot Coffee",
      price: 55,
      veg: true,
      bestseller: true,
      featured: true,
      image: "images/coffee-drinks.jpg",
      description:
        "Traditional Chikmagalur 80:20 decoction whisked with frothed farm milk in classic davara-tumbler style."
    },
    {
      id: "velvet-cappuccino",
      name: "Velvet Cappuccino",
      category: "Hot Coffee",
      price: 120,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/coffee-drinks.jpg",
      description:
        "Double-shot medium roast espresso topped with silky micro-foam."
    },
    {
      id: "salted-caramel-cold-coffee",
      name: "Caramel Cold Coffee",
      category: "Cold Coffee & Other Drinks",
      price: 145,
      veg: true,
      bestseller: true,
      featured: true,
      image: "images/coffee-drinks.jpg",
      description:
        "Chilled espresso blended with cream, ice, and house-made salted caramel drizzle."
    },
    {
      id: "peach-iced-tea",
      name: "Mint & Peach Iced Chai Cooler",
      category: "Cold Coffee & Other Drinks",
      price: 110,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/coffee-drinks.jpg",
      description:
        "Lightly brewed black tea shaken with ripe peach puree, fresh mint, and crushed ice."
    },
    {
      id: "bun-maska-chai-dip",
      name: "Warm Irani Bun Maska",
      category: "Snacks",
      price: 55,
      veg: true,
      bestseller: true,
      featured: true,
      image: "images/snacks-food.jpg",
      description:
        "Pillow-soft sweet milk bun generously layered with whipped cultured butter—made for dipping in masala chai."
    },
    {
      id: "crispy-punjabi-samosa",
      name: "Crispy Samosa Duo (2 pcs)",
      category: "Snacks",
      price: 60,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/snacks-food.jpg",
      description:
        "Flaky golden pastry filled with spiced potato and green peas, served with mint & tamarind chutneys."
    },
    {
      id: "bombay-masala-toastie",
      name: "HSR Bombay Grilled Sandwich",
      category: "Sandwiches & Meals",
      price: 135,
      veg: true,
      bestseller: true,
      featured: false,
      image: "images/snacks-food.jpg",
      description:
        "Three-layer sourdough toastie packed with spiced potato mash, crunchy veggies, green chutney, and melted cheese."
    },
    {
      id: "paneer-pesto-panini",
      name: "Herb Paneer & Pesto Melt",
      category: "Sandwiches & Meals",
      price: 165,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/snacks-food.jpg",
      description:
        "Grilled ciabatta stuffed with marinated malai paneer, basil pesto, roasted peppers, and mozzarella."
    },
    {
      id: "warm-fudge-brownie",
      name: "Warm Walnut Brownie & Vanilla",
      category: "Desserts",
      price: 140,
      veg: true,
      bestseller: true,
      featured: false,
      image: "images/desserts-chill.jpg",
      description:
        "Gooey dark-chocolate walnut brownie served warm with a scoop of Madagascar vanilla bean ice cream."
    },
    {
      id: "cardamom-pistachio-cake",
      name: "Cardamom Pistachio Tea Cake",
      category: "Desserts",
      price: 95,
      veg: true,
      bestseller: false,
      featured: false,
      image: "images/desserts-chill.jpg",
      description:
        "Moist butter sponge scented with green cardamom and topped with roasted pistachios."
    }
  ],

  facilities: [
    {
      title: "High-Speed Dual-Band Wi-Fi",
      badge: "Confirmed Facility (Sample Spec)",
      description:
        "Dedicated fiber Wi-Fi with separate guest bandwidth so video calls, git pushes, and study research stay smooth."
    },
    {
      title: "Power Outlets at Every Seat",
      badge: "Laptop Friendly",
      description:
        "Universal AC sockets and USB-C charging ports integrated under wall benches and communal study tables."
    },
    {
      title: "Quiet Study & Deep-Work Zone",
      badge: "Focus Area",
      description:
        "Acoustic-softened corner with warm brass task lamps designed for solo study, exam prep, and remote work."
    },
    {
      title: "Group & Project Tables",
      badge: "2–6 People",
      description:
        "Spacious oak tables near Quad School of Technology for hackathon brainstorming, study groups, and startup catch-ups."
    }
  ],

  offers: [
    {
      id: "quad-student-15",
      title: "Student Study Pass — 15% Off",
      badge: "Student ID Required",
      validity: "Mon–Fri • 9:00 AM – 5:00 PM (Sample Offer)",
      code: "STUDY15",
      description:
        "Show a valid college ID (including Quad School of Technology & nearby Bengaluru campuses) for 15% off drinks and snacks."
    },
    {
      id: "chai-bun-combo",
      title: "Chai + Bun Maska Break Combo",
      badge: "All-Day Value",
      validity: "Valid Daily • Sample Price ₹89",
      code: "CHAI89",
      description:
        "Pair any Kulhad Masala Chai or Adrak Chai with a Warm Irani Bun Maska for a quick study break."
    },
    {
      id: "chill-loyalty",
      title: "Chai & Chill Sip Stamps (Preview)",
      badge: "Loyalty Concept",
      validity: "In-Store Stamp Card / Future App",
      code: "SIP8",
      description:
        "Collect 7 beverage stamps and enjoy your 8th regular chai or filter coffee complimentary. Tracking launches with our live backend."
    }
  ],

  events: [
    {
      id: "board-game-thursday",
      title: "Unplug & Play: Board Game Evening",
      date: "Every Thursday",
      time: "6:30 PM – 9:30 PM",
      tag: "Community",
      description:
        "Catan, Uno, Chess, and Jenga over bottomless kulhad refills. Solo students and friend groups welcome."
    },
    {
      id: "hsr-open-mic",
      title: "Acoustic & Poetry Open Mic",
      date: "Saturday, Dec 26 (Sample)",
      time: "7:00 PM – 9:00 PM",
      tag: "Open Mic",
      description:
        "Intimate 5-minute slots for indie singers, spoken-word poets, and stand-up beginners from HSR Layout."
    },
    {
      id: "tech-chai-mixer",
      title: "Campus Builders & Chai Mixer",
      date: "Sunday, Jan 3 (Sample)",
      time: "4:00 PM – 6:30 PM",
      tag: "Meetup",
      description:
        "Casual lightning demos and chai networking for Quad School of Technology students and local HSR engineers."
    }
  ]
};
