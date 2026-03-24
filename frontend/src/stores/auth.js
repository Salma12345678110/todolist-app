import { defineStore } from 'pinia'
import api from '@/config/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    currentUser: (state) => state.user
  },

  actions: {
    async register(userData) {
      this.loading = true
      try {
        const formData = new FormData()
        Object.keys(userData).forEach(key => {
          if (userData[key] !== null && userData[key] !== undefined) {
            formData.append(key, userData[key])
          }
        })
        
        const response = await api.post('/auth/register', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        
        this.token = response.data.token
        localStorage.setItem('token', this.token)
        
        // Récupérer l'utilisateur après inscription
        await this.fetchUser()
        
        return { success: true, message: 'Inscription réussie' }
      } catch (error) {
        console.error('Register error:', error)
        return { 
          success: false, 
          message: error.response?.data?.message || 'Erreur lors de l\'inscription'
        }
      } finally {
        this.loading = false
      }
    },

    async login(credentials) {
      this.loading = true
      try {
        const response = await api.post('/auth/login', credentials)
        
        this.token = response.data.token
        localStorage.setItem('token', this.token)
        
        // Récupérer l'utilisateur après connexion
        await this.fetchUser()
        
        console.log('✅ Utilisateur connecté:', this.user)
        
        return { success: true, message: 'Connexion réussie' }
      } catch (error) {
        console.error('Login error:', error)
        return { 
          success: false, 
          message: error.response?.data?.message || 'Email ou mot de passe incorrect'
        }
      } finally {
        this.loading = false
      }
    },

    // ⚠️ AJOUTEZ CETTE MÉTHODE - ELLE MANQUE DANS VOTRE CODE
    async fetchUser() {
      try {
        const response = await api.get('/auth/me')
        this.user = response.data.user
        localStorage.setItem('user', JSON.stringify(this.user))
        console.log('👤 Utilisateur récupéré:', this.user)
        return { success: true }
      } catch (error) {
        console.error('Fetch user error:', error)
        this.logout()
        return { success: false }
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})