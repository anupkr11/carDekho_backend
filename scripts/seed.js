const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Car = require('../src/models/Car.model');

const cars = [
  {
    make: 'Maruti Suzuki',
    model: 'Swift',
    variant: 'VXI',
    price: 650000,
    fuelType: 'Petrol',
    segment: 'Hatchback',
    seats: 5,
    mileage: 22.38,
    safetyRating: 2,
    transmission: 'Manual',
    specs: {
      engine: '1.2L DualJet',
      power: '89 bhp',
      bootSpace: '268L',
      touchscreen: 'No',
      sunroof: 'No'
    },
    avgRating: 4.2
  },
  {
    make: 'Maruti Suzuki',
    model: 'Swift',
    variant: 'ZXI Plus AMT',
    price: 850000,
    fuelType: 'Petrol',
    segment: 'Hatchback',
    seats: 5,
    mileage: 22.56,
    safetyRating: 2,
    transmission: 'Automatic',
    specs: {
      engine: '1.2L DualJet',
      power: '89 bhp',
      bootSpace: '268L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.1
  },
  {
    make: 'Hyundai',
    model: 'i20',
    variant: 'Asta (O)',
    price: 980000,
    fuelType: 'Petrol',
    segment: 'Hatchback',
    seats: 5,
    mileage: 19.7,
    safetyRating: 3,
    transmission: 'Manual',
    specs: {
      engine: '1.2L Kappa',
      power: '82 bhp',
      bootSpace: '311L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.3
  },
  {
    make: 'Tata',
    model: 'Altroz',
    variant: 'XZ Plus',
    price: 880000,
    fuelType: 'Petrol',
    segment: 'Hatchback',
    seats: 5,
    mileage: 18.5,
    safetyRating: 5,
    transmission: 'Manual',
    specs: {
      engine: '1.2L Revotron',
      power: '86 bhp',
      bootSpace: '345L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.4
  },
  {
    make: 'Tata',
    model: 'Altroz EV',
    variant: 'XM Plus',
    price: 1400000,
    fuelType: 'Electric',
    segment: 'Hatchback',
    seats: 5,
    mileage: 300,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      battery: '30.2 kWh',
      power: '127 bhp',
      bootSpace: '345L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.5
  },
  {
    make: 'Hyundai',
    model: 'Grand i10 Nios',
    variant: 'Asta CNG',
    price: 820000,
    fuelType: 'CNG',
    segment: 'Hatchback',
    seats: 5,
    mileage: 27.3,
    safetyRating: 2,
    transmission: 'Manual',
    specs: {
      engine: '1.2L Bi-Fuel',
      power: '68 bhp',
      bootSpace: '260L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.0
  },
  {
    make: 'Honda',
    model: 'Amaze',
    variant: 'VX',
    price: 920000,
    fuelType: 'Petrol',
    segment: 'Sedan',
    seats: 5,
    mileage: 18.6,
    safetyRating: 4,
    transmission: 'Manual',
    specs: {
      engine: '1.2L i-VTEC',
      power: '89 bhp',
      bootSpace: '420L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.2
  },
  {
    make: 'Hyundai',
    model: 'Verna',
    variant: 'SX',
    price: 1300000,
    fuelType: 'Petrol',
    segment: 'Sedan',
    seats: 5,
    mileage: 18.6,
    safetyRating: 5,
    transmission: 'Manual',
    specs: {
      engine: '1.5L MPi',
      power: '113 bhp',
      bootSpace: '528L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.5
  },
  {
    make: 'Hyundai',
    model: 'Verna',
    variant: 'SX (O) Turbo DCT',
    price: 1750000,
    fuelType: 'Petrol',
    segment: 'Sedan',
    seats: 5,
    mileage: 20.0,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '1.5L Turbo GDi',
      power: '158 bhp',
      bootSpace: '528L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.7
  },
  {
    make: 'Honda',
    model: 'City',
    variant: 'ZX CVT',
    price: 1600000,
    fuelType: 'Petrol',
    segment: 'Sedan',
    seats: 5,
    mileage: 18.4,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '1.5L i-VTEC',
      power: '119 bhp',
      bootSpace: '506L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.6
  },
  {
    make: 'Skoda',
    model: 'Slavia',
    variant: 'Style 1.0 TSI',
    price: 1480000,
    fuelType: 'Petrol',
    segment: 'Sedan',
    seats: 5,
    mileage: 19.47,
    safetyRating: 5,
    transmission: 'Manual',
    specs: {
      engine: '1.0L TSI',
      power: '114 bhp',
      bootSpace: '521L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.5
  },
  {
    make: 'Tata',
    model: 'Nexon',
    variant: 'Creative Plus',
    price: 1150000,
    fuelType: 'Petrol',
    segment: 'SUV',
    seats: 5,
    mileage: 17.4,
    safetyRating: 5,
    transmission: 'Manual',
    specs: {
      engine: '1.2L Turbocharged',
      power: '118 bhp',
      bootSpace: '350L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.4
  },
  {
    make: 'Tata',
    model: 'Nexon EV',
    variant: 'Empowered Plus LR',
    price: 1900000,
    fuelType: 'Electric',
    segment: 'SUV',
    seats: 5,
    mileage: 465,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      battery: '40.5 kWh',
      power: '143 bhp',
      bootSpace: '350L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.7
  },
  {
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX Tech',
    price: 1600000,
    fuelType: 'Petrol',
    segment: 'SUV',
    seats: 5,
    mileage: 16.8,
    safetyRating: 3,
    transmission: 'Manual',
    specs: {
      engine: '1.5L MPi',
      power: '113 bhp',
      bootSpace: '433L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.5
  },
  {
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX (O) Diesel AT',
    price: 2000000,
    fuelType: 'Diesel',
    segment: 'SUV',
    seats: 5,
    mileage: 19.1,
    safetyRating: 3,
    transmission: 'Automatic',
    specs: {
      engine: '1.5L CRDi',
      power: '114 bhp',
      bootSpace: '433L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.4
  },
  {
    make: 'Kia',
    model: 'Seltos',
    variant: 'HTX',
    price: 1520000,
    fuelType: 'Petrol',
    segment: 'SUV',
    seats: 5,
    mileage: 17.0,
    safetyRating: 3,
    transmission: 'Manual',
    specs: {
      engine: '1.5L Smartstream',
      power: '113 bhp',
      bootSpace: '433L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.5
  },
  {
    make: 'Mahindra',
    model: 'XUV700',
    variant: 'AX7',
    price: 2150000,
    fuelType: 'Petrol',
    segment: 'SUV',
    seats: 7,
    mileage: 13.0,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '2.0L mStallion Turbo',
      power: '197 bhp',
      bootSpace: '240L (with 3rd row up)',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.8
  },
  {
    make: 'Mahindra',
    model: 'XUV700',
    variant: 'AX7 L Diesel AWD',
    price: 2600000,
    fuelType: 'Diesel',
    segment: 'SUV',
    seats: 7,
    mileage: 14.5,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '2.2L mHawk Diesel',
      power: '182 bhp',
      bootSpace: '240L (with 3rd row up)',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.9
  },
  {
    make: 'Maruti Suzuki',
    model: 'Brezza',
    variant: 'ZXI CNG',
    price: 1200000,
    fuelType: 'CNG',
    segment: 'SUV',
    seats: 5,
    mileage: 25.51,
    safetyRating: 4,
    transmission: 'Manual',
    specs: {
      engine: '1.5L Smart Hybrid',
      power: '87 bhp',
      bootSpace: '328L',
      touchscreen: 'Yes',
      sunroof: 'Yes'
    },
    avgRating: 4.1
  },
  {
    make: 'Toyota',
    model: 'Fortuner',
    variant: '2.8 4x4 AT',
    price: 4100000,
    fuelType: 'Diesel',
    segment: 'SUV',
    seats: 7,
    mileage: 10.0,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '2.8L GD Turbo Diesel',
      power: '201 bhp',
      bootSpace: '296L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.8
  },
  {
    make: 'Maruti Suzuki',
    model: 'Ertiga',
    variant: 'ZXI Plus',
    price: 1150000,
    fuelType: 'Petrol',
    segment: 'MUV',
    seats: 7,
    mileage: 20.51,
    safetyRating: 3,
    transmission: 'Manual',
    specs: {
      engine: '1.5L K15C Smart Hybrid',
      power: '102 bhp',
      bootSpace: '209L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.2
  },
  {
    make: 'Maruti Suzuki',
    model: 'Ertiga',
    variant: 'VXI CNG',
    price: 1080000,
    fuelType: 'CNG',
    segment: 'MUV',
    seats: 7,
    mileage: 26.11,
    safetyRating: 3,
    transmission: 'Manual',
    specs: {
      engine: '1.5L K15C CNG',
      power: '87 bhp',
      bootSpace: '209L',
      touchscreen: 'No',
      sunroof: 'No'
    },
    avgRating: 4.3
  },
  {
    make: 'Toyota',
    model: 'Innova Crysta',
    variant: '2.4 VX',
    price: 2450000,
    fuelType: 'Diesel',
    segment: 'MUV',
    seats: 7,
    mileage: 12.0,
    safetyRating: 5,
    transmission: 'Manual',
    specs: {
      engine: '2.4L GD Diesel',
      power: '148 bhp',
      bootSpace: '300L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.7
  },
  {
    make: 'Toyota',
    model: 'Innova Hycross',
    variant: 'ZX (O) Hybrid',
    price: 3050000,
    fuelType: 'Petrol',
    segment: 'MUV',
    seats: 7,
    mileage: 23.24,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      engine: '2.0L TNGA 5th Gen Hybrid',
      power: '184 bhp',
      bootSpace: '300L',
      touchscreen: 'Yes',
      sunroof: 'Yes (Panoramic)'
    },
    avgRating: 4.9
  },
  {
    make: 'MG',
    model: 'ZS EV',
    variant: 'Exclusive',
    price: 2400000,
    fuelType: 'Electric',
    segment: 'SUV',
    seats: 5,
    mileage: 461,
    safetyRating: 5,
    transmission: 'Automatic',
    specs: {
      battery: '50.3 kWh',
      power: '174 bhp',
      bootSpace: '470L',
      touchscreen: 'Yes',
      sunroof: 'Yes (Panoramic)'
    },
    avgRating: 4.6
  },
  {
    make: 'Mahindra',
    model: 'Thar',
    variant: 'LX Hard Top Diesel',
    price: 1650000,
    fuelType: 'Diesel',
    segment: 'SUV',
    seats: 4,
    mileage: 15.2,
    safetyRating: 4,
    transmission: 'Manual',
    specs: {
      engine: '2.2L mHawk Diesel',
      power: '130 bhp',
      bootSpace: '150L',
      touchscreen: 'Yes',
      sunroof: 'No'
    },
    avgRating: 4.7
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing cars
    await Car.deleteMany();
    console.log('Cleared existing cars.');

    // Seed cars
    const createdCars = await Car.insertMany(cars);
    console.log(`Seeded ${createdCars.length} cars successfully!`);

    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
