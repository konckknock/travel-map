import Dexie, { type EntityTable } from 'dexie';
import type { TravelDocument, Photo } from '../types';

export const db = new Dexie('TravelDiary') as Dexie & {
  documents: EntityTable<TravelDocument, 'id'>;
  photos: EntityTable<Photo, 'id'>;
};

db.version(1).stores({
  documents: 'id, cityId, createdAt',
  photos: 'id, cityId, createdAt',
});

export async function getDocuments(cityId: string): Promise<TravelDocument[]> {
  return db.documents.where('cityId').equals(cityId).reverse().sortBy('createdAt');
}

export async function saveDocument(doc: TravelDocument): Promise<void> {
  await db.documents.put(doc);
}

export async function deleteDocument(id: string): Promise<void> {
  await db.documents.delete(id);
}

export async function getPhotos(cityId: string): Promise<Photo[]> {
  return db.photos.where('cityId').equals(cityId).reverse().sortBy('createdAt');
}

export async function savePhoto(photo: Photo): Promise<void> {
  await db.photos.put(photo);
}

export async function deletePhoto(id: string): Promise<void> {
  await db.photos.delete(id);
}
