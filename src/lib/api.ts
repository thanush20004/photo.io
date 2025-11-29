const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface Photo {
  id: string;
  url: string;
  filename: string;
  uploadedBy: string;
  uploadedAt: string;
}

export const api = {
  async getPhotos(roomKey: string): Promise<Photo[]> {
    const response = await fetch(`${API_BASE_URL}/rooms/${roomKey}`);
    if (!response.ok) {
      throw new Error('Failed to fetch photos');
    }
    return response.json();
  },

  async uploadPhotos(roomKey: string, files: File[], uploadedBy?: string): Promise<Photo[]> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('photos', file);
    });
    if (uploadedBy) {
      formData.append('uploadedBy', uploadedBy);
    }

    const response = await fetch(`${API_BASE_URL}/rooms/${roomKey}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload photos');
    }

    return response.json();
  },
};
