import { defineNuxtPlugin, useRuntimeConfig } from '#app';
import { createClient } from '@supabase/supabase-js';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  debugger
  const supabase = createClient(
    config.public. supabaseUrl,
    config.public.supabaseKey,
    {
      auth: { persistSession: false },
    }
  );

 return{
  provide: {
   supabase
  }
 }
});