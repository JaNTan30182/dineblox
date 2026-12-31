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
  },
  {
    "id": "r372",
    "name": "Pantaleone's",
    "cuisine": "Italian",
    "location": "Denver, CO",
    "address": "2120 S Holly St, Denver, CO 80222",
    "rating": 4.4,
    "priceLevel": 2,
    "imageUrl": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4nwBcSo7EKdIHhfdEQ_gKqG4zYcdYGppb61ywWBW2daWuRtFvpkXARrcShJja7WEsBlaHwCzqgRHIWQ7BAfGGqPxyNm1TSCbJtUY-n5hEe9MlTxRHyodOIAb9HJcM-nkMssrf72TAMPeXv=s680-w680-h510-rw"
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
  },
  {
    "id": "d372_1",
    "restaurantId": "r372",
    "name": "Greek Salad",
    "description": "Romaine, feta, Kalamata olives, green peppers, red onions, tomatoes, cucumbers, pepperoncini, oregano and Greek vinaigrette dressing.",
    "price": 17.00,
    "category": "Salads",
    "tags": [
      "salad",
      "vinaigrette",
      "feta"
    ],
    "imageUrls": [
      "https://s3-media0.fl.yelpcdn.com/bphoto/CsT4bUEVUqm_BZAIxToh1Q/o.jpg"
    ],
    "rating": 4.7,
    "visualAppealScore": 8.1,
    "reviewScore": 9.4,
    "overallScore": 8.75,
    "allergens": [
      "Milk",
      "Sulfites"
    ],
    "secretScore": 77.0
  },
  {
    "id": "d372_2",
    "restaurantId": "r372",
    "name": "Carnivore",
    "description": "House made pizza sauce, mozzarella, capicola ham, sausage, pepperoni.",
    "price": 26.00,
    "category": "Pizzas",
    "tags": [
      "pizza",
      "meat",
      "pepperoni"
    ],
    "imageUrls": [
      "https://static.spotapps.co/spots/69/645e8d5dda4c599d93bd38452fa776/full",
      "https://s3-media0.fl.yelpcdn.com/bphoto/gfagP4MAbzVsrNhpGphJAg/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/7adSk_vRx_egkROu1K2nHA/o.jpg",
      "https://s3-media0.fl.yelpcdn.com/bphoto/MJNMHJ8O6-4W3u2d9FyFhQ/o.jpg"
    ],
    "rating": 4.9,
    "visualAppealScore": 8.4,
    "reviewScore": 9.8,
    "overallScore": 9.1,
    "allergens": [
      "Milk",
      "Sulfites"
    ],
    "secretScore": 186.0
  },
  {
    "id": "d372_3",
    "restaurantId": "r372",
    "name": "Baked Ziti",
    "description": "House made marinara, topped with mozzarella • Add Ricotta Cheese +$3",
    "price": 19.00,
    "category": "Entrees",
    "tags": [
      "ziti",
      "mozzarella",
      "marinara"
    ],
    "imageUrls": [
      "https://static.spotapps.co/spots/ff/2c0e0dfe4f4b4f9d1830adab517fd8/full"
    ],
    "rating": 4.6,
    "visualAppealScore": 8.7,
    "reviewScore": 9.2,
    "overallScore": 8.95,
    "allergens": [
      "Wheat",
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
  },
  {
    "id": "rev_372X1",
    "dishId": "d372_1",
    "author": "Caroline Joy",
    "rating": 5,
    "content": "I'm a big fan of Mr. Ramsey so I had to give this a try.\n\nNegatives: I ordered delivery and asked for silverware and didn't get it. The dough on the pizza was a little too chewy for my taste but my kids really liked it.\n\nPositives: The toppings on the pizza were delicious, the meatballs were tasty too\nI think the secret is in the sauce. I don't know if I would call it the best pizza in Denver, but my kids would, and I would say it is close. Very filling. The Greek salad though... that one is why I bumped this up from 4 to 5 stars. It has got to be a Golden Ramsey salad!!! Fresh ingredients! Delicious dressing! Seriously impressive for a salad. Balanced and not overpowering but so tasty. I can't believe the salad was delivery. I'd say it is the best Greek salad in Denver.\n\nAll in all-- WE WILL ORDER AGAIN! I want to try a Ceasar Salad... and a canoli. My boys want to try the Pepperoni pizza. This may be one of our new favorite pizza places. A little pricey, but man, that Greek Salad was worth it if you want something fresh.",
    "source": "Google",
    "date": "2021",
    "helpful": 0
  },
  {
    "id": "rev_372X2",
    "dishId": "d372_1",
    "author": "Logan Glendening",
    "rating": 5,
    "content": "Food was really good. Pizza was fantastic and the sausage was really tasty.\n\nGreek salad we ate was very good and the vinaigrette I could tell was homemade.\n\nWish they still had a dining room but still tasted fantastic",
    "source": "Google",
    "date": "2023",
    "helpful": 3
  },
  {
    "id": "rev_372X3",
    "dishId": "d372_1",
    "author": "Mom Laura",
    "rating": 5,
    "content": "Love the Greek salad and supreme pizza! Pete the owner is so super funny and has that good old New York personality! Very cool guy, great food, nice place.",
    "source": "Google",
    "date": "2020",
    "helpful": 5
  },
  {
    "id": "rev_372X4",
    "dishId": "d372_1",
    "author": "Brittany Calvert",
    "rating": 5,
    "content": "Awesome crust. Vegetarian? Order a basil pizza. Not-a-vegetarian? Order a pepperoni and mushroom pizza.\nThe Greek salad is, seriously, the best salad I’ve had from a pizza joint in my life. It’s fresh and packed with yummy surprises.\nEat local!",
    "source": "Google",
    "date": "2020",
    "helpful": 6
  },
  {
    "id": "rev_372X5",
    "dishId": "d372_1",
    "author": "Sven S",
    "rating": 5,
    "content": "I am a big Gordon Ramsey fan and as I just moved to Denver I wanted to try one of his Kitchen Nightmare restaurants as most of them have since closed down. Panteleon's is still there and so worth going! The crust is perfect and the wife loved the Greek salad. Going to the location was fun as I had seen it on the TV show but what really made it great was how nice Paulette was. She humored all of my Gordon Ramsey questions and was so friendly. I will forever be a fan and patron as the food was great and the Paulette was so awesome!",
    "source": "TripAdvisor",
    "date": "2018-02",
    "helpful": 10
  },
  {
    "id": "rev_372X6",
    "dishId": "d372_1",
    "author": "circle321",
    "rating": 5,
    "content": "We went for an early dinner at about 4:00. Pete, the owner, was our waiter. He was so fun to talk to. He spent a lot of time with us chatting. He also served us a delicious pizza and Greek salad. Good portions and good prices.",
    "source": "TripAdvisor",
    "date": "2018-07",
    "helpful": 5
  },
  {
    "id": "rev_372X7",
    "dishId": "d372_1",
    "author": "Reem J.",
    "rating": 5,
    "content": "Great restaurant. Love their pizzas and salads so much. The Greek salad is my fave!",
    "source": "Yelp",
    "date": "2022-05-01",
    "helpful": 0
  },
  {
    "id": "rev_372X8",
    "dishId": "d372_1",
    "author": "Chrys H.",
    "rating": 3,
    "content": "Overpriced pizza. We ordered this as takeout after seeing it on Gordon Ramsay's Kitchen nightmares. Sausage + mushroom pizza, pepperoni for kids and a large Greek salad. The ingredients are fresh - I will give them that but the pizza is soggy in the middle and the salad dressing is flavorless - it needs more vinegar as it is basically just oil and spices. Not worth the price in my opinion. Too many other great options in Denver.",
    "source": "Yelp",
    "date": "2021-04-08",
    "helpful": 0
  },
  {
    "id": "rev_372X9",
    "dishId": "d372_1",
    "author": "Patsy H.",
    "rating": 5,
    "content": "Wow, Pantaleone's was definitely great. The menu items were really good and the prices are really reasonable. I can't recommend Greek Salad more. I think every one will love this heavenly food. Workers ensured every thing was okay. Overall I'll recommend Pantaleone's to anyone which I have.",
    "source": "Yelp",
    "date": "2021-01-06",
    "helpful": 0
  },
  {
    "id": "rev_372X10",
    "dishId": "d372_1",
    "author": "William Y.",
    "rating": 4,
    "content": "The greek salad is huge. Can be shared with 3, maybe even 4 people. It was delicious. Had a small pepperoni pizza. As a true New Yorker, it was actually pretty good. The sauce is delicious. The pizza is on the floppy side so if you're a fan of crunchy pizza, then you might not enjoy it. But it's still pretty good. Solid place.",
    "source": "Yelp",
    "date": "2019-09-05",
    "helpful": 0
  },
  {
    "id": "rev_372X11",
    "dishId": "d372_2",
    "author": "Caroline Joy",
    "rating": 5,
    "content": "A review from me and my kids: We got pizza for the first time from here today. Overall, it was outstanding, quality traditional Italian pizza. My daughter said the crunch of the crust was phenomenal, my son said the meats on the Carnivore pizza \"met Italian expectations and were way better than Dominoes\" (he's 8). Overall, we were totally impressed and will definitely come back again to try other pies.\n\nP.s., we totally blew it because we forgot to try the cannolis. Next time!",
    "source": "Google",
    "date": "2026-06",
    "helpful": 3
  },
  {
    "id": "rev_372X12",
    "dishId": "d372_2",
    "author": "Darlene Zagar",
    "rating": 5,
    "content": "Ordered the Carnivore on New Year's Eve and it was awesome. The best homemade sauce and they give you extra on the side. The sausage was beyond good. This place has my business. If you haven't tried it yet what are you waiting for you will not be disappointed.",
    "source": "Google",
    "date": "2025-12-31",
    "helpful": 5
  },
  {
    "id": "rev_372X13",
    "dishId": "d372_2",
    "author": "Jon T",
    "rating": 5,
    "content": "We had seen this restaurant on Kitchen Nightmares in the past, so we decided to finally try it out and got a few pizzas for takeout. We were a bit disappointed to see that there was no longer a dine-in option when we placed our order online. However, it became pretty obvious why that was the case once I stepped inside. The restaurant has definitely changed its layout from when it aired on TV to be similar to many other pizza places where it's mostly just the kitchen and counter and a small seating area for people to wait for their pizzas.\n\nAs I walked in, the owner Pete was standing in the kitchen, and it was actually exciting to see him in person! He was super friendly as well! I was talking to my wife about the bakery next door, and he started talking about how they're a great place and was extremely supportive of them. He went over with us and introduced us to the owner of the bakery, chatted briefly, and then went back to his restaurant. Next time, I'll have to remember to grab a Napoleon for him\n\nBut back to the food, I really liked that he kept the pizzas near the oven so they would stay warm. The pizzas were a pretty good size even though they are called \"small\" on the menu. My wife got the Zesty Aloha and she ate half of it before we had even gotten home. My brother got the Roma and did the same thing. I was unfortunately driving, but I at least got a few bites in and loved it! I was able to eat my Carnivore pizza once I got home. The pizza sauce is great, the dough was perfectly cooked, and the toppings were plentiful and definitely quality! In fact, my wife told me I had to leave a review after seeing how big and how many toppings were on our pizzas",
    "source": "Google",
    "date": "2024",
    "helpful": 54
  },
  {
    "id": "rev_372X14",
    "dishId": "d372_2",
    "author": "Jon T",
    "rating": 5,
    "content": "My wife and I saw an episode of Pantaleone's on Kitchen Nightmares and thought we should try it as our first Quarantine Pizza during CO-VID. We were impressed!! One of the best new york style pizza's we have had in Denver. The pizza itself was cooked to perfection. Here is why we loved it!\n\nCrust: crispy, fresh, great flavor, and not overcooked\n\nSauce: fresh, great flavor and mixture of spices especially oregano I believe, right amount of sauce for the pizza.\n\nToppings: Had the Carnivore Pizza and they were all delicious, fresh, and we especially loved the sausage.\n\nOur only critique was some bites of the slices had more of a oregano punch then other bites. So a bit overpowering at times. Other than that fantastic pizza! We will be back for sure and excited to try more items on their menu. Loved meeting Pete! He is a great guy! Do yourself a favor and try the pizza at Pantaleone's you won't be disappointed!",
    "source": "Google",
    "date": "2020",
    "helpful": 36
  },
  {
    "id": "rev_372X15",
    "dishId": "d372_2",
    "author": "Juan Rivera",
    "rating": 5,
    "content": "My goodness the food was beyond expectations carnivore pizza had spectacular flavor, Pete was very friendly. I can't recommend Pantaleones enough will be back soon !!!!",
    "source": "Google",
    "date": "2024",
    "helpful": 3
  },
  {
    "id": "rev_372X16",
    "dishId": "d372_2",
    "author": "Stefanie Wagner",
    "rating": 5,
    "content": "We had the carnivore. It was delicious, and the owner is a riot!",
    "source": "Google",
    "date": "2023",
    "helpful": 1
  },
  {
    "id": "rev_372X17",
    "dishId": "d372_2",
    "author": "ZCT808",
    "rating": 5,
    "content": "Fairly recently I came across an old episode of Kitchen Nightmares with Gordon Ramsay, who visited this restaurant and gave it a makeover in 2013. So when visiting the city for business, knowing that the restaurant was still open, I decided to swing by after work.\n\nClearly, the restaurant has seen better days. You can still see decor from the makeover featured in the show. They have now pivoted to a delivery service, take out and supplying food delivery companies as opposed to a dine in experience.\n\nPete, the owner, was the only person working when I arrived. I didn’t mention I’d seen him on the show, but he was welcoming, warm, kind, funny, and a great character. Super friendly, great sense of humor. It was a real pleasure to meet him.\n\nThe pizza he cooked me was excellent. No kitchen nightmare here. I feel he really did take on board some of Chef Ramsay’s advice, and took his food to another level. I went with the Carnivore option, the dough was great, as was the sauce. There was a good balance of cheese and meat. A lot to like. Who knows if it is the best in Denver as they have long claimed, but it was certainly very nice, and I’m so glad I had the time to head over there.\n\nThe restaurant business is a tough one, and it is no secret that many restaurants that feature on Kitchen Nightmares don’t make it long term. I’m so glad this one is still around. I hope to return next time work brings me to Denver.",
    "source": "TripAdvisor",
    "date": "2024-12",
    "helpful": 2
  },
  {
    "id": "rev_372X18",
    "dishId": "d372_2",
    "author": "PeacePuppy",
    "rating": 5,
    "content": "We've loved Pantaleone's New York City styled pizzas for years. We have tried several other Denver pizza places over the years, but none of them can match the high quality & great types of Pantaleone's pizzas. (We're transplanted New Yorkers & know what really excellent pizza tastes like.)\n\nPantaleone's Feast or Carnivore pizza is perfect if we're very hungry. The Feast pizza has mozzarella, pepperoni, sausage, mushrooms, peppers, onions & black olives & the Carnivore pizza has sausage, pepperoni, mozzarella, capicola & tomato sauce.\n\nBut our very favorites are the Greek (spinach, mozzarella, feta, dill, oregano & olive oil) & Aegean (grape tomatoes, mozzarella,ricotta, feta, oregano & olive oil) pizzas. Pantaleone's wonderful & very hard working owner Pete continues to take great pride in making truly delicious pizzas. Note: Pantaleone's pizzas are available only for take out, but given our Covid related concerns, that's just fine with us.",
    "source": "TripAdvisor",
    "date": "2022-09",
    "helpful": 6
  },
  {
    "id": "rev_372X19",
    "dishId": "d372_2",
    "author": "Mark C.",
    "rating": 5,
    "content": "THE REAL DEAL! The dough is chewy delicious Heaven. If you have been to N.Y and had a Real \"Pie\", this is perfection! Italian sausage was super tasty! Carnivore pizza was hard to stop eating, so good!",
    "source": "Yelp",
    "date": "2020-11-17",
    "helpful": 0
  },
  {
    "id": "rev_372X20",
    "dishId": "d372_2",
    "author": "Michael S.",
    "rating": 5,
    "content": "My wife and I saw an episode of Pantaleone's on Kitchen Nightmares and thought we should try it as our first Quarantine Pizza during CO-VID. We were impressed!! One of the best new york style pizza's we have had in Denver. The pizza itself was cooked to perfection. Here is why we loved it! Crust: crispy, fresh, great flavor, and not overcooked Sauce: fresh, great flavor and mixture of spices especially oregano I believe, right amount of sauce for the pizza. Toppings: Had the Carnivore Pizza and they were all delicious, fresh, and we especially loved the sausage. Our only critique was some bites of the slices had more of a oregano punch then other bites. So a bit overpowering at times. Other than that fantastic pizza! We will be back for sure and excited to try more items on their menu. Loved meeting Pete! He is a great guy! Do yourself a favor and try the pizza at Pantaleone's you won't be disappointed!",
    "source": "Yelp",
    "date": "2020-04-04",
    "helpful": 0
  },
  {
    "id": "rev_372X21",
    "dishId": "d372_2",
    "author": "Mike G.",
    "rating": 5,
    "content": "Great pizza. Great service. Pete is a fun guy. Defiant ally best pizza in Denver!!! Had the carnivore pizza and the meatballs. So good will be back next tine in Denver. Great looking space",
    "source": "Yelp",
    "date": "2020-02-18",
    "helpful": 0
  },
  {
    "id": "rev_372X22",
    "dishId": "d372_2",
    "author": "Mai L.",
    "rating": 4,
    "content": "Denver's best pizza? They have a sign outside declaring that. My co-workers and I decided to go here for lunch. My boss was telling us how it was on one of Gordon Ramsey's show so i was skeptical what to expect. . Place was empty and he was able to accommodate 8 of us and a baby! The guy (I'm assuming the owner) was dry and bossy like a real New York Italian man. Too funny. We order two Caesar Salads. It comes as the head of lettuce with shave Parmesan on it. Delicious and classy. We ordered a cheese pizza and a carnivore pizza to split. The pizzas were smaller than expected for a large. BUTTttt the crust and the Cheese were delicious. If the crust was cooked just a bit longer - I would've loved it. For those who are okay with a softer foldable crust - it's fine.",
    "source": "Yelp",
    "date": "2019-12-15",
    "helpful": 0
  },
  {
    "id": "rev_372X23",
    "dishId": "d372_2",
    "author": "Emily C.",
    "rating": 5,
    "content": "Went in today! Got there absolutely no one is in the restaurant, and once we got our pizza and amazing service, quickly realized the lack of people was not indicative of how good of a restaurant this is. Owner cares about your experience and puts who he is in his food, you can see and taste the passion! Great restaurant, our new favorite pizza place! I got the Greek pizza and my boyfriend got the carnivore pizza both equally as happy",
    "source": "Yelp",
    "date": "2015-06-04",
    "helpful": 0
  },
];