import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

type Event = { id: string; title: string; date: string; start: string; end?: string; location: string; public: boolean; tentative?: boolean; note?: string }
const events: Event[] = readdirSync('semesters').filter(f => f.endsWith('.json')).flatMap(f => JSON.parse(readFileSync('semesters/' + f, 'utf8')))
events.sort((a,b) => (a.date+a.start).localeCompare(b.date+b.start))
if (new Set(events.map(e => e.id)).size !== events.length) throw new Error('Duplicate event ID')
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
const local = (date: string, time: string) => date.replace(/-/g,'') + 'T' + time.replace(':','') + '00'
const stamp = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/, 'Z')
const zone = ['BEGIN:VTIMEZONE','TZID:America/Los_Angeles','BEGIN:DAYLIGHT','DTSTART:20070311T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU','TZOFFSETFROM:-0800','TZOFFSETTO:-0700','TZNAME:PDT','END:DAYLIGHT','BEGIN:STANDARD','DTSTART:20071104T020000','RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU','TZOFFSETFROM:-0700','TZOFFSETTO:-0800','TZNAME:PST','END:STANDARD','END:VTIMEZONE']
function fold(line: string) {
  let out = '', bytes = 0
  for (const c of line) {
    const n = Buffer.byteLength(c)
    if (bytes+n > 75) { out += '\r\n '; bytes = 1 }
    out += c; bytes += n
  }
  return out
}
function publish(name: string, selected: Event[], title: string) {
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Westside Choir//Calendar//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:'+title,...zone]
  for (const e of selected) {
    lines.push('BEGIN:VEVENT','UID:'+e.id+'@westsidechoir.org','DTSTAMP:'+stamp,'DTSTART;TZID=America/Los_Angeles:'+local(e.date,e.start))
    if (e.end) lines.push('DTEND;TZID=America/Los_Angeles:'+local(e.date,e.end))
    lines.push('SUMMARY:'+escape(e.title),'LOCATION:'+escape(e.location),'STATUS:'+(e.tentative ? 'TENTATIVE' : 'CONFIRMED'))
    if (e.note) lines.push('DESCRIPTION:'+escape(e.note))
    lines.push('URL:https://westsidechoir.org','END:VEVENT')
  }
  writeFileSync(name, [...lines,'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n')
}
publish('calendar.ics',events,'Westside Choir')
publish('public.ics',events.filter(e=>e.public),'Westside Choir Public Events')
writeFileSync('calendar.json',JSON.stringify({timezone:'America/Los_Angeles',events},null,2)+'\n')
