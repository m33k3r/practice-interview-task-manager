class TasksController < ApplicationController
  def index
    tasks = Task.order(:id)
    tasks = tasks.open_work if params[:view].present?
    render json: tasks
  end

  def toggle
    task = Task.find(params[:id])
    task.update!(done: !task.done?)
    render json: task
  end

end
