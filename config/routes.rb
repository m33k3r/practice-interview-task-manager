Rails.application.routes.draw do
  scope :api do
    resources :tasks, only: [:index] do
      patch :toggle, on: :member
    end

  end
end
