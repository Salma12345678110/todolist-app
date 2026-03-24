<?php

namespace App\Services;

use App\Repositories\TaskRepositoryInterface;
use App\Events\TaskCreated;

class TaskService
{
    protected $taskRepository;

    /**
     * TaskService constructor.
     *
     * @param TaskRepositoryInterface $taskRepository
     */
    public function __construct(TaskRepositoryInterface $taskRepository)
    {
        $this->taskRepository = $taskRepository;
    }

    /**
     * Get all tasks for a user.
     *
     * @param int $userId
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getAllTasks($userId)
    {
        return $this->taskRepository->getAllTasks($userId);
    }

    /**
     * Get a task by ID.
     *
     * @param int $id
     * @param int $userId
     * @return \App\Models\Task
     */
    public function getTaskById($id, $userId)
    {
        return $this->taskRepository->getTaskById($id, $userId);
    }

    /**
     * Create a new task.
     *
     * @param array $data
     * @param int $userId
     * @return \App\Models\Task
     */
    public function createTask(array $data, $userId)
    {
        $data['user_id'] = $userId;
        $task = $this->taskRepository->createTask($data);
        
        // Broadcast event for real-time notifications
        event(new TaskCreated($task));
        
        return $task;
    }

    /**
     * Update an existing task.
     *
     * @param int $id
     * @param array $data
     * @param int $userId
     * @return \App\Models\Task
     */
    public function updateTask($id, array $data, $userId)
    {
        return $this->taskRepository->updateTask($id, $data, $userId);
    }

    /**
     * Delete a task.
     *
     * @param int $id
     * @param int $userId
     * @return bool
     */
    public function deleteTask($id, $userId)
    {
        return $this->taskRepository->deleteTask($id, $userId);
    }
}