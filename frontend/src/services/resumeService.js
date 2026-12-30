const API_URL = 'http://localhost:3000/api'

export async function uploadResume(file) {
  const formData = new FormData()

  formData.append('resume', file)

  const response = await fetch(`${API_URL}/resume/upload`, {
    method: 'POST',
    body: formData,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Resume upload failed')
  }

  return data
}