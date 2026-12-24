class CreateTasks < ActiveRecord::Migration[8.1]
  def change
    create_table :tasks do |t|
      t.string :title, null: false
      t.string :owner, null: false
      t.boolean :done, null: false
      t.timestamps
    end

  end
end
