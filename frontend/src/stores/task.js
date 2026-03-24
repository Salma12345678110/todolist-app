import { defineStore } from 'pinia'
import api from '@/config/api'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    loading: false
  }),

  actions: {
    async fetchTasks() {
      this.loading = true
      try {
        const response = await api.get('/tasks')
        this.tasks = response.data.data || []
        console.log('📋 Tâches chargées:', this.tasks.length)
        return { success: true, data: this.tasks }
      } catch (error) {
        console.error('Erreur fetchTasks:', error)
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    async createTask(taskData) {
      this.loading = true
      try {
        const response = await api.post('/tasks', taskData)
        console.log('✅ Tâche créée, réponse:', response.data)
        const newTask = response.data.data
        this.tasks.unshift(newTask)
        return { success: true, data: newTask }
      } catch (error) {
        console.error('❌ Erreur createTask:', error)
        return { success: false, data: null }
      } finally {
        this.loading = false
      }
    },

    async updateTask(id, taskData) {
      this.loading = true
      try {
        const response = await api.put(`/tasks/${id}`, taskData)
        const index = this.tasks.findIndex(t => t.id === id)
        if (index !== -1) {
          this.tasks[index] = response.data.data
        }
        return { success: true, data: response.data.data }
      } catch (error) {
        console.error('Erreur updateTask:', error)
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    async deleteTask(id) {
      this.loading = true
      try {
        await api.delete(`/tasks/${id}`)
        this.tasks = this.tasks.filter(t => t.id !== id)
        return { success: true }
      } catch (error) {
        console.error('Erreur deleteTask:', error)
        return { success: false }
      } finally {
        this.loading = false
      }
    }
  }
})