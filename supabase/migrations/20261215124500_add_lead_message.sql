-- The public booking form accepts an optional project message.
ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS message TEXT;

ALTER TABLE public.leads
  ADD CONSTRAINT leads_message_length CHECK (message IS NULL OR char_length(message) <= 2000);
