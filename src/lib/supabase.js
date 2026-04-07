import { createClient } from '@supabase/supabase-js'


const supabaseUrl = "https://qnkzneawttdbthmcfgaf.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFua3puZWF3dHRkYnRobWNmZ2FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMzQ2ODcsImV4cCI6MjA4OTkxMDY4N30.tFX8ff-YHBeHBCwdluOmnfqWLvvmVhIDY1p5mgldYmM"

export const supabase = createClient(supabaseUrl, supabaseKey)
