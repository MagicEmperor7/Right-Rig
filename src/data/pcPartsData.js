export const pcPartsData = {
  cpu: [
    {
      id: 'cpu-1',
      name: 'AMD Ryzen 7 7700X',
      brand: 'AMD',
      price: 299,
      socket: 'AM5',
      tdp: 105,
      performanceScore: 85,
      rating: 4.5,
      specs: {
        cores: '8',
        threads: '16',
        baseClock: '4.5 GHz',
        boostClock: '5.4 GHz'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'cpu-2',
      name: 'Intel Core i5-13600K',
      brand: 'Intel',
      price: 319,
      socket: 'LGA1700',
      tdp: 125,
      performanceScore: 82,
      rating: 4.4,
      specs: {
        cores: '14',
        threads: '20',
        baseClock: '3.5 GHz',
        boostClock: '5.1 GHz'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'cpu-3',
      name: 'AMD Ryzen 5 7600X',
      brand: 'AMD',
      price: 229,
      socket: 'AM5',
      tdp: 105,
      performanceScore: 78,
      rating: 4.3,
      specs: {
        cores: '6',
        threads: '12',
        baseClock: '4.7 GHz',
        boostClock: '5.3 GHz'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'cpu-4',
      name: 'Intel Core i7-13700K',
      brand: 'Intel',
      price: 409,
      socket: 'LGA1700',
      tdp: 125,
      performanceScore: 88,
      rating: 4.6,
      specs: {
        cores: '16',
        threads: '24',
        baseClock: '3.4 GHz',
        boostClock: '5.4 GHz'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  motherboard: [
    {
      id: 'mb-1',
      name: 'ASUS ROG STRIX B650-A GAMING WIFI',
      brand: 'ASUS',
      price: 229,
      socket: 'AM5',
      memoryType: ['DDR5'],
      performanceScore: 75,
      rating: 4.4,
      specs: {
        formFactor: 'ATX',
        memorySlots: '4',
        maxMemory: '128GB',
        wifi: 'Yes'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'mb-2',
      name: 'MSI MAG B660 TOMAHAWK WIFI DDR4',
      brand: 'MSI',
      price: 189,
      socket: 'LGA1700',
      memoryType: ['DDR4'],
      performanceScore: 72,
      rating: 4.2,
      specs: {
        formFactor: 'ATX',
        memorySlots: '4',
        maxMemory: '128GB',
        wifi: 'Yes'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'mb-3',
      name: 'Gigabyte B650 AORUS ELITE AX',
      brand: 'Gigabyte',
      price: 199,
      socket: 'AM5',
      memoryType: ['DDR5'],
      performanceScore: 73,
      rating: 4.3,
      specs: {
        formFactor: 'ATX',
        memorySlots: '4',
        maxMemory: '128GB',
        wifi: 'Yes'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  memory: [
    {
      id: 'ram-1',
      name: 'Corsair Vengeance LPX 32GB (2x16GB) DDR4-3200',
      brand: 'Corsair',
      price: 89,
      type: 'DDR4',
      performanceScore: 70,
      rating: 4.5,
      specs: {
        capacity: '32GB',
        speed: '3200 MHz',
        latency: 'CL16',
        voltage: '1.35V'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'ram-2',
      name: 'G.Skill Trident Z5 32GB (2x16GB) DDR5-6000',
      brand: 'G.Skill',
      price: 179,
      type: 'DDR5',
      performanceScore: 85,
      rating: 4.4,
      specs: {
        capacity: '32GB',
        speed: '6000 MHz',
        latency: 'CL36',
        voltage: '1.35V'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'ram-3',
      name: 'Kingston Fury Beast 16GB (2x8GB) DDR4-3200',
      brand: 'Kingston',
      price: 45,
      type: 'DDR4',
      performanceScore: 65,
      rating: 4.2,
      specs: {
        capacity: '16GB',
        speed: '3200 MHz',
        latency: 'CL16',
        voltage: '1.35V'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  storage: [
    {
      id: 'ssd-1',
      name: 'Samsung 980 PRO 1TB NVMe SSD',
      brand: 'Samsung',
      price: 89,
      performanceScore: 90,
      rating: 4.6,
      specs: {
        capacity: '1TB',
        interface: 'NVMe PCIe 4.0',
        readSpeed: '7,000 MB/s',
        writeSpeed: '5,000 MB/s'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'ssd-2',
      name: 'Western Digital Black SN770 2TB NVMe SSD',
      brand: 'Western Digital',
      price: 149,
      performanceScore: 85,
      rating: 4.4,
      specs: {
        capacity: '2TB',
        interface: 'NVMe PCIe 4.0',
        readSpeed: '5,150 MB/s',
        writeSpeed: '4,850 MB/s'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'hdd-1',
      name: 'Seagate Barracuda 2TB 7200RPM',
      brand: 'Seagate',
      price: 54,
      performanceScore: 45,
      rating: 4.1,
      specs: {
        capacity: '2TB',
        interface: 'SATA 6Gb/s',
        rpm: '7200 RPM',
        cache: '256MB'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  gpu: [
    {
      id: 'gpu-1',
      name: 'NVIDIA GeForce RTX 4070',
      brand: 'NVIDIA',
      price: 599,
      powerRequirement: 200,
      powerConsumption: 200,
      length: 267,
      performanceScore: 85,
      rating: 4.5,
      specs: {
        memory: '12GB GDDR6X',
        baseClock: '1920 MHz',
        boostClock: '2475 MHz',
        rayTracing: 'Yes'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'gpu-2',
      name: 'AMD Radeon RX 7800 XT',
      brand: 'AMD',
      price: 499,
      powerRequirement: 263,
      powerConsumption: 263,
      length: 276,
      performanceScore: 82,
      rating: 4.3,
      specs: {
        memory: '16GB GDDR6',
        baseClock: '1295 MHz',
        boostClock: '2430 MHz',
        rayTracing: 'Yes'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'gpu-3',
      name: 'NVIDIA GeForce RTX 4060',
      brand: 'NVIDIA',
      price: 299,
      powerRequirement: 115,
      powerConsumption: 115,
      length: 244,
      performanceScore: 75,
      rating: 4.2,
      specs: {
        memory: '8GB GDDR6',
        baseClock: '1830 MHz',
        boostClock: '2460 MHz',
        rayTracing: 'Yes'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  psu: [
    {
      id: 'psu-1',
      name: 'Corsair RM750x 750W 80+ Gold',
      brand: 'Corsair',
      price: 119,
      wattage: 750,
      performanceScore: 80,
      rating: 4.6,
      specs: {
        efficiency: '80+ Gold',
        modular: 'Fully Modular',
        warranty: '10 Years',
        fanless: 'Zero RPM Mode'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'psu-2',
      name: 'EVGA SuperNOVA 650 G5 650W 80+ Gold',
      brand: 'EVGA',
      price: 89,
      wattage: 650,
      performanceScore: 75,
      rating: 4.4,
      specs: {
        efficiency: '80+ Gold',
        modular: 'Fully Modular',
        warranty: '10 Years',
        fanless: 'Eco Mode'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'psu-3',
      name: 'Seasonic Focus GX-850 850W 80+ Gold',
      brand: 'Seasonic',
      price: 149,
      wattage: 850,
      performanceScore: 85,
      rating: 4.7,
      specs: {
        efficiency: '80+ Gold',
        modular: 'Fully Modular',
        warranty: '10 Years',
        fanless: 'Fanless Mode'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  case: [
    {
      id: 'case-1',
      name: 'Fractal Design Define 7',
      brand: 'Fractal Design',
      price: 169,
      gpuClearance: 315,
      cpuCoolerClearance: 185,
      performanceScore: 80,
      rating: 4.5,
      specs: {
        formFactor: 'Mid Tower',
        motherboardSupport: 'ATX, mATX, ITX',
        frontPorts: 'USB-C, USB 3.0',
        sidePanels: 'Tempered Glass'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'case-2',
      name: 'NZXT H5 Flow',
      brand: 'NZXT',
      price: 89,
      gpuClearance: 365,
      cpuCoolerClearance: 165,
      performanceScore: 75,
      rating: 4.3,
      specs: {
        formFactor: 'Mid Tower',
        motherboardSupport: 'ATX, mATX, ITX',
        frontPorts: 'USB-C, USB 3.0',
        sidePanels: 'Tempered Glass'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'case-3',
      name: 'Corsair 4000D Airflow',
      brand: 'Corsair',
      price: 104,
      gpuClearance: 360,
      cpuCoolerClearance: 170,
      performanceScore: 78,
      rating: 4.4,
      specs: {
        formFactor: 'Mid Tower',
        motherboardSupport: 'ATX, mATX, ITX',
        frontPorts: 'USB-C, USB 3.0',
        sidePanels: 'Tempered Glass'
      },
      image: '/api/placeholder/200/150'
    }
  ],

  cooling: [
    {
      id: 'cooler-1',
      name: 'Noctua NH-D15',
      brand: 'Noctua',
      price: 109,
      type: 'Air Cooler',
      height: 165,
      performanceScore: 85,
      rating: 4.7,
      specs: {
        type: 'Dual Tower Air Cooler',
        fans: '2x 140mm',
        tdpRating: '250W',
        noise: '24.6 dB(A)'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'cooler-2',
      name: 'Corsair H100i RGB PLATINUM',
      brand: 'Corsair',
      price: 159,
      type: 'Liquid Cooler',
      height: 27,
      performanceScore: 88,
      rating: 4.4,
      specs: {
        type: '240mm AIO Liquid Cooler',
        fans: '2x 120mm RGB',
        tdpRating: '300W',
        noise: '37 dB(A)'
      },
      image: '/api/placeholder/200/150'
    },
    {
      id: 'cooler-3',
      name: 'be quiet! Dark Rock 4',
      brand: 'be quiet!',
      price: 74,
      type: 'Air Cooler',
      height: 159,
      performanceScore: 80,
      rating: 4.5,
      specs: {
        type: 'Single Tower Air Cooler',
        fans: '1x 135mm',
        tdpRating: '200W',
        noise: '21.4 dB(A)'
      },
      image: '/api/placeholder/200/150'
    }
  ]
}