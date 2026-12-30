const API_URL = 'http://localhost:3000/api'

export async function getRecommendations(resumeId) {
  const response = await fetch(
    `${API_URL}/matching/${resumeId}`,
    {
        method: 'GET',
        cache: 'no-store',
    }
    )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.message || 'Failed to get job recommendations'
    )
  }

  return data
}