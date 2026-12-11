# Westside Choir Calendar

Public calendar feeds for the Westside Folk & Gospel Choir of Cabrillo College.

## Subscribe

In Apple Calendar, choose Calendars → Add Calendar → Add Subscription Calendar and paste one of these URLs:

- Full schedule: https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/calendar.ics
- Public events: https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/public.ics

## Website

Fetch https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/calendar.json and filter `events` by `public` for public performances. Dates and times are local to America/Los_Angeles.

## Maintenance

Edit the JSON files in `semesters/`. Each event has a stable `id`, `title`, `date` (YYYY-MM-DD), `start` (HH:mm), optional `end`, `location`, and `public` boolean. Keep IDs stable when rescheduling. Do not include private student information.

Run `npm run generate` with Node 24, or let GitHub Actions generate and commit the feeds on changes to semester data or generator code.

Spring 2027 currently contains only the first rehearsal. Other dates and rehearsal end times are pending confirmation. The public events feed is empty until a public event is added.
