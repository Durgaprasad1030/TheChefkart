export const categories = ["Starters", "Main Course", "Desert", "Sides"];
export const initialDishes = [
    // ... (Full list of 40 dishes as provided previously)
    // Starters - 10 items
    {
        id: 1,
        name: 'Tandoori Chicken',
        description: 'Chicken marinated in yogurt and spices, roasted in a tandoor.',
        category: 'Starters',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1396604313/photo/roasted-whole-chicken-legs-with-condiment-directly-above-photo.jpg?s=2048x2048&w=is&k=20&c=QmfPyGz4cozkWMImodu5rn9ErTBRUYl5PCYqFCllXt8=',
        ingredients: [{ name: 'Chicken', quantity: '500g' }, { name: 'Yogurt', quantity: '1 cup' }]
    },
    {
        id: 2,
        name: 'Paneer Tikka',
        description: 'Chunks of paneer marinated in spices and grilled in a tandoor.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1186759773/photo/paneer-tikka-at-skewers-in-black-bowl-at-dark-slate-background-paneer-tikka-is-an-indian.jpg?s=2048x2048&w=is&k=20&c=u9dSmWFVpuT_93JsZvBmAGRQHIxqrRGuHpycwIs-cVE=',
        ingredients: [{ name: 'Paneer', quantity: '250g' }, { name: 'Spices', quantity: '2 tbsp' }]
    },
    {
        id: 10,
        name: 'Samosa',
        description: 'A fried pastry with a savory filling, such as spiced potatoes, onions, and peas.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/2148933061/photo/selective-focus-samosa-spiced-potato-filled-pastry-crispy-savory-popular-indian-snack-with.jpg?s=2048x2048&w=is&k=20&c=aTAALtTKdMxwp57zdwo1kN_5vWV9_BOOdmOLvlgO3Os=',
        ingredients: [{ name: 'Potatoes', quantity: '2' }, { name: 'Peas', quantity: '1/2 cup' }]
    },
    {
        id: 11,
        name: 'Chicken 65',
        description: 'A spicy, deep-fried chicken dish originating from Chennai, India.',
        category: 'Starters',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1265209311/photo/fried-chicken-kebab-or-kabab.jpg?s=2048x2048&w=is&k=20&c=MVbuGca75y60DlhtpT6rCLQvjCS2wbmgVjXzZezFkAE=',
        ingredients: [{ name: 'Chicken', quantity: '300g' }, { name: 'Chilli Powder', quantity: '1 tbsp' }]
    },
    {
        id: 12,
        name: 'Gobi Manchurian',
        description: 'Fried cauliflower florets tossed in a spicy, sweet and tangy Manchurian sauce.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1072951288/photo/indian-chilli-chicken-dry-served-in-a-plate-over-moody-background-selective-focus.jpg?s=2048x2048&w=is&k=20&c=2TQij9k0_OOIHYP2WdM5d6rmxePidDhpqRX8FXvnHMU=',
        ingredients: [{ name: 'Cauliflower', quantity: '1 head' }, { name: 'Soy Sauce', quantity: '2 tbsp' }]
    },
    {
        id: 13,
        name: 'Hara Bhara Kabab',
        description: 'A vegetarian kabab made from spinach, peas, and potatoes.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1024552308/photo/hara-bhara-kabab-or-kebab-is-indian-vegetarian-snack-recipe-served-with-green-mint-chutney.jpg?s=2048x2048&w=is&k=20&c=EkuOzTEXPBCk3ptAuLzuJjY3y1tx9OB6_yC5OdU7Cag=',
        ingredients: [{ name: 'Spinach', quantity: '1 cup' }, { name: 'Peas', quantity: '1/2 cup' }]
    },
    {
        id: 14,
        name: 'Chilli Paneer',
        description: 'A popular Indo-Chinese dish where cubes of fried crispy paneer are tossed in a spicy sauce.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1389160681/photo/chilli-mushroom-indian-snack-food.jpg?s=2048x2048&w=is&k=20&c=XKJ2rCrF8-I5GeAGMAX1I_p5Mt00uR7-Z8j3AXnbBCw=',
        ingredients: [{ name: 'Paneer', quantity: '200g' }, { name: 'Bell Peppers', quantity: '1' }]
    },
    {
        id: 15,
        name: 'Fish Fry',
        description: 'Fish marinated in spices and shallow fried until crisp.',
        category: 'Starters',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1309353866/photo/seer-fish-fry.jpg?s=2048x2048&w=is&k=20&c=nJWDtj-X19qLe7mFD1GOy9tCDFroiPOBEn3DtCgcdz4=',
        ingredients: [{ name: 'Fish Fillets', quantity: '4' }, { name: 'Turmeric', quantity: '1 tsp' }]
    },
    {
        id: 16,
        name: 'Seekh Kebab',
        description: 'Minced meat kebabs, seasoned with spices and grilled on skewers.',
        category: 'Starters',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/501266025/photo/seekh-kabab-5.jpg?s=2048x2048&w=is&k=20&c=XUML0d5CXhsaVXCmifmiHGsHLrFFrbq-TfDa9GyFg-s=',
        ingredients: [{ name: 'Minced Lamb', quantity: '500g' }, { name: 'Garam Masala', quantity: '1 tbsp' }]
    },
    {
        id: 17,
        name: 'Aloo Tikki',
        description: 'A small croquette or cutlet made of boiled potatoes, peas, and various curry spices.',
        category: 'Starters',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1204866803/photo/indian-potato-patties-aloo-tikki-served-with-yogurt-close-up-in-a-dish-horizontal-top-view.jpg?s=2048x2048&w=is&k=20&c=IISyVb1BH6NBeNv0eUeqzuOpl0xHwH7anS2bUb1uTSQ=',
        ingredients: [{ name: 'Potatoes', quantity: '4' }, { name: 'Coriander', quantity: '2 tbsp' }]
    },

    // Main Course - 10 items
    {
        id: 3,
        name: 'Dal Makhani',
        description: 'A popular dish from the Punjab region made with black lentils and red kidney beans.',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1170374719/photo/dal-makhani-at-dark-background.jpg?s=2048x2048&w=is&k=20&c=vj91C4Ra1LbxWsIojvR2Z-RqdC_YgfHnvNWatEtTk4U=',
        ingredients: [{ name: 'Black Lentils', quantity: '1 cup' }, { name: 'Butter', quantity: '4 tbsp' }]
    },
    {
        id: 5,
        name: 'Butter Chicken',
        description: 'A rich and creamy curry of chicken in a spiced tomato, butter and cream sauce.',
        category: 'Main Course',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/618457124/photo/butter-chicken-served-with-homemade-indian-naan-bread.jpg?s=2048x2048&w=is&k=20&c=8N71fJY-xg3dqvI65JSG2Z_iVWXJ0Ok_dUa8tpQXg0Y=',
        ingredients: [{ name: 'Chicken', quantity: '500g' }, { name: 'Cream', quantity: '1/2 cup' }]
    },
    {
        id: 18,
        name: 'Palak Paneer',
        description: 'A vegetarian dish consisting of paneer in a thick paste made from puréed spinach.',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1396307254/photo/palak-paneer-and-tandoori-roti.jpg?s=2048x2048&w=is&k=20&c=Ki2z_q8KeUjxUoAgV4aN_21n2dMz7mv98rNOrvKbdbM=',
        ingredients: [{ name: 'Spinach', quantity: '2 bunches' }, { name: 'Paneer', quantity: '200g' }]
    },
    {
        id: 19,
        name: 'Chicken Biryani',
        description: 'A savory chicken and rice dish that includes layers of chicken, rice, and aromatics.',
        category: 'Main Course',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1345624336/photo/chicken-biriyani.jpg?s=2048x2048&w=is&k=20&c=uU0uuti6KOvpQhXuu6VMpgi021o1vZXfOhpMrJXSn1o=',
        ingredients: [{ name: 'Chicken', quantity: '1kg' }, { name: 'Basmati Rice', quantity: '2 cups' }]
    },
    {
        id: 20,
        name: 'Chole Bhature',
        description: 'A combination of chana masala and bhatura/puri, a fried bread made from maida.',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/979914742/photo/chole-bhature-or-chick-pea-curry-and-fried-puri-served-in-terracotta-crockery-over-white.jpg?s=2048x2048&w=is&k=20&c=zhmGombUCMWWkdI2COP1vh1bDma-3wS_FOv4GmHE41s=',
        ingredients: [{ name: 'Chickpeas', quantity: '1 cup' }, { name: 'Flour', quantity: '2 cups' }]
    },
     {
        id: 21,
        name: 'Rogan Josh',
        description: 'An aromatic curried meat dish of Persian or Kashmiri origin.',
        category: 'Main Course',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1253934130/photo/mutton-masala-curry-in-plastic-container-for-home-delivery.jpg?s=2048x2048&w=is&k=20&c=bMwquDa7-ElH16olQPY84O6OCZ-oc7olKHfY68GqCAg=',
        ingredients: [{ name: 'Lamb', quantity: '500g' }, { name: 'Yogurt', quantity: '1 cup' }]
    },
    {
        id: 22,
        name: 'Malai Kofta',
        description: 'A creamy and rich curry with fried potato and paneer balls (koftas).',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1219174099/photo/malai-kofta-curry-in-black-bowl-at-dark-slate-background-malai-kofta-is-indian-cuisine-dish.jpg?s=2048x2048&w=is&k=20&c=7vtyA0JTYdUojuJZYmjfBWqoOXRc6jylPpU51OGNVrY=',
        ingredients: [{ name: 'Paneer', quantity: '100g' }, { name: 'Potatoes', quantity: '2' }]
    },
    {
        id: 23,
        name: 'Shahi Paneer',
        description: 'A preparation of paneer in a thick gravy made up of cream, tomatoes and Indian spices.',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1665320059/photo/indian-paneer-butter-masala-directly-above-photo-on-white-background.jpg?s=2048x2048&w=is&k=20&c=0dK5BfhA95002XggMfophraUN1FnEL3WqRAAPBInXAQ=',
        ingredients: [{ name: 'Paneer', quantity: '250g' }, { name: 'Cashews', quantity: '1/4 cup' }]
    },
    {
        id: 24,
        name: 'Kadai Chicken',
        description: 'A delicious, spicy & flavorful dish made with chicken, onions, tomatoes, ginger, garlic & fresh ground spices.',
        category: 'Main Course',
        isVeg: false,
        imageUrl: 'https://media.istockphoto.com/id/1443602402/photo/chicken-karahi-korma-msala-served-in-dish-isolated-on-table-top-view-of-asian-and-indian-food.jpg?s=2048x2048&w=is&k=20&c=ej7IYQAXo9R7SLhVk78v8RIXyAzy6BuMmWomYylRuX8=',
        ingredients: [{ name: 'Chicken', quantity: '750g' }, { name: 'Bell Peppers', quantity: '2' }]
    },
    {
        id: 25,
        name: 'Aloo Gobi',
        description: 'A vegetarian dish from the Indian subcontinent made with potatoes and cauliflower.',
        category: 'Main Course',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1263763610/photo/indian-mix-veg-or-mixed-vegetable-recipe-served-in-a-bowl-with-chapati.jpg?s=2048x2048&w=is&k=20&c=vTlaWnN0yxi3D4_ZinMmIfGk8aLuD5VkMUwXYMR7IxE=',
        ingredients: [{ name: 'Potatoes', quantity: '3' }, { name: 'Cauliflower', quantity: '1 head' }]
    },

    // Desert - 10 items
    {
        id: 6,
        name: 'Gulab Jamun',
        description: 'Soft, spongy balls made of milk solids, soaked in rose-scented sugar syrup.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/163064596/photo/gulab-jamun.jpg?s=2048x2048&w=is&k=20&c=xCoJpX9VGS0EcxjhRJEjD1Egtuo9R5yis5oJlYa57jk=',
        ingredients: [{ name: 'Milk Powder', quantity: '1 cup' }, { name: 'Sugar', quantity: '2 cups' }]
    },
    {
        id: 7,
        name: 'Ras Malai',
        description: 'A creamy dessert of cottage cheese balls soaked in sweetened, thickened milk.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1159362325/photo/bread-pakora.jpg?s=2048x2048&w=is&k=20&c=byHZdxqMnk7IzCEmFWXVCMJtB0UpACmN9y5z6glcm_0=',
        ingredients: [{ name: 'Milk', quantity: '1 litre' }, { name: 'Sugar', quantity: '1 cup' }]
    },
    {
        id: 26,
        name: 'Jalebi',
        description: 'A spiral-shaped sweet made by deep-frying a wheat-flour batter in pretzel or circular shapes.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://plus.unsplash.com/premium_photo-1669479347010-22c6d4a1b838?w=500&q=80',
        ingredients: [{ name: 'Flour', quantity: '1 cup' }, { name: 'Sugar', quantity: '2 cups' }]
    },
    {
        id: 27,
        name: 'Kheer',
        description: 'A type of pudding from the Indian subcontinent, made by boiling milk, sugar, and rice.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/980089086/photo/rice-pudding-or-kheer-from-india-called-also-called-firnee-served-in-a-bowl-selective-focus.jpg?s=2048x2048&w=is&k=20&c=3hqiq2gnPlo7MfQmzhpKx8AtyPcAIkEWqL0okkkpAsY=',
        ingredients: [{ name: 'Milk', quantity: '1 litre' }, { name: 'Rice', quantity: '1/4 cup' }]
    },
    {
        id: 28,
        name: 'Gajar ka Halwa',
        description: 'A carrot-based sweet dessert pudding from the Indian subcontinent.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1208754471/photo/gajar-ka-halwa.jpg?s=2048x2048&w=is&k=20&c=sprzO6sKDhMZx09Y3miqDs3YjYfViLrcotg_trvKdeU=',
        ingredients: [{ name: 'Carrots', quantity: '1kg' }, { name: 'Milk', quantity: '500ml' }]
    },
    {
        id: 29,
        name: 'Rasgulla',
        description: 'A syrupy dessert popular in the Indian subcontinent, made from ball-shaped dumplings of chhena.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1044080542/photo/indian-rasgulla-or-rosogulla-dessert-sweet-served-in-a-bowl-selective-focus.jpg?s=2048x2048&w=is&k=20&c=BpjzhGcvqwuDT0G5n_RXplzZDP1H-UfbJevzRQrFlnQ=',
        ingredients: [{ name: 'Milk', quantity: '1 litre' }, { name: 'Sugar', quantity: '1.5 cups' }]
    },
    {
        id: 30,
        name: 'Kulfi',
        description: 'A frozen dairy dessert, often described as "traditional Indian ice cream".',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1736097860/photo/kulfi-ice-cream-in-two-clay-pots-with-small-dessert-spoon-on-a-white-background.jpg?s=2048x2048&w=is&k=20&c=jXJxRKBOX5EC9IEv-VoJHMu36WFr9Wq1GetZQZtxCEU=',
        ingredients: [{ name: 'Milk', quantity: '1 litre' }, { name: 'Pistachios', quantity: '1/4 cup' }]
    },
     {
        id: 31,
        name: 'Shahi Tukda',
        description: 'A rich, royal Mughlai dessert made with fried bread slices soaked in milk and sugar syrup.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/2148853988/photo/shahi-tukda-or-shahi-tukra-bread-pudding-sweet-made-with-bread.jpg?s=2048x2048&w=is&k=20&c=ENuvZb5iwNqKoy76KbsSKj2y3B9kUPYWOv3zNgxqvcU=',
        ingredients: [{ name: 'Bread Slices', quantity: '4' }, { name: 'Milk', quantity: '500ml' }]
    },
    {
        id: 32,
        name: 'Moong Dal Halwa',
        description: 'A classic Indian sweet dish made with moong lentils, sugar, ghee and cardamom powder.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1256978725/photo/moong-dal-halwa-or-mung-daal-halva-is-an-indian-sweet-dessert-recipe-garnished-with-dry-fruits.jpg?s=2048x2048&w=is&k=20&c=WBdxvMddJyfER7sKfTUVsU4aOqQp984fGPmo-L7utM0=',
        ingredients: [{ name: 'Moong Dal', quantity: '1 cup' }, { name: 'Ghee', quantity: '1/2 cup' }]
    },
    {
        id: 33,
        name: 'Phirni',
        description: 'A classic slow-cooked Indian sweet pudding made with ground rice, milk and sugar.',
        category: 'Desert',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/692446072/photo/most-famous-indian-sweet-pudding-kheer-or-semiya-khir-in-a-bowl-selective-focus.jpg?s=2048x2048&w=is&k=20&c=UQk0SlqEU0xfkwY3XLXixhMKVzXHGKSFpeHGNY32UvI=',
        ingredients: [{ name: 'Basmati Rice', quantity: '1/4 cup' }, { name: 'Milk', quantity: '1 litre' }]
    },

    // Sides - 10 items
    {
        id: 8,
        name: 'Naan',
        description: 'A leavened, oven-baked flatbread, a staple in Indian cuisine.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1140752821/photo/indian-naan-bread-with-garlic-butter-on-wooden-table.jpg?s=2048x2048&w=is&k=20&c=I6BmJZcRTrKYEN2xm1iyMBFtnkD_ZPued2WdQF_GcYs=',
        ingredients: [{ name: 'Flour', quantity: '2 cups' }, { name: 'Yogurt', quantity: '1/2 cup' }]
    },
    {
        id: 9,
        name: 'Raita',
        description: 'A condiment made with dahi (yogurt) and can be seasoned with coriander, cumin, mint.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1056787708/photo/sauce-of-yogurt-with-herbs-spices-and-cucumber-close-up-on-the-table-raita-horizontal-top-view.jpg?s=2048x2048&w=is&k=20&c=XIY-AnM4lDg_-Yd5F29t_KaygQ3FFpk5KohE0mRG3P0=',
        ingredients: [{ name: 'Yogurt', quantity: '2 cups' }, { name: 'Cucumber', quantity: '1' }]
    },
    {
        id: 34,
        name: 'Garlic Naan',
        description: 'Naan bread flavored with garlic and herbs.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/2163899642/photo/homemade-indian-naan-bread-with-garlic-butter.jpg?s=2048x2048&w=is&k=20&c=HXsrTFXZINc5T5pUXsH9BZgYIS7Arjyz2R2vdcxAMlk=',
        ingredients: [{ name: 'Flour', quantity: '2 cups' }, { name: 'Garlic', quantity: '4 cloves' }]
    },
    {
        id: 35,
        name: 'Tandoori Roti',
        description: 'An unleavened whole wheat bread traditionally cooked in a tandoor.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg',
        ingredients: [{ name: 'Whole Wheat Flour', quantity: '2 cups' }, { name: 'Water', quantity: '1 cup' }]
    },
    {
        id: 36,
        name: 'Papadum',
        description: 'A thin, crisp, disc-shaped food from the Indian subcontinent.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1263817605/photo/masala-papad-or-spicy-papadum-is-an-indian-or-asian-vegetarian-crispy-food-starter-in.jpg?s=2048x2048&w=is&k=20&c=3oEEzD7btt7Mo1QZ4eTLziDqZusJpvD-8EGhE6ZdEnM=',
        ingredients: [{ name: 'Lentil Flour', quantity: '1 cup' }, { name: 'Spices', quantity: '1 tsp' }]
    },
    {
        id: 37,
        name: 'Achar',
        description: 'A variety of pickled fruits and vegetables, a popular condiment.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1189084444/photo/sattu-ka-paratha-stuffed-channa-dal-flour-paratha.jpg?s=2048x2048&w=is&k=20&c=ow1qurNMzx2KnS1ful8waRRSin8XovK3gusn3qfYZk0=',
        ingredients: [{ name: 'Mixed Vegetables', quantity: '2 cups' }, { name: 'Mustard Oil', quantity: '1/2 cup' }]
    },
    {
        id: 38,
        name: 'Onion Salad',
        description: 'A simple salad made with sliced onions, lemon juice, and spices.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        ingredients: [{ name: 'Onions', quantity: '2' }, { name: 'Lemon', quantity: '1' }]
    },
    {
        id: 39,
        name: 'Jeera Rice',
        description: 'A simple and popular rice dish flavored with cumin seeds.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1205482227/photo/indian-traditional-dal-fry-and-jeera-rice-also-known-as-dal-chawal-cooked-lentils-served-with.jpg?s=2048x2048&w=is&k=20&c=UjaFX5sA8GoXcxeQbNKgZs0rGNsWwDGL8TCHs2wCgwY=',
        ingredients: [{ name: 'Basmati Rice', quantity: '1 cup' }, { name: 'Cumin Seeds', quantity: '1 tsp' }]
    },
    {
        id: 40,
        name: 'Lachha Paratha',
        description: 'A multi-layered shallow-fried North Indian flatbread.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://cdn.pixabay.com/photo/2022/05/14/16/17/food-7196023_1280.jpg',
        ingredients: [{ name: 'Whole Wheat Flour', quantity: '2 cups' }, { name: 'Ghee', quantity: '4 tbsp' }]
    },
    {
        id: 41,
        name: 'Mint Chutney',
        description: 'A spicy and refreshing chutney made from fresh mint leaves.',
        category: 'Sides',
        isVeg: true,
        imageUrl: 'https://media.istockphoto.com/id/1132213218/photo/green-chili-thecha-or-chutney-with-ingredients-served-in-a-bowl.jpg?s=2048x2048&w=is&k=20&c=RPVmqgyLb4LUWBQ2w3eo0SLWhfldCz2ju3-mne3nf0I=',
        ingredients: [{ name: 'Mint Leaves', quantity: '1 cup' }, { name: 'Coriander', quantity: '1/2 cup' }]
    }
];
