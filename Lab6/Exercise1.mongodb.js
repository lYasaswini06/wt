// Lab Sheet 6: MongoDB Basic Commands - VIT-AP UNIVERSITY
// Student: LINGINENI YASASWINI | Reg: 23BCE8928
// Faculty: Prof. S.Gopikrishnan | School: SCOPE

// ===== 1. CREATE & SELECT DATABASE 'vehicles' =====
use vehicles

// ===== 2. DISPLAY ALL DATABASES =====
show dbs

// ===== 3. CREATE COLLECTIONS (CAPPED two_wheelers) =====
db.createCollection("two_wheelers", { capped: true, size: 1000000 })
db.createCollection("four_wheelers")

// ===== 4. ADD 5 TWO-WHEELER DETAILS =====
db.two_wheelers.insertMany([
  {
    bike_name: "Pulsar",
    model: "gear",
    category: "150cc",
    colors_available: ["red", "black", "blue"],
    manufacturer: "Bajaj",
    performance: 8.5,
    timestamp: ISODate("2023-01-15"),
    price: 125000
  },
  {
    bike_name: "Shine",
    model: "gearless", 
    category: "125cc",
    colors_available: ["red", "blue", "silver"],
    manufacturer: "Honda",
    performance: 7.8,
    timestamp: ISODate("2022-06-20"),
    price: 85000
  },
  {
    bike_name: "Apache",
    model: "gear",
    category: "200cc",
    colors_available: ["black", "sport red"],
    manufacturer: "TVS",
    performance: 9.2,
    timestamp: ISODate("2023-03-10"),
    price: 165000
  },
  {
    bike_name: "Activa",
    model: "gearless",
    category: "125cc", 
    colors_available: ["matte black", "pearl white"],
    manufacturer: "Honda",
    performance: 7.2,
    timestamp: ISODate("2021-11-05"),
    price: 78000
  },
  {
    bike_name: "FZS",
    model: "gear",
    category: "150cc",
    colors_available: ["racing blue", "dark knight"],
    manufacturer: "Yamaha",
    performance: 8.7,
    timestamp: ISODate("2023-08-12"),
    price: 135000
  }
])

// ===== 5. ADD 5 FOUR-WHEELER DETAILS =====
db.four_wheelers.insertMany([
  {
    vehicle_name: "Swift",
    model: "own",
    category: "car",
    variants: ["vxi", "zxi", "petrol"],
    manufacturer: "Maruti",
    performance: 8.1,
    timestamp: ISODate("2023-02-20"),
    price: 750000
  },
  {
    vehicle_name: "Innova",
    model: "own",
    category: "car",
    variants: ["diesel", "petrol"],
    manufacturer: "Toyota",
    performance: 8.9,
    timestamp: ISODate("2022-09-15"),
    price: 2200000
  },
  {
    vehicle_name: "Eicher Pro",
    model: "commercial",
    category: "mini truck",
    variants: ["diesel"],
    manufacturer: "Eicher",
    performance: 7.5,
    timestamp: ISODate("2023-04-08"),
    price: 1250000
  },
  {
    vehicle_name: "Creta",
    model: "own",
    category: "car",
    variants: ["diesel", "petrol"],
    manufacturer: "Hyundai",
    performance: 8.4,
    timestamp: ISODate("2023-07-22"),
    price: 1400000
  },
  {
    vehicle_name: "Ashok Leyland",
    model: "commercial",
    category: "heavy truck",
    variants: ["diesel"],
    manufacturer: "Ashok Leyland",
    performance: 7.9,
    timestamp: ISODate("2022-12-30"),
    price: 3500000
  }
])

// ===== 6. DISPLAY ALL DOCUMENTS IN BOTH COLLECTIONS =====
db.two_wheelers.find().pretty()
db.four_wheelers.find().pretty()

// ===== 7. DISPLAY ONLY VEHICLE NAME & PRICE (ALL COLLECTIONS) =====
db.two_wheelers.find({}, { bike_name: 1, price: 1, _id: 0 })
db.four_wheelers.find({}, { vehicle_name: 1, price: 1, _id: 0 })

// ===== 8. TWO-WHEELERS FROM PARTICULAR COMPANY (Honda) =====
db.two_wheelers.find({ manufacturer: "Honda" })

// ===== 9. FOUR-WHEELERS WITH DIESEL VARIANTS =====
db.four_wheelers.find({ variants: "diesel" })

// ===== 10. VEHICLES WITH PERFORMANCE > 5 =====
db.two_wheelers.find(
  { performance: { $gt: 5 } },
  { bike_name: 1, category: 1, manufacturer: 1, _id: 0 }
)
db.four_wheelers.find(
  { performance: { $gt: 5 } },
  { vehicle_name: 1, category: 1, manufacturer: 1, _id: 0 }
)
