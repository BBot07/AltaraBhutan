-- Every package is at least 4 days: extends the two 3-day tours (Bumdra Trek, Royal Capital Immersion) by one day.
-- Safe to run twice: each step only acts while the tour is still 3 days long. Run after the seed files.
--   local: npx wrangler d1 execute altara-db --local  --file=update-min-4-days.sql
--   live:  npx wrangler d1 execute altara-db --remote --file=update-min-4-days.sql

-- ===== Bumdra Trek: add an acclimatisation day in Paro before the climb =====
UPDATE itinerary_days SET day_number = 4 WHERE day_number = 3 AND tour_id IN (SELECT id FROM tours WHERE slug = 'bumdra-trek' AND duration_days = 3);
UPDATE itinerary_days SET day_number = 3 WHERE day_number = 2 AND tour_id IN (SELECT id FROM tours WHERE slug = 'bumdra-trek' AND duration_days = 3);
UPDATE itinerary_days SET day_number = 2, title = 'Trek To Bumdra',
  description = 'Drive to the trailhead and begin the climb through pine forest to camp near Bumdra Monastery.'
  WHERE day_number = 1 AND tour_id IN (SELECT id FROM tours WHERE slug = 'bumdra-trek' AND duration_days = 3);
INSERT INTO itinerary_days (tour_id, day_number, title, description, driving, elevation, attractions, overnight)
  SELECT id, 1, 'Arrive In Paro And Acclimatise',
    'After a welcome at Paro airport, settle in and take an easy walk through the valley. A first day at lower altitude makes the climb to Bumdra more comfortable.',
    'Airport to hotel: 15 mins', '2,235m / 7,333ft',
    '["Kyichu Lhakhang","Rinpung Dzong","Paro town"]', 'Overnight at the hotel in Paro'
  FROM tours WHERE slug = 'bumdra-trek' AND duration_days = 3;
UPDATE tours SET duration_days = 4,
  summary = replace(summary, 'A three-day trek', 'A four-day trek'),
  seo_description = replace(seo_description, 'A three-day trek', 'A four-day trek'),
  facts = replace(facts, '3 Days / 2 Nights', '4 Days / 3 Nights'),
  highlights = replace(highlights, 'fits into a three-day stay', 'fits into a four-day stay'),
  faqs = replace(faqs, 'on day one', 'on the trek’s first day'),
  updated_at = datetime('now')
  WHERE slug = 'bumdra-trek' AND duration_days = 3;

-- ===== Royal Capital Immersion: add a day walk above Thimphu before leaving =====
UPDATE itinerary_days SET day_number = 4 WHERE day_number = 3 AND tour_id IN (SELECT id FROM tours WHERE slug = 'royal-capital-immersion' AND duration_days = 3);
INSERT INTO itinerary_days (tour_id, day_number, title, description, driving, elevation, attractions, overnight)
  SELECT id, 3, 'Monasteries Above The Valley',
    'Drive to the head of the Thimphu valley and walk up through forest to Tango or Cheri Monastery, then return to the city for a quiet last evening.',
    '40 to 50 mins each way, plus a walk of about 2 to 3 hrs', 'About 2,800m / 9,186ft',
    '["Tango Monastery","Cheri Monastery","Takin Preserve"]', 'Overnight at the hotel in Thimphu'
  FROM tours WHERE slug = 'royal-capital-immersion' AND duration_days = 3;
UPDATE tours SET duration_days = 4,
  summary = replace(summary, 'Three days in Thimphu', 'Four days in Thimphu'),
  seo_description = replace(seo_description, 'Three days in Thimphu', 'Four days in Thimphu'),
  faqs = replace(replace(faqs, 'Is three days enough', 'Is four days enough'), 'three days lets you', 'four days lets you'),
  updated_at = datetime('now')
  WHERE slug = 'royal-capital-immersion' AND duration_days = 3;
