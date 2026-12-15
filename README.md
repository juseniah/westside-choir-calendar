# Westside Choir Calendar

Public calendar feeds for the Westside Folk & Gospel Choir of Cabrillo College.

## Subscribe

Two feeds:

- Full schedule: https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/calendar.ics
- Public events: https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/public.ics

**Apple Calendar:** choose Calendars → Add Calendar → Add Subscription Calendar and paste one of the URLs above.

**Google Calendar:** on the web, next to "Other calendars" click **+** → **From URL**, paste one of the URLs above and click **Add calendar**. Or open one of these links while signed in to Google:

- Full schedule: https://calendar.google.com/calendar/r?cid=webcal%3A%2F%2Fraw.githubusercontent.com%2Fjuseniah%2Fwestside-choir-calendar%2Fmain%2Fcalendar.ics
- Public events: https://calendar.google.com/calendar/r?cid=webcal%3A%2F%2Fraw.githubusercontent.com%2Fjuseniah%2Fwestside-choir-calendar%2Fmain%2Fpublic.ics

Google refreshes subscribed calendars on its own schedule, often several hours apart, so changes reach it later than they reach Apple Calendar.

Each event carries `STATUS:TENTATIVE` or `STATUS:CONFIRMED`, and its `note` (if any) as the event description.

## Website

Fetch https://raw.githubusercontent.com/juseniah/westside-choir-calendar/main/calendar.json and filter `events` by `public` for public performances. Dates and times are local to America/Los_Angeles. westsidechoir.org reads this file at runtime for its Upcoming Events and semester schedule.

## Maintenance

Edit the JSON files in `semesters/`. Each event has a stable `id`, `title`, `date` (YYYY-MM-DD), `start` (HH:mm), optional `end`, `location`, and `public` boolean. Keep IDs stable when rescheduling. Do not include private student information.

Optional fields:

- `tentative` (boolean): see below.
- `note` (string): written to the ICS feeds as the event description.
- `description` (string), `ticketsUrl` (string) and `tickets` (`[{ "type": "General", "price": "$15" }]`): the generator passes these, like any other field, through to `calendar.json` unchanged. They do not appear in the ICS feeds. westsidechoir.org renders them on the concert's card: the description, the ticket prices, and a Get Tickets button when `ticketsUrl` is set (prices without `ticketsUrl` show "Tickets on sale soon").

### Tentative dates

Rehearsal dates are set by the college and are firm, so rehearsals are never marked tentative.

Don't add a dress rehearsal or concert until its date has actually been planned, and never add a guessed date. These dates are usually planned in the spring for the following school year. Once a date is planned but not final, add the event with `"tentative": true`, and remove the flag when the date is confirmed. Subscribed calendars then show the event as tentative (`STATUS:TENTATIVE`), and westsidechoir.org leaves it out of Upcoming Events and labels it Tentative in the schedule.

### Generating the feeds

Run `npm run generate` with Node 24, or let GitHub Actions generate and commit the feeds on changes to semester data or generator code.
