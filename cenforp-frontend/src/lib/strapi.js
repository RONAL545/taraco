const STRAPI_URL = import.meta.env.STRAPI_URL || 'http://localhost:1337';

export async function fetchFromStrapi(endpoint) {
  try {
    const response = await fetch(`${STRAPI_URL}/api/${endpoint}`);
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching from Strapi:', error);
    return null;
  }
}

// Funciones específicas para cada collection
export const getCursos = () => fetchFromStrapi('cursos?populate=*');
export const getConvenios = () => fetchFromStrapi('convenios?populate=*');
export const getDocumentos = () => fetchFromStrapi('documentos?populate=*');
export const getGaleria = () => fetchFromStrapi('galerias?populate=*');
export const getNoticias = () => fetchFromStrapi('noticias?populate=*');
export const getInstitucional = () => fetchFromStrapi('institucional');

// Función para obtener un elemento específico por ID
export const getCursoById = (id) => fetchFromStrapi(`cursos/${id}?populate=*`);
export const getNoticiaById = (id) => fetchFromStrapi(`noticias/${id}?populate=*`);

// Función para obtener URL completa de imágenes
export function getStrapiURL(path = '') {
  return `${STRAPI_URL}${path}`;
}

// Función para obtener URL de imagen
export function getStrapiMedia(media) {
  if (!media) return null;
  
  const { url } = media.data?.attributes || media;
  return getStrapiURL(url);
}