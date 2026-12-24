class Task < ApplicationRecord
  validates :title, :owner, presence: true

  scope :open_work, -> { where(done: false) }
end
