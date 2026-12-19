# Week 05 — Database & RLS Policy Prompt
- **Goal:** Draft Supabase PostgreSQL RLS policies for `properties`, `sponsors`, and `property_sponsors` tables.
- **Constraints:** Never disable RLS in production; scope `INSERT`/`UPDATE`/`DELETE` to authenticated owners/admins; keep read access narrowly scoped to published rows.
- **Iteration note:** Replaced an overly broad `USING (true)` write policy with `auth.uid()` ownership checks.
