-- Optional sample content (all marked isSample). Run after schema.sql. Delete from the admin panel when real content is ready.
insert into public.content_items (kind, data) values
('videos', '{"title":"Sample lesson 1","category":"lessons","durationMin":24,"description":"Placeholder description for a lesson.","thumbnail":null,"src":null,"featured":true,"isSample":true}'),
('videos', '{"title":"Sample gathering recording","category":"gatherings","durationMin":58,"description":"Placeholder description for a gathering.","thumbnail":null,"src":null,"isSample":true}'),
('archive', '{"title":"Sample archived lesson","category":"lessons","type":"video","date":"2026-01-10","description":"Sample entry.","isSample":true}'),
('archive', '{"title":"Sample archived audio","category":"reminders","type":"audio","date":"2026-02-14","description":"Sample entry.","isSample":true}'),
('library', '{"section":"quran","title":"Qur''an resource (placeholder)","author":null,"description":"Placeholder card. Verified material will be supplied by the client.","format":"PDF","pdfUrl":null,"isSample":true}'),
('library', '{"section":"burda","title":"Burda resource (placeholder)","author":null,"description":"Placeholder card. Verified material will be supplied by the client.","format":"PDF","pdfUrl":null,"isSample":true}'),
('library', '{"section":"dua","title":"Ahbaab Dua''s (placeholder)","author":null,"description":"Placeholder card. Verified material will be supplied by the client.","format":"Text","pdfUrl":null,"isSample":true}'),
('audioTracks', '{"series":"Sample series: lessons","title":"Sample track 1","durationSec":600,"src":null,"isSample":true}'),
('updates', '{"title":"Sample featured update","category":"announcements","date":"2026-01-01","excerpt":"Sample excerpt. Replace with a real announcement.","body":"Sample content. This is not a real announcement.","featured":true,"isSample":true}'),
('faqs', '{"category":"general","question":"What is this platform?","answer":"Sample answer. The client will supply the approved description."}'),
('faqs', '{"category":"media","question":"Why can''t I play some videos or audios?","answer":"Sample media has no files attached yet. Authorized files will be added by the client."}');
