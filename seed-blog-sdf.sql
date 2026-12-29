-- Journal post: Bhutan SDF 2027 guide. Safe to run again. Facts follow src/pages/tariff.astro: change both together.
INSERT OR IGNORE INTO posts (title, slug, published_on, author, cover_image_url, cover_image_alt, hero_position, body_html, status, seo_description)
VALUES (
'Bhutan SDF 2027: Rates, Exemptions And What It Pays For',
'bhutan-sdf-2027',
'2026-12-29',
'',
'/assets/images/image/dochula-5.webp',
'A monk in red robes looking over a sea of clouds beside prayer flags in Bhutan',
'center',
'<h2>The short answer</h2>
<p>In 2027, most international visitors to Bhutan pay a Sustainable Development Fee (SDF) of USD 100 per adult per night. Children aged 6 to 11 pay USD 50, and children under 6 pay nothing. The USD 100 rate is confirmed until 31 December 2029.</p>
<blockquote>
<p><strong>Key facts: Bhutan SDF 2027</strong></p>
<ul>
<li><strong>Ages 12 and over:</strong> USD 100 per person per night</li>
<li><strong>Ages 6 to 11:</strong> USD 50 per person per night</li>
<li><strong>Under 6:</strong> free, whatever the nationality</li>
<li><strong>Indian nationals:</strong> Nu. 1,200 per person per night</li>
<li><strong>Visa:</strong> USD 40, one time, charged separately from the SDF</li>
<li><strong>GST:</strong> none on the SDF</li>
</ul>
</blockquote>
<h2>What is the SDF?</h2>
<p>The SDF is a nightly fee that visitors pay to the Royal Government of Bhutan. It is separate from what you pay for hotels, a guide, transport and meals. Since September 2022, Bhutan has had no fixed daily package rate: you pay the SDF, and the rest of your trip is priced on its own.</p>
<h2>What does the SDF pay for?</h2>
<p>The fee funds free healthcare and education, environmental conservation and infrastructure for Bhutanese citizens. Every night you spend in the kingdom is also an investment in it.</p>
<h2>SDF rates for 2027</h2>
<div class="article-table"><table>
<thead><tr><th scope="col">Visitor</th><th scope="col">SDF per person, per night</th></tr></thead>
<tbody>
<tr><th scope="row">International visitor, age 12 and over</th><td>USD 100</td></tr>
<tr><th scope="row">International visitor, age 6 to 11</th><td>USD 50</td></tr>
<tr><th scope="row">Any child under 6</th><td>Free</td></tr>
<tr><th scope="row">India</th><td>Nu. 1,200, paid in Ngultrum or Indian Rupees</td></tr>
<tr><th scope="row">Bangladesh and Maldives</th><td>A separate regional rate. Ask us for the rate on your dates.</td></tr>
</tbody>
</table></div>
<h2>How much SDF will your trip cost?</h2>
<p>Multiply the rate by the number of people and the number of nights. These examples are for 7 nights at international rates.</p>
<div class="article-table"><table>
<thead><tr><th scope="col">Travellers</th><th scope="col">Calculation</th><th scope="col">SDF total</th></tr></thead>
<tbody>
<tr><th scope="row">One adult</th><td>100 × 7</td><td>USD 700</td></tr>
<tr><th scope="row">Two adults</th><td>100 × 2 × 7</td><td>USD 1,400</td></tr>
<tr><th scope="row">Two adults, one child of 8, one child of 4</th><td>(100 + 100 + 50 + 0) × 7</td><td>USD 1,750</td></tr>
</tbody>
</table></div>
<h2>Who does not pay the SDF?</h2>
<p>Children under 6 are exempt. Visitors staying up to 24 hours in a designated southern border town (Phuentsholing, Samtse, Gelephu or Samdrup Jongkhar) also do not pay it.</p>
<h2>SDF, visa and GST: what is the difference?</h2>
<p>The SDF is charged for each night. The visa fee of USD 40 is paid once. Bhutan’s 5% Goods and Services Tax applies to services such as hotels, guides and transport, but not to the SDF or the visa fee. Our guide to <a href="/blog/bhutan-gst-trip-cost">Bhutan’s 5% GST</a> shows what it adds to a trip.</p>
<h2>How do you pay the SDF?</h2>
<p>The SDF is paid with your visa application. You can apply on the <a href="https://www.immi.gov.bt" target="_blank" rel="noopener">Bhutan immigration portal</a>, or Altara Bhutan can arrange the visa and SDF for you. Visas are processed within 5 working days of submission, with a fast-track option at USD 50. Visitors from India, Bangladesh and the Maldives do not need a visa.</p>
<h2>Bhutan SDF 2027: frequently asked questions</h2>
<h3>How much is the Bhutan SDF in 2027?</h3>
<p>USD 100 per adult per night for most international visitors, and USD 50 for children aged 6 to 11. Children under 6 are free.</p>
<h3>Will the SDF change before 2029?</h3>
<p>The USD 100 rate is confirmed until 31 December 2029, according to the Department of Tourism on 1 November 2026.</p>
<h3>Is the SDF included in a tour price?</h3>
<p>It is a government fee on top of your trip cost. With Altara Bhutan, your planner confirms the trip cost, SDF and visa fee in writing before any deposit.</p>
<h3>Do Indian visitors pay the SDF?</h3>
<p>Yes. Indian nationals pay Nu. 1,200 per person per night.</p>
<h3>Is there GST on the SDF?</h3>
<p>No. Neither the SDF nor the visa fee carries GST.</p>
<hr>
<p><strong>Planning a trip for 2027?</strong> <a href="/enquire">Tell us your dates</a> and we will confirm your costs in writing. You can also read our <a href="/tariff">tariff page</a> or browse our <a href="/tours">private journeys</a>.</p>',
'published',
'Bhutan SDF 2027: USD 100 per adult per night, USD 50 for ages 6 to 11, free under 6. Rates, exemptions, examples and how to pay.'
);

-- Link the GST article to this guide.
UPDATE posts SET body_html = replace(body_html,
  'Our <a href="/tariff">tariff page</a> sets out the SDF rates in full.',
  'Our <a href="/blog/bhutan-sdf-2027">Bhutan SDF 2027 guide</a> explains the fee in full.'),
  updated_at = datetime('now')
WHERE slug = 'bhutan-gst-trip-cost' AND instr(body_html, 'sets out the SDF rates in full') > 0;
