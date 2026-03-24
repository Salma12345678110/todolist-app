<?php

namespace App\Repositories;

interface TaskRepositoryInterface
{
    /**
     * Get all tasks for a user.
     *
     * @param int $userId
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getAllTasks($userId);

    /**
     * Get a task by ID.
     *
     * @param int $id
     * @param int $userId
     * @return \App\Models\Task
     */
    public function getTaskById($id, $userId);

    /**
     * Create a new task.
     *
     * @param array $data
     * @return \App\Models\Task
     */
    public function createTask(array $data);

    /**
     * Update an existing task.
     *
     * @param int $id
     * @param array $data
     * @param int $userId
     * @return \App\Models\Task
     */
    public function updateTask($id, array $data, $userId);

    /**
     * Delete a task.
     *
     * @param int $id
     * @param int $userId
     * @return bool
     */
    public function deleteTask($id, $userId);
}