import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import 'react-native-url-polyfill/auto'

const supabaseUrl = 'https://supabase.com/dashboard/project/evevjnsbovrpovzvjypb'      // paste from dashboard
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2ZXZqbnNib3ZycG92enZqeXBiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5MjM4NDQsImV4cCI6MjA5MjQ5OTg0NH0.B0LPbI7Sql8hINMzzhXUifAAQHP48HIlrTjcVXVJM9c'     // paste from dashboard

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})