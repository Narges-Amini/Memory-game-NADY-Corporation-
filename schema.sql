DROP TABLE IF EXISTS cards;

CREATE TABLE cards (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  image_url VARCHAR(255) NOT NULL
);

INSERT INTO cards (name, image_url) VALUES
  ('donkey',   'images/donkey.png'),
  ('fox',   'images/fox.png'),
  ('giraf',   'images/giraf.png'),
  ('goat',   'images/goat.png'),
  ('lion',  'images/lion.png'),
  ('lizard', 'images/lizard.png'),
  ('panda',  'images/panda.png'),
  ('penguin',  'images/penguin.png');