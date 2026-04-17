const API_BASE_URL = 'http://localhost:8000/api/v1';

export async function uploadVoiceSample(fileName: string) {
  return fetch(`${API_BASE_URL}/voice/upload-sample`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file_name: fileName, format: 'wav' })
  }).then((res) => res.json());
}

export async function trainVoiceProfile(profileName: string, sampleIds: string[]) {
  return fetch(`${API_BASE_URL}/voice/train`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile_name: profileName, sample_ids: sampleIds, provider: 'placeholder' })
  }).then((res) => res.json());
}

export async function generateScript(topic: string) {
  return fetch(`${API_BASE_URL}/assistant/script-generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, tone: 'professional', duration_seconds: 90 })
  }).then((res) => res.json());
}
