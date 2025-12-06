import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../supabaseClient'
import { Search, MapPin, Star, DollarSign, Users, Filter, X } from 'lucide-react'
import { Link } from 'react-router-dom'

interface University {
  id: string
  name: string
  description: string
  logo: string | null
  type: string
  year: string
  status: string
  coordination: string
  adress: string
  rating: number
  contacts: string | null
  specialties: string[]
  minScore?: number
  tuitionFee?: number
  studentsCount?: number
}
