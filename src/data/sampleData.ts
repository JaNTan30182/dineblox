import { Restaurant, Dish, Review, AIExplanation } from '../types';

export const sampleRestaurants: Restaurant[] = [
  {
    "id": "r371",
    "name": "Zinnia",
    "cuisine": "American",
    "location": "Silver Spring, MD",
    "address": "9201 Colesville Rd, Silver Spring, MD 20910",
    "rating": 4.1,
    "priceLevel": 3,
    "imageUrl": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5Yt_uSsMqwc3Yh9yN6Jk2-9JKSyPoINPtSOyTTcpXcxvMsZ3HNVi5FycbHTrwl2WCvxXJJBZgmZhOoTiXgH5EkzAHHU_WXD21PJQlxx0vy9s2HfY069Ds56uhF01cwol5jQSrMrUrlnlYV=s680-w680-h510-rw"
  }
];

export const sampleDishes: Dish[] = [
  {
    "id": "d371_1",
    "restaurantId": "r371",
    "name": "Grilled Coulotte Steak",
    "description": "Potato purée, arugula, chimichurri (gf)",
    "price": 35.00,
    "category": "Entrees",
    "tags": [
      "potato",
      "steak",
      "arugula"
    ],
    "imageUrls": [
      "https://img.cdn4dd.com/cdn-cgi/image/fit=cover,width=600,height=400,format=auto,quality=80/https://doordash-static.s3.amazonaws.com/media/store/header/c172c8f1-ec01-478d-8d1b-dfc13bd96e03.png"
    ],
    "rating": 4.5,
    "visualAppealScore": 9.0,
    "reviewScore": 9.0,
    "overallScore": 9.0,
    "allergens": [
      "Sulfites"
    ],
    "secretScore": 0.0
  },
  {
    "id": "d371_2",
    "restaurantId": "r371",
    "name": "Zinnia Burger",
    "description": "7oz burger, American cheese, lettuce, tomato, onion, herb aioli, brioche",
    "price": 18.00,
    "category": "Sandwiches",
    "tags": [
      "burger",
      "vegetables",
      "aioli"
    ],
    "imageUrls": [
      "https://s3-media0.fl.yelpcdn.com/bphoto/K6OMIImmoEBc1_xJxXbUSg/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/J-o_aPL4Xy873kcyI48UhQ/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/aR9ry50V3qdhuPru4n02ZQ/o.jpg"
    ],
    "rating": 3.7,
    "visualAppealScore": 8.6,
    "reviewScore": 7.4,
    "overallScore": 8.0,
    "allergens": [
      "Wheat",
      "Herbs"
    ],
    "secretScore": 22.0
  },
  {
    "id": "d371_3",
    "restaurantId": "r371",
    "name": "Seafood Chowder",
    "description": "Scallops, blue crab, smoked bacon, shrimp, sherry, salt & pepper crackers",
    "price": 16.00,
    "category": "Starters",
    "tags": [
      "soup",
      "bacon",
      "seafood"
    ],
    "imageUrls": [
      "https://s3-media0.fl.yelpcdn.com/bphoto/-KmwAERS1euMUdRMTjv7fw/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/tYfhUjDakF0pwRX-loafaQ/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/7G8lVgK_lldpl8qiC31MgQ/o.jpg",
      
    ],
    "rating": 4.3,
    "visualAppealScore": 8.0,
    "reviewScore": 8.6,
    "overallScore": 8.3,
    "allergens": [
      "Fish",
      "Milk",
      "Wheat"
    ],
    "secretScore": 110.5
  },
  {
    "id": "d371_4",
    "restaurantId": "r371",
    "name": "Mediterranean Bowl",
    "description": "Quinoa, Little Sesame hummus, cucumbers, red peppers, olives, grape tomatoes, feta, arugula, spinach, champagne vinaigrette (veg/gf)",
    "price": 17.00,
    "category": "Salads",
    "tags": [
      "salad",
      "hummus",
      "feta"
    ],
    "imageUrls": [
      "https://s3-media0.fl.yelpcdn.com/bphoto/M4tE9Ya6yJmq9FyKvc8C4Q/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/l57Vv9pQ8KjoatO8uBZNdw/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/CHPp2du1BLOus9GgkSBHUw/o.jpg"
    ],
    "rating": 4.4,
    "visualAppealScore": 8.5,
    "reviewScore": 8.8,
    "overallScore": 8.65,
    "allergens": [
      "Milk",
      "Sulfites"
    ],
    "secretScore": 44.5
  },
  {
    "id": "d371_5",
    "restaurantId": "r371",
    "name": "Fried Brussel Sprouts",
    "description": "Smoked paprika, lemon, parmesan (gff)",
    "price": 13.00,
    "category": "Sides",
    "tags": [
      "parmesan",
      "brussel sprouts",
      "lemon"
    ],
    "imageUrls": [
      "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2022-01_Deep-Fried-Brussels-Sprouts%2F2022-01-05_ATK-0145_2981d2_landscape"
    ],
    "rating": 4.2,
    "visualAppealScore": 7.6,
    "reviewScore": 8.4,
    "overallScore": 8.0,
    "allergens": [
      "Milk",
      "Sulfites"
    ],
    "secretScore": 0.0
  }
];

