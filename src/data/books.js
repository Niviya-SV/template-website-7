// Cover path: local file first (npm run images), falls back to Open Library by ISBN.
export const books = [
 {slug:'atomic-habits',title:'Atomic Habits',author:'James Clear',category:'Self-help',isbn:'9781847941831',price:499,mrp:799,publisher:'Random House Business',blurb:'A practical system for small changes that compound into remarkable results.'},
 {slug:'psychology-of-money',title:'The Psychology of Money',author:'Morgan Housel',category:'Non-fiction',isbn:'9780857197689',price:329,mrp:399,publisher:'Harriman House',blurb:'Timeless lessons on how people think about wealth, greed and happiness.'},
 {slug:'ikigai',title:'Ikigai',author:'Héctor García & Francesc Miralles',category:'Self-help',isbn:'9781786330895',price:299,mrp:399,publisher:'Hutchinson',blurb:'The Japanese secret to a long and happy life.'},
 {slug:'the-alchemist',title:'The Alchemist',author:'Paulo Coelho',category:'Fiction',isbn:'9780062315007',price:299,mrp:399,publisher:'HarperOne',blurb:'A shepherd boy follows his dream across the desert in this modern fable.'},
 {slug:'midnight-library',title:'The Midnight Library',author:'Matt Haig',category:'Fiction',isbn:'9781786892737',price:399,mrp:499,publisher:'Canongate',blurb:'Between life and death there is a library, and within it, infinite lives.'},
 {slug:'educated',title:'Educated',author:'Tara Westover',category:'Biography',isbn:'9780399590504',price:449,mrp:599,publisher:'Random House',blurb:'A memoir of a girl who leaves a survivalist family to earn a PhD.'},
 {slug:'sapiens',title:'Sapiens',author:'Yuval Noah Harari',category:'Non-fiction',isbn:'9780099590088',price:499,mrp:699,publisher:'Vintage',blurb:'A brief history of humankind, from the Stone Age to the present.'},
 {slug:'silent-patient',title:'The Silent Patient',author:'Alex Michaelides',category:'Mystery & Thriller',isbn:'9781250301697',price:349,mrp:450,publisher:'Celadon Books',blurb:'A woman shoots her husband and never speaks again. A therapist is determined to find out why.'},
 {slug:'dune',title:'Dune',author:'Frank Herbert',category:'Science Fiction',isbn:'9780441013593',price:399,mrp:499,publisher:'Ace',blurb:'Politics, religion and ecology collide on the desert planet Arrakis.'},
 {slug:'pride-and-prejudice',title:'Pride and Prejudice',author:'Jane Austen',category:'Romance',isbn:'9780141439518',price:199,mrp:250,publisher:'Penguin Classics',blurb:'Elizabeth Bennet and Mr Darcy in the sharpest comedy of manners.'},
 {slug:'the-gruffalo',title:'The Gruffalo',author:'Julia Donaldson',category:'Children\'s Books',isbn:'9780333710937',price:349,mrp:399,publisher:'Macmillan Children\'s Books',blurb:'A quick-witted mouse invents a monster, then meets him.'},
]
export const categories=['Fiction','Non-fiction','Mystery & Thriller','Romance','Science Fiction','Biography','Self-help',"Children's Books"]
export const cover=(b)=>`${import.meta.env.BASE_URL}images/covers/${b.slug}.jpg`
export const coverFallback=(b)=>`https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg`
export const money=n=>'₹'+n.toLocaleString('en-IN')
export const events=[
 {id:'reading-club',title:'Weekend Reading Club',date:'Sat, 20 Dec',time:'4:00 pm',desc:'Bring your current read and talk about it over tea.'},
 {id:'poetry',title:'Poetry Evening',date:'Fri, 26 Dec',time:'6:30 pm',desc:'Open mic and a shared reading of short poems.'},
 {id:'story-hour',title:"Children's Storytelling",date:'Sun, 28 Dec',time:'11:00 am',desc:'Picture books read aloud for ages 4–8.'},
 {id:'discussion',title:'Book Discussion Session',date:'Sat, 3 Jan',time:'5:00 pm',desc:'This month: The Midnight Library.'},
]
export const articles=[
 {id:'reading-habit',title:'How to Build a Reading Habit That Lasts',cat:'Habits',mins:5,intro:'Start smaller than feels reasonable, and attach reading to something you already do.',body:'Ten pages a day beats a heroic weekend once a month. Keep a book where you sit down, not where you store things. Let yourself quit books that are not working.'},
 {id:'five-books',title:'Five Books That Make You Think Differently',cat:'Recommendations',mins:6,intro:'From history to psychology, five titles that rearrange how you see ordinary things.',body:'Sapiens, The Psychology of Money, Educated, Ikigai and Atomic Habits each change a different assumption: about progress, money, schooling, purpose and routine.'},
 {id:'why-indie',title:'Why Independent Bookstores Still Matter',cat:'Culture',mins:4,intro:'Curation is a relationship, not an algorithm.',body:'A shelf chosen by a person carries a point of view. That is how you find the book you did not know you were looking for.'},
 {id:'no-deadline',title:'The Joy of Reading Without a Deadline',cat:'Essay',mins:3,intro:'Not every book needs to be finished, tracked or shared.',body:'Drop the reading challenge for a month. Read what pulls you. The pleasure returns quickly.'},
]
