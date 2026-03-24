<?php

namespace App\Repositories;

use App\Models\Task;

class TaskRepository implements TaskRepositoryInterface
{
    /**
     * {@inheritdoc}
     */
    public function getAllTasks($userId)
    {
        return Task::where('user_id', $userId)->latest()->get();
    }

    /**
     * {@inheritdoc}
     */
    public function getTaskById($id, $userId)
    {
        return Task::where('id', $id)->where('user_id', $userId)->firstOrFail();
    }

    /**
     * {@inheritdoc}
     */
    public function createTask(array $data)
    {
        return Task::create($data);
    }

    /**
     * {@inheritdoc}
     */
    public function updateTask($id, array $data, $userId)
    {
        $task = $this->getTaskById($id, $userId);
        $task->update($data);
        return $task;
    }

    /**
     * {@inheritdoc}
     */
    public function deleteTask($id, $userId)
    {
        $task = $this->getTaskById($id, $userId);
        return $task->delete();
    }
}