CREATE TABLE public.travel_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL CHECK (enquiry_type IN ('booking', 'contact')),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (phone ~ '^([6-9][0-9]{9}|91[6-9][0-9]{9})$'),
  email text CHECK (email IS NULL OR (char_length(email) <= 254 AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')),
  message text CHECK (message IS NULL OR char_length(btrim(message)) BETWEEN 5 AND 1000),
  pickup_location text CHECK (pickup_location IS NULL OR char_length(btrim(pickup_location)) BETWEEN 2 AND 120),
  drop_location text CHECK (drop_location IS NULL OR char_length(btrim(drop_location)) BETWEEN 2 AND 120),
  travel_date date,
  pickup_time time,
  passengers integer CHECK (passengers IS NULL OR passengers BETWEEN 1 AND 500),
  vehicle_type text CHECK (vehicle_type IS NULL OR vehicle_type IN ('Hatchback', 'Sedan', 'SUV', 'MUV', 'Premium family vehicle', 'Tempo Traveller / group vehicle')),
  trip_type text CHECK (trip_type IS NULL OR trip_type IN ('One Way', 'Round Trip')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT travel_enquiries_kind_fields_check CHECK (
    (enquiry_type = 'booking' AND pickup_location IS NOT NULL AND drop_location IS NOT NULL AND travel_date IS NOT NULL AND pickup_time IS NOT NULL AND passengers IS NOT NULL AND vehicle_type IS NOT NULL AND trip_type IS NOT NULL)
    OR (enquiry_type = 'contact' AND message IS NOT NULL)
  )
);

ALTER TABLE public.travel_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON TABLE public.travel_enquiries TO anon, authenticated;

CREATE POLICY "Public visitors can submit enquiries only"
ON public.travel_enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE INDEX travel_enquiries_created_at_idx ON public.travel_enquiries (created_at DESC);