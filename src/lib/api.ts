import { Photo } from '../types/api';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchPhotos = async (): Promise<Photo[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/photos`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const photos: Photo[] = await response.json();
    return photos;
  } catch (error) {
    console.error('Error fetching photos:', error);
    throw new Error('Failed to fetch photos. Please try again later.');
  }
};

export const searchPhotos = (photos: Photo[], query: string): Photo[] => {
  if (!query.trim()) {
    return photos;
  }
  
  const lowercaseQuery = query.toLowerCase();
  return photos.filter(photo => 
    photo.title.toLowerCase().includes(lowercaseQuery)
  );
};