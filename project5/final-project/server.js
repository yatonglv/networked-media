const express = require('express');
const nedb = require('@seald-io/nedb');
const nunjucks = require('nunjucks');
const cookieParser = require('cookie-parser');
// stamps
const stamps = [
	{ id: 'sorry', name: 'Sorry', openings: ['I’m sorry for the day when…', 'I never apologized for…', 'If I could take back one sentence, it would be…'] },
	{ id: 'understand', name: 'Understand', openings: ['I didn’t understand back then, but now I see…', 'Now that I’m older, I finally understand why you…', 'I know you were also tired when…'] },
	{ id: 'thanks', name: 'Thanks', openings: ['You probably don’t remember, but…', 'I never thanked you for…', 'Because of you, I still…'] },
	{ id: 'miss', name: 'Miss', openings: ['Today something reminded me of you:…', 'I still remember the way you…', 'If you were here right now, I would tell you…'] },
	{ id: 'love', name: 'Love', openings: ['I never said it out loud, but…', 'I showed it by…, but I never said it.', 'The moment I knew was when…'] },
	{ id: 'hurt', name: 'Hurt', openings: ['I acted like it was fine, but…', 'What still hurts is not…, it’s…', 'I’m not ready to forgive you yet, but…'] },
];

const app = express();

//bases
const postcards = new nedb({
	filename: 'postcards.db',
	autoload: true,
});

nunjucks.configure('views', {
	autoescape: true,
	express: app,
	noCache: true,
});

app.use('/public', express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'njk');
app.use(cookieParser());

app.get('/home', (req, res) => {
	res.render('home.njk');
});

app.get('/', (req, res) => {
	res.render('cover.njk');
});

app.get('/write', (req, res) => {
	res.render('write.njk', { stamps: stamps });
});

app.post('/pin', (req, res) => {
  const card = {
    stamp: req.body.stamp,
    text: req.body.text,
    text2: req.body.text2,
    to: req.body.to,
    createdAt: Date.now()
  };
  postcards.insert(card, (err, newCard) => {
    res.redirect('/letter/' + newCard._id);
  });
});


app.get('/letter/:id', (req, res) => {
   postcards.findOne({ _id: req.params.id }, (err, card) => {
	if (!card) return res.redirect('/wall');
    card.date = formatDate(card.createdAt);
    res.render('letter.njk', { card: card });
  });
});
app.get('/wall', (req, res) => {
  res.render('wall.njk', { stamps: stamps });
});

app.get('/wall/:stamp', (req, res) => {
  postcards.find({ stamp: req.params.stamp }).sort({ createdAt: -1 }).exec((err, cards) => {
	cards.forEach((card) => {
      card.date = formatDate(card.createdAt);
    });
    res.render('thread.njk', { stamp: req.params.stamp, cards: cards });
  });
});

// the time 
function formatDate(time) {
  return new Date(time).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
app.get('/about', (req, res) => {
  res.render('about.njk');
});

app.listen(6005, () => {
	console.log('http://localhost:6005');
});