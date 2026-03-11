// Lab Sheet 6: MongoDB Basic Commands - ZOO DATABASE
// Student: LINGINENI YASASWINI 23BCE8928  
// VIT-AP UNIVERSITY

// ===== ZOO DATABASE =====
use animal

// 1. Create Collections
db.createCollection("wild_animals", { capped: true, size: 1000000 })
db.createCollection("domestic_animals")

// 2. Insert 5 Wild Animals
db.wild_animals.insertMany([
  {animal_name: "Tiger", nature: "harm", favorite_foods: ["deer", "wild boar"], care_taker_name: "Ravi Kumar", life_span: 15, timestamp: ISODate("2022-05-10"), expenses: 50000},
  {animal_name: "Lion", nature: "harm", favorite_foods: ["meat", "zebra"], care_taker_name: "Priya Sharma", life_span: 12, timestamp: ISODate("2021-08-15"), expenses: 45000},
  {animal_name: "Elephant", nature: "harmless", favorite_foods: ["grass", "leaves", "fruits"], care_taker_name: "Anil Reddy", life_span: 60, timestamp: ISODate("2020-03-22"), expenses: 80000},
  {animal_name: "Bear", nature: "harm", favorite_foods: ["honey", "fish", "berries"], care_taker_name: "Sita Devi", life_span: 25, timestamp: ISODate("2023-01-18"), expenses: 35000},
  {animal_name: "Giraffe", nature: "harmless", favorite_foods: ["leaves", "acacia"], care_taker_name: "Ravi Kumar", life_span: 20, timestamp: ISODate("2022-11-05"), expenses: 42000}
])

// 3. Insert 5 Domestic Animals
db.domestic_animals.insertMany([
  {animal_name: "Dog", gender: "male", favorite_foods: ["meat", "rice"], animal_petname: "Bruno", life_span: 12, timestamp: ISODate("2023-02-14"), expenses: 15000},
  {animal_name: "Cat", gender: "female", favorite_foods: ["fish", "milk"], animal_petname: "Whiskers", life_span: 15, timestamp: ISODate("2022-07-20"), expenses: 12000},
  {animal_name: "Cow", gender: "female", favorite_foods: ["grass", "hay"], animal_petname: "Lakshmi", life_span: 20, timestamp: ISODate("2021-09-10"), expenses: 25000},
  {animal_name: "Horse", gender: "male", favorite_foods: ["grass", "oats"], animal_petname: "Thunder", life_span: 25, timestamp: ISODate("2023-04-05"), expenses: 30000},
  {animal_name: "Rabbit", gender: "female", favorite_foods: ["carrots", "grass"], animal_petname: "Bunny", life_span: 8, timestamp: ISODate("2022-12-12"), expenses: 8000}
])

// 4. Query 6: Display All Documents
db.wild_animals.find().pretty()
db.domestic_animals.find().pretty()

// 5. Query 7: Animal Name & Expenses Only
db.wild_animals.find({}, { animal_name: 1, expenses: 1, _id: 0 })
db.domestic_animals.find({}, { animal_name: 1, expenses: 1, _id: 0 })

// 6. Query 8: Domestic Animals (life_span: 15)
db.domestic_animals.find({ life_span: 15 })

// 7. Query 9: Wild Animals (Ravi Kumar)
db.wild_animals.find({ care_taker_name: "Ravi Kumar" })

// 8. Query 10: Life Span > 5
db.wild_animals.find({ life_span: { $gt: 5 } }, { animal_name: 1, favorite_foods: 1, expenses: 1, _id: 0 })
db.domestic_animals.find({ life_span: { $gt: 5 } }, { animal_name: 1, favorite_foods: 1, expenses: 1, _id: 0 })
