if Task.none?
  Task.create!(title: "Check DNS", owner: "Morgan", done: false)
  Task.create!(title: "Approve copy", owner: "Kai", done: true)
  Task.create!(title: "Test checkout", owner: "Kai", done: false)
  Task.create!(title: "Publish notes", owner: "Rae", done: true)
end
