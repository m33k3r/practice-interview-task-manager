# Fix the launch checklist

The launch lead says the open count is wrong and applying All tasks sometimes hides completed work. Try switching views and completing a task.

- GET /api/tasks with no filter or `view=all` returns every task. Only `view=open` excludes completed work.
- Show the number of open tasks in either view. Keep it accurate after completing or reopening a task.
- A task completed in Open only disappears immediately after the save.
- Preserve the Apply interaction and verify both views with a mix of statuses.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