export const sampleReviews: Review[] = [
  {
    "id": "rev_371X1",
    "dishId": "d371_0",
    "author": "Tiffany F",
    "rating": 5,
    "content": "Zinnias is such a gem! Highly recommend visiting when the garden area is open. It's recommended to make a reservation to make sure you have a table.\n\nPretty much everything I've eaten at Zinnias is really tasty, but it is on the pricy side for the amount of food you get. Recently we got the dinner rolls and they were so small (but tasty!)\n\nThere is a bar downstairs that seems to usually have open seats.\n\nThe staff if pretty friendly and food comes out quickly.\n\nA great place to go for a celebration or special occasion.",
    "source": "Google",
    "date": "2026-10",
    "helpful": 0
  },
  {
    "id": "rev_371X2",
    "dishId": "d371_2",
    "author": "Margy C.",
    "rating": 4,
    "content": "Zinnia has a large and lovely outdoor seating area. There are tables for large groups and small. Last night on the cusp of the end of summer and beginning of fall, we found the weather just perfect for outside dining. As we arrived, the limited number parking still remains as it did when Mrs. K was there. We did find a space in front of the first house on the street. I think if I lived on that street, I would get frustrated with customers parking in front of my house all the time. It does look like there is a larger lot across the street.\n\nThere is definitely a plethora of alcohol but a smaller food menu. We got the Zinnia Burger, Mussels, and beer battered mushrooms.\n\nThe mussels were in a creamy tomato based broth with a bit of a kick. I wish I knew that but the description on the menu didn't mention that it would be a little spicy.\n\nThe beer battered mushrooms were large and crispy. I really enjoyed it and the portion was definitely enough for more than one person.\n\nService was friendly and good. We asked for glasses for water instead of the plastic cups that were first brought to the table. I also needed a bowl for the mussel shells which wasn't brought with the meal so had to ask for that as well. But every time we asked for something, it was brought to the table right away.",
    "source": "Yelp",
    "date": "2026-09-30",
    "helpful": 1
  },
  {
    "id": "rev_371X3",
    "dishId": "d371_2",
    "author": "Janet K.",
    "rating": 4,
    "content": "Came at 5pm on a Friday night. Should've been more aware of the heavy traffic situation due to rush hour but it was worth it all!\n\nThe parking lot is a little small but you are able to park on the streets as well. We didn't make a reservation but was able to be seated immediately in the Tavern Bar area. It was a very intimate and lovely vibe with live music!\n\nWe were able to explore the Bar Menu and take advantage of the Happy Hour!\n\n- Skewers: 4/5. Very delicious but a bit smaller than we had expected.\n- Burrata: 5/5!\n- Shrimp Po' Boy: 4/5\n- Zinnia Burger: 4/5\n- Sangria: 4/5\n\nFrom Dinner Menu:\n\n- Coq Au Vin: 4/5! The meat was very tender and the Pilav was so delicious!\n\nDessert:\n\n- Vanilla Crème Brûlée: 4/5\n\nOverall, a great experience and delicious food! Would love to come back again when the weather is warmer to eat in the Garden area!",
    "source": "Yelp",
    "date": "2026-01-22",
    "helpful": 1
  },
  {
    "id": "rev_371X4",
    "dishId": "d371_2",
    "author": "Iris Z.",
    "rating": 3,
    "content": "The garden menu was just okay. The Zinnia burger was mediocre. It came with fries. I usually like more breaded fries but the fries were just potato, maybe \"healthier\". The spiced crispy oysters had a lot of breading. The mussels were good, especially the tomato broth. The shrimp po boy had very little shrimp and too much breading. The spiced cauliflower was very good. The buratta was good as well, but nothing to write home about. I am not eager about going back. It seemed like the drink menu was the main show, rather than the food. Overall, I was pretty disappointed.",
    "source": "Yelp",
    "date": "2022-07-10",
    "helpful": 0
  },
  {
    "id": "rev_371X5",
    "dishId": "d371_3",
    "author": "David Brown",
    "rating": 5,
    "content": "EXCELLENT FOOD AND SERVICE! Walking up to this amazingly charming restaurant with Chef Danny Wells at the helm, we knew we were in for a treat and it didn’t disappoint. Our server Sarah was incredibly sweet and very efficient. She knew that menu inside and out. We LOVED her recommendation for the lamb tart, seafood chowder and fried green tomatoes to start!!! Then the vegetable dumplings and swordfish were superb! What an incredible addition to the food scene in the DMV. We will definitely be back!!!",
    "source": "Google",
    "date": "2022",
    "helpful": 2
  },
  {
    "id": "rev_371X6",
    "dishId": "d371_3",
    "author": "Aaron Spinak",
    "rating": 5,
    "content": "Outstanding food in a beautiful atmosphere. Highly recommend the seafood chowder to start and the swordfish piccata for a main course. All of the desserts were delicious.",
    "source": "Google",
    "date": "2023",
    "helpful": 0
  },
  {
    "id": "rev_371X7",
    "dishId": "d371_3",
    "author": "Cynthia Ringgold",
    "rating": 5,
    "content": "The food, drinks and service were all amazing. I had the beet salad and seafood chowder. I am still trying to get back to try more off of the menu. This spot will definitely be in my rotation!",
    "source": "Google",
    "date": "2023",
    "helpful": 3
  },
  {
    "id": "rev_371X8",
    "dishId": "d371_3",
    "author": "BC McLeod",
    "rating": 4,
    "content": "Love the cellar - it's very cozy, esp in the winter. Food is hit or miss. Most recently I had the Elsian Fields Lamb Tart and seafood chowder. the tart was difficult to cut through and not flaky. I eventually gave up on it and just ate the topping/filling. The chowder was excellent.",
    "source": "Google",
    "date": "2025",
    "helpful": 0
  },
  {
    "id": "rev_371X9",
    "dishId": "d371_3",
    "author": "Mark Proestel",
    "rating": 4,
    "content": "Seafood chowder was good. Slightly overpriced on hummus sandwiches, meals. Thank you, it is always a fun time! Good service.",
    "source": "Google",
    "date": "2025",
    "helpful": 0
  },
  {
    "id": "rev_371X10",
    "dishId": "d371_3",
    "author": "AJ Johnson",
    "rating": 4,
    "content": "The seafood chowder is delicious! Service is excellent and the it offers multiple settings both in and out!",
    "source": "Google",
    "date": "2025",
    "helpful": 0
  },
  {
    "id": "rev_371X11",
    "dishId": "d371_3",
    "author": "Charlene E.",
    "rating": 4,
    "content": "I came here for date night this past weekend. Zinnia is such a charming cute place. As soon as you pull up, you notice all the little lights lighting up the building, it's lovely.\n\nWe ordered the salmon, the blackened catfish, the seafood chowder, and the smoked rainbow trout tartine. Everything we had averaged at an 8-9/10. Our servers were amazing and attentive to our needs. At one point I requested my food be reheated and my request was granted.\n\nI would definitely return.",
    "source": "Yelp",
    "date": "2026-11-03",
    "helpful": 0
  },
  {
    "id": "rev_371X12",
    "dishId": "d371_3",
    "author": "Demond S.",
    "rating": 5,
    "content": "This was first time visiting Zinnia since the restaurant changed over from Mrs. K's. Greeted by hostess upon entry. The space flows the same however there is the addition of a full bar upstairs. I had the seafood chowder and a petite steak with sides. The chowder was fantastic. The scallops amd seafood ingredients were fresh. The serving size for bowl was a good portion. The petite steak was a decent size. Good flavor especially with chimichuri sauce topping. However it need just a touch of salt. Overall meal and bar experience was great. I finished off the meal with a cappuccino. Good flavor with leaf float design on top. Look forward to my next visit.",
    "source": "Yelp",
    "date": "2026-04-12",
    "helpful": 4
  },
  {
    "id": "rev_371X13",
    "dishId": "d371_3",
    "author": "Barbara C.",
    "rating": 5,
    "content": "I had a fabulous seafood chowder and Caesar salad for lunch at Zinnia's.  Everything was amazing - the ambiance, the food, the presentation.  Zinnia has been a favorite of mine for sometime but that chowder is a MUST.  That dish is so good that I could eat it every day.",
    "source": "Yelp",
    "date": "2025-08-21",
    "helpful": 0
  },
  {
    "id": "rev_371X14",
    "dishId": "d371_3",
    "author": "Shawn A.",
    "rating": 5,
    "content": "We had dinner there on 8/24. Service and food were great. Seafood chowder was delicious. The Ribeye was good. The potatoes with the Ribeye were buttery and cheesy. Really good example of rich and stick to your ribs. Jalapeño cocktail was not good. That had an off-putting taste. Otherwise, an excellent meal!",
    "source": "Yelp",
    "date": "2024-08-25",
    "helpful": 0
  },
  {
    "id": "rev_371X15",
    "dishId": "d371_3",
    "author": "Julie L.",
    "rating": 5,
    "content": "Excellent food! The ambiance is beautiful. There's lots of areas to eat. We came here twice in 2 weeks and it was great both times. Service was better in the tavern part for some reason but we also ate upstairs in the giant \"sun\" room. I don't know what it's called. The service upstairs was inconsistent. We had to keep asking for stuff. We never got bread with dinner. My daughter waited for like 7 min just to get a fork for her dinner as we couldn't flag anyone down. The food upstairs was fabulous. She had the whole fish, I had the gnocchi, caesar salad and the seafood chowder. For some reason the seafood chowder wasn't as good the second time I had it. I don't know if it hadn't cooked long enough the second time because we were at the tavern at like 4 pm. It's so lovely for people to be able to sit outside all in the garden. I didn't know this was a choice when we booked. Well def do this next time. The pimento cheese dip is awesome.",
    "source": "Yelp",
    "date": "2024-05-27",
    "helpful": 0
  },
  {
    "id": "rev_371X16",
    "dishId": "d371_3",
    "author": "Timothy C.",
    "rating": 5,
    "content": "My wife found a recommendation of Zinnia on Instagram.  We dined outside on a cool Friday evening.  29 can be a busy road inside the beltway so I'd recommend giving yourself plenty of extra time to arrive.  Most of the parking is across the street.  The ambiance is quite nice once you enter the gates.  Drinks were great.  For starters we share the quail and a seafood chowder - both were excellent.  The quail was accompanied with a bacon cornbread - loved it.  The chowder was a good choice on a cool evening.  For the main course, we had the rainbow trout and the hanger steak frites.  The trout was properly presented with asparagus and almonds - so good.  The steak, fries and an onion ring were also good.  I requested a blanket for my wife who was getting a little chilly.  We finished off with a cappuccino and black coffee.  A lovely evening all in all.  Afterwards we explored the indoor dining rooms and bar - very cool.  We will be back!",
    "source": "Yelp",
    "date": "2024-04-27",
    "helpful": 0
  },
  {
    "id": "rev_371X17",
    "dishId": "d371_3",
    "author": "L H.",
    "rating": 3,
    "content": "This place is weird. The menu is all over the place and has a ton of winter dishes even here in the 90 degrees of June (heavy polenta, sweet potatoes, seafood chowder, mussels) and very little that feels summery.  A request to add a side salad was refused. While having great happy hour spaces the menu has little in the way of happy hour food ( no fries on menu?!) or things to share. The fancy part of menu was $$$ ($37 for about five scallops and a succotash( ?).\nLive music on patio was audible in tavern but only partly, making for a very annoying echo-y sound.",
    "source": "Yelp",
    "date": "2023-06-26",
    "helpful": 1
  },
  {
    "id": "rev_371X18",
    "dishId": "d371_3",
    "author": "Betty L.",
    "rating": 4,
    "content": "We went for dinner on Father's Day. Our party was 6 adults and a child.  The restaurant is a formerly Mrs K's Tollhouse.  Garden is exquisitely landscaped with lots of outdoor tables.  There's spacious indoor dining space.  For drinks, we had Summer white sangria, Julep, Kingston Heat, vodka martini.  Two Starters, Burrata, seafood chowder and mussels. highlights of Mains are definitely the Fried Chicken, scallops and the Chef's special blackened catfish in crawfish etouffe sauce.  The service is good but a bit slow.  It was not crowded so am not sure why food took a bit of time including kids dish and desserts.  It's a good spot for the tastiness of the dishes and the ambience.",
    "source": "Yelp",
    "date": "2023-06-19",
    "helpful": 1
  },
  {
    "id": "rev_371X19",
    "dishId": "d371_3",
    "author": "Shawn S.",
    "rating": 5,
    "content": "Been here twice this May, both times the food has been amazing and the ambiance is unlike anything in our area. Very romantic and comfortable. Beautiful grounds, twinkling lights, good music. The service was good, very friendly. Cocktails and wine were both very good. I'm obsessed with the seafood chowder, cant wait to come back and order it a 3rd time. Would definitely recommend the steak skewers, the burger, and the sweet potato gnocchi. If the desserts are anything like the rest I can imagine they are delicious! Can't wait to come back. We sat in the garden both times, the 2nd time we brought warm jackets for when the sun went down. So happy we have this in the area!! What a wonderful reimagining of the old Mrs K's. Best place to take visitors from out of town or to catch up with friends.",
    "source": "Yelp",
    "date": "2023-05-28",
    "helpful": 1
  },
  {
    "id": "rev_371X20",
    "dishId": "d371_3",
    "author": "Shawn S.",
    "rating": 3,
    "content": "My husband and I went for our first time at 5:30 pm on Thurs. 9/14/22. We mistakenly thought we were meeting another couple who had made reservations. Since we actually did not have reservations we asked to be seated outside. The only tables available were low cocktail tables with Adirondack chairs. We were told we could be seated at a table more appropriate for a meal if one became open. Happy hour prices were still available so my husband ordered a glass of wine. We could not find items suitable for a meal on the garden menu so we asked our server about the menu inside. He told us that it was different and he checked to see if we could be seated inside. He said there was a table available and it was a two top. I went inside to get the table while my husband payed for his wine. At that time the server told us there was a 20% gratuity already added to the check. SURPRISE!\nInside there were several tables open, not just one two top. Most of them stayed open during our entire stay. The sound level was pretty high despite the small number of full tables. The menu was not as limited as outside, but it was not extensive. My husband ordered gnochi and asparagus. I ordered seafood chowder and fried green tomatoes.  The food was tasty. Except for the fried green tomatoes which had a fairly hard thick crust with not much flavor. I noticed that the chowder was warm, but not hot.\nWe shared a slice of chocolate truffle cake. It came straight from the fridge to our table. The frosting was yummy but the cake was dry. The coffee was very good.\nUnfortunately, I had several hours of explosive trips to the toilet starting shortly after we got home.\nWe will not eat here again due to limited and over-priced menu selections and the automatically added gratuity.",
    "source": "Yelp",
    "date": "2022-09-15",
    "helpful": 0
  },
  {
    "id": "rev_371X21",
    "dishId": "d371_3",
    "author": "J J G",
    "rating": 3,
    "content": "Second visit (9/13/2024) the first being early June 2024. Something was definitely off on 9/13. This was a 7pm reservation for 6. Inquired about specials and got a song and dance which finally ended up with us being told that the menu was changing next week and there were not really a specials on that night. Ordered drinks, which seemed to take a bit of time and when they arrives we ordered our meals. Water was brought in 2 carafes and served room temperature and without ice, very strange. No bread, but I do not know if this is usual for this place. Ordered starters of Smoked Rainbow Trout Tartine (2) as well as (2) Seafood Chowder. For some odd reason the 2 seafood chowders came with the entrees with one then having to be boxed top to go home because of the improper serving of it prior to the entree. Our \"waiter\" disappeared, after being informed of the chowder serving blunder ,never to be again for the rest of the evening. The entrees were great and no complaint there but there never was any replacement of the empty water carafes until after our entries were cleared and it was the same room temperature without ice. We had to ask the gentlemen who were clearing the dishes about a desert menu since, as mentioned above, our waiter was MIA yet spotted outdoors taking down umbrellas leaving the bussing staff to pick up the slack. Ordered desserts, the blondie was stale, and asked for the bill. ........ close to 2 1/2 hours after we had first arrived.\n\nCompared to our first visit ,in June , this was extremely disappointing especially for the price! Most likely will skip Zinnia next time we are in town.",
    "source": "TripAdvisor",
    "date": "2024-09-13",
    "helpful": 0
  },
  {
    "id": "rev_371X22",
    "dishId": "d371_3",
    "author": "Patty F",
    "rating": 2,
    "content": "What a disappointment. The positive, the atmosphere. We've loved the place since it was Mrs. K's. Just a truly remarkable space. The live music was very good. The bad, the food. So very pedestrian for an expensive dinner. I had the steak skewers. I knew they would come at room temperature and rare, but I didn't realize it would be a truly horrible piece of meat. It was inedible, as in I had to spit the first bite into my napkin. I make a better Caesar salad at home, from the store bought kit. The gnocchi was okay, if a bit flat. The only actually good offering was the seafood chowder. That was amazing. The service was slow, not his fault. He was the only waiter for the entire room. They did add an automatic 20% tip, which I find insulting. A fine restaurant should know that its clientele will tip well. It's a small point, but for these prices, I do expect the front of the house should be wearing elegant attire, not jeans and gym shoes.",
    "source": "TripAdvisor",
    "date": "2023-12",
    "helpful": 0
  }
];