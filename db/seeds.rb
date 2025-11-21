# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

Doctor.create!([
  { name: "Dr. Ayse Yilmaz", specialty: "Kardiyoloji" },
  { name: "Dr. Mehmet Demir", specialty: "Noroloji" },
  { name: "Dr. Fatma Kaya", specialty: "Dahiliye" },
  { name: "Dr. Ali Vural", specialty: "Ortopedi" }
])

Patient.create!([
  { name: "Ahmet Yildiz", email: "ahmet@example.com" },
  { name: "Zeynep Celik", email: "zeynep@example.com" }
])

puts "Seed data created successfully!"
