export const isAuthenticated = () => {
  return localStorage.getItem('token') !== null
}

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find(u => u.email === email && u.password === password)
  
  if (user) {
    const token = `token_${Date.now()}`
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify({ email: user.email, name: user.name }))
    return { success: true, user: { email: user.email, name: user.name } }
  }
  
  return { success: false, error: 'Invalid email or password' }
}

export const register = (name, email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'Email already exists' }
  }
  
  const newUser = { name, email, password, id: Date.now() }
  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))
  
  return { success: true }
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
