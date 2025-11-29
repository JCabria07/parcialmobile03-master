import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabase.url, environment.supabase.anonKey);
  }

  // Subir imagen
  async uploadImage(path: string, file: File) {
    const { data, error } = await this.supabase.storage
      .from('ar-images')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;
    return data;
  }

  // Obtener URL pública de la imagen
 getPublicUrl(path: string): string {
  const { data } = this.supabase.storage.from('ar-images').getPublicUrl(path);
  return data.publicUrl; }
}