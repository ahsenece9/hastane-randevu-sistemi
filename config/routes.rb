Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  namespace :api do
    resources :appointments, only: [:create, :show]
    get 'doctors/available', to: 'doctors#available'
  end

  # Defines the root path route ("/")
  # root "posts#index"
end
