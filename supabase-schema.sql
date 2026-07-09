-- Supabase PostgreSQL Schema for Clinic Management System

-- 1. Create Patients Table
CREATE TABLE public.patients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    doctor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    date_of_birth DATE,
    gender TEXT,
    phone_number TEXT,
    email TEXT,
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Medical History Table
CREATE TABLE public.medical_records (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    diagnosis TEXT NOT NULL,
    prescription TEXT,
    allergies TEXT,
    notes TEXT,
    visit_date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Appointments Table (Syncs with Google Calendar)
CREATE TABLE public.appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    google_event_id TEXT, -- To link with Google Calendar
    title TEXT NOT NULL,
    appointment_type TEXT NOT NULL, -- Consultation, Follow-up, Procedure
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status TEXT DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Completed', 'Cancelled', 'No-Show')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- 5. Create RLS Policies (Doctors can only see their own data)
CREATE POLICY "Doctors can view own patients" ON public.patients
    FOR SELECT USING (auth.uid() = doctor_id);
CREATE POLICY "Doctors can insert own patients" ON public.patients
    FOR INSERT WITH CHECK (auth.uid() = doctor_id);
CREATE POLICY "Doctors can update own patients" ON public.patients
    FOR UPDATE USING (auth.uid() = doctor_id);

CREATE POLICY "Doctors can view own records" ON public.medical_records
    FOR SELECT USING (auth.uid() = doctor_id);
CREATE POLICY "Doctors can insert own records" ON public.medical_records
    FOR INSERT WITH CHECK (auth.uid() = doctor_id);
CREATE POLICY "Doctors can update own records" ON public.medical_records
    FOR UPDATE USING (auth.uid() = doctor_id);

CREATE POLICY "Doctors can view own appointments" ON public.appointments
    FOR SELECT USING (auth.uid() = doctor_id);
CREATE POLICY "Doctors can insert own appointments" ON public.appointments
    FOR INSERT WITH CHECK (auth.uid() = doctor_id);
CREATE POLICY "Doctors can update own appointments" ON public.appointments
    FOR UPDATE USING (auth.uid() = doctor_id);
