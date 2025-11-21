class Api::DoctorsController < ApplicationController
  def available
    # For simplicity, assuming all doctors are available or just listing all
    @doctors = Doctor.all
    render json: @doctors
  end
end
