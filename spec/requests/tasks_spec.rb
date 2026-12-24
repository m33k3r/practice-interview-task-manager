require_relative "../rails_helper"

RSpec.describe "Launch checklist", type: :request do
  let!(:record) { Task.create!(title: "Check DNS", owner: "Morgan", done: false) }


  it "lists the saved task" do
    get "/api/tasks"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "completes an open task" do
    patch "/api/tasks/#{record.id}/toggle"
    expect(record.reload.done).to be(true)
  end
end
