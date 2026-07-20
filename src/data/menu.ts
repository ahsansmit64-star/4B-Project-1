export type PriceOption = {
  label: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  image: string;
  prices: PriceOption[];
  badge?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
};

export const branches = [
  {
    id: 'prince-road',
    name: 'Prince Road Branch',
    role: 'Default Main Hub',
    address: 'Prince Road, Quetta',
    phone: '+92 308 9703900',
  },
  {
    id: 'spinny-road',
    name: 'Spinny Road Branch',
    role: 'Flagship',
    address: 'Spinny Road (5XX9+38Q), Quetta',
    phone: '081-2853377',
  },
  {
    id: 'nawa-killi',
    name: 'Nawa Killi Branch',
    role: '',
    address: 'Nawa Killi Bypass Road, Near HBL Bank, Quetta',
    phone: '+92 308 9703900',
  },
  {
    id: 'shahbaz-town',
    name: 'Shahbaz Town Branch',
    role: '',
    address: 'Samungli Road (6X6X+PJ7), Shahbaz Town, Quetta',
    phone: '+92 308 9703900',
  },
];

export const menu: MenuCategory[] = [
  {
    id: 'rolls',
    name: '4B Special Roll & Shawarma',
    icon: 'wrap',
    items: [
      { id: 'r1', name: 'Chicken Special Roll', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=500', prices: [{ label: 'Regular', price: 249 }] },
      { id: 'r2', name: 'Chicken Special Shawarma', image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?q=80&w=500', prices: [{ label: 'Regular', price: 269 }] },
      { id: 'r3', name: 'Zinger Shawarma', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=500', prices: [{ label: 'Regular', price: 349 }] },
      { id: 'r4', name: 'Zinger Cheez Shawarma', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=500', prices: [{ label: 'Regular', price: 399 }] },
      { id: 'r5', name: 'Vegetable Shawarma', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=500', prices: [{ label: 'Regular', price: 249 }] },
      { id: 'r6', name: 'Special Cheez Shawarma', image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=500', prices: [{ label: 'Regular', price: 269 }] },
      { id: 'r7', name: 'Zinger Pratha Roll', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=500', prices: [{ label: 'Regular', price: 349 }] },
      { id: 'r8', name: 'Kabab Pratha Roll', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=500', prices: [{ label: 'Regular', price: 399 }] },
      { id: 'r9', name: 'Malai Grill Roll (4 Pcs)', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=500', prices: [{ label: '4 Pcs', price: 599 }], badge: '4 Pcs' },
      { id: 'r10', name: 'Chicken Chilli Milli Roll (4 Pcs)', image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=500', prices: [{ label: '4 Pcs', price: 599 }], badge: '4 Pcs' },
    ],
  },
  {
    id: 'pasta',
    name: '4B Special Pasta',
    icon: 'bowl',
    items: [
      { id: 'p1', name: 'Pizza Pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=500', prices: [{ label: 'Half', price: 549 }, { label: 'Full', price: 899 }] },
      { id: 'p2', name: 'Creamy Fettuccino', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=500', prices: [{ label: 'Half', price: 499 }, { label: 'Full', price: 849 }] },
      { id: 'p3', name: 'Crunchy Pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281313?q=80&w=500', prices: [{ label: 'Half', price: 499 }, { label: 'Full', price: 849 }] },
      { id: 'p4', name: 'Tandoori Pasta', image: 'https://images.unsplash.com/photo-1555949258-eb67b2808201?q=80&w=500', prices: [{ label: 'Full', price: 899 }] },
    ],
  },
  {
    id: 'burgers',
    name: 'Burgers Zone',
    icon: 'burger',
    items: [
      { id: 'b1', name: 'Chicken Petty Burger', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=500', prices: [{ label: 'Regular', price: 349 }] },
      { id: 'b2', name: 'Afghan Burger', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=500', prices: [{ label: 'Regular', price: 299 }] },
      { id: 'b3', name: 'Zinger Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500', prices: [{ label: 'Regular', price: 449 }] },
      { id: 'b4', name: 'Tower Burger', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=500', prices: [{ label: 'Regular', price: 599 }] },
      { id: 'b5', name: 'Double Decker Burger', image: 'https://images.unsplash.com/photo-1583850720814-c10444585145?q=80&w=500', prices: [{ label: 'Regular', price: 699 }] },
      { id: 'b6', name: '4B Special Burger', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f6?q=80&w=500', prices: [{ label: 'Regular', price: 999 }], badge: 'Signature' },
    ],
  },
  {
    id: 'pizza',
    name: '4B Special Pizza',
    icon: 'pizza',
    items: [
      { id: 'pz1', name: '4B Special White Sauce Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500', prices: [{ label: 'Small', price: 749 }, { label: 'Medium', price: 1299 }, { label: 'Large', price: 1699 }], badge: 'Signature' },
      { id: 'pz2', name: 'Bone Fire Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500', prices: [{ label: 'Small', price: 749 }, { label: 'Medium', price: 1299 }, { label: 'Large', price: 1699 }], badge: 'Spicy' },
      { id: 'pz3', name: 'Malai Boti Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500', prices: [{ label: 'Small', price: 749 }, { label: 'Medium', price: 1299 }, { label: 'Large', price: 1699 }] },
      { id: 'pz4', name: 'Behari Kabab Pizza', image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=500', prices: [{ label: 'Small', price: 749 }, { label: 'Medium', price: 1299 }, { label: 'Large', price: 1699 }] },
      { id: 'pz5', name: 'Chicken Tikka Pizza', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }] },
      { id: 'pz6', name: 'Chicken Fajita Pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }] },
      { id: 'pz7', name: 'Afghani Pizza', image: 'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }] },
      { id: 'pz8', name: 'Chicken Tandoori Pizza', image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }] },
      { id: 'pz9', name: 'Cheese Lover Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }], badge: 'Cheesy' },
      { id: 'pz10', name: 'Vegetable Pizza', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=500', prices: [{ label: 'Small', price: 649 }, { label: 'Medium', price: 1199 }, { label: 'Large', price: 1499 }] },
      { id: 'pz11', name: '4B Special Crown Crust Pizza', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=500', prices: [{ label: 'Medium', price: 1799 }, { label: 'Large', price: 1999 }], badge: 'Crown' },
      { id: 'pz12', name: 'Pizza Stacker', image: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?q=80&w=500', prices: [{ label: 'Regular', price: 949 }] },
      { id: 'pz13', name: '4B Stuff Crust Pizza', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=500', prices: [{ label: 'Medium', price: 1699 }, { label: 'Large', price: 1999 }], badge: 'Stuffed' },
    ],
  },
  {
    id: 'platter',
    name: '4B Special Platter & Sandwich',
    icon: 'platter',
    items: [
      { id: 'pl1', name: '4B Special Platter', image: 'https://images.unsplash.com/photo-1534790373866-209d39f800fb?q=80&w=500', prices: [{ label: 'Regular', price: 999 }], badge: 'Feast' },
      { id: 'pl2', name: 'Mexican Sandwich', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=500', prices: [{ label: 'Regular', price: 899 }] },
    ],
  },
  {
    id: 'sides',
    name: 'Side Orders',
    icon: 'fries',
    items: [
      { id: 's1', name: '05 Pcs Chicken Nuggets', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=500', prices: [{ label: '5 Pcs', price: 349 }] },
      { id: 's2', name: '10 Pcs Chicken Nuggets', image: 'https://images.unsplash.com/photo-1585325701165-351af916e581?q=80&w=500', prices: [{ label: '10 Pcs', price: 499 }] },
      { id: 's3', name: '05 Pcs Hot Wings', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=500', prices: [{ label: '5 Pcs', price: 449 }] },
      { id: 's4', name: '10 Pcs Hot Wings', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=500', prices: [{ label: '10 Pcs', price: 699 }] },
      { id: 's5', name: 'Oven Wings (12 Pcs)', image: 'https://images.unsplash.com/photo-1569691899455-88464f6d3ab1?q=80&w=500', prices: [{ label: '12 Pcs', price: 699 }] },
      { id: 's6', name: 'Flaming Wings (12 Pcs)', image: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?q=80&w=500', prices: [{ label: '12 Pcs', price: 799 }], badge: 'Spicy' },
      { id: 's7', name: 'Fries', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=500', prices: [{ label: 'Regular', price: 250 }] },
      { id: 's8', name: 'Mayo Fries', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=500', prices: [{ label: 'Regular', price: 350 }] },
      { id: 's9', name: 'Pizza Fries', image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=500', prices: [{ label: 'Half', price: 449 }, { label: 'Full', price: 799 }] },
      { id: 's10', name: 'Behari Roll', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=500', prices: [{ label: 'Regular', price: 649 }] },
      { id: 's11', name: 'Chicken Broast', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500', prices: [{ label: 'Quarter', price: 499 }, { label: 'Half', price: 699 }, { label: 'Full', price: 1299 }] },
      { id: 's12', name: '15 Pcs Hot Shots', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=500', prices: [{ label: '15 Pcs', price: 549 }] },
      { id: 's13', name: 'Kabab Bites', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500', prices: [{ label: 'Regular', price: 749 }] },
      { id: 's14', name: 'Italian Bites', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=500', prices: [{ label: 'Regular', price: 999 }] },
      { id: 's15', name: 'New Cheese Bites', image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?q=80&w=500', prices: [{ label: 'Regular', price: 649 }] },
      { id: 's16', name: 'Pizza Burger', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=500', prices: [{ label: 'Regular', price: 549 }] },
    ],
  },
  {
    id: 'drinks',
    name: 'Hot & Cold Drinks & Beverages',
    icon: 'cup',
    items: [
      { id: 'd1', name: 'Kashmiri Chai', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=500', prices: [{ label: 'Cup', price: 220 }] },
      { id: 'd2', name: 'Long Black Cup', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=500', prices: [{ label: 'Cup', price: 200 }] },
      { id: 'd3', name: 'Cappuccino', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=500', prices: [{ label: 'Cup', price: 200 }] },
      { id: 'd4', name: 'Hot Chocolate', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=500', prices: [{ label: 'Cup', price: 200 }] },
      { id: 'd5', name: 'Espresso', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=500', prices: [{ label: 'Cup', price: 200 }] },
      { id: 'd6', name: 'Latte', image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=500', prices: [{ label: 'Cup', price: 200 }] },
      { id: 'd7', name: 'Karak Chai', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=500', prices: [{ label: 'Cup', price: 100 }] },
      { id: 'd8', name: 'Mineral Water', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4e?q=80&w=500', prices: [{ label: 'Small', price: 70 }, { label: 'Large', price: 90 }] },
      { id: 'd9', name: 'String Cold Drink', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500', prices: [{ label: 'Can', price: 120 }] },
      { id: 'd10', name: 'Tin Drinks', image: 'https://images.unsplash.com/photo-1581009146145-b5d0e1ed843c?q=80&w=500', prices: [{ label: 'Tin', price: 80 }] },
      { id: 'd11', name: '500 ml Drinks', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=500', prices: [{ label: '500ml', price: 100 }] },
      { id: 'd12', name: '1.5 Liter Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=500', prices: [{ label: '1.5L', price: 170 }] },
    ],
  },
  {
    id: 'deals',
    name: '4B Diamond Deals & Member Deals',
    icon: 'deal',
    items: [
      { id: 'dl1', name: 'Deal 1', description: '1 Crispy Petty Burger, 1 Regular Fries, 1 Tin', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=500', prices: [{ label: 'Deal', price: 549 }], badge: 'Deal' },
      { id: 'dl2', name: 'Deal 2', description: '2 Zinger Burger, 1 Regular Fries, 1 Drink 500 ml', image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=500', prices: [{ label: 'Deal', price: 999 }], badge: 'Deal' },
      { id: 'dl3', name: 'Deal 3', description: '1 4B Small Pizza, 1 Fries, 1 Tin', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=500', prices: [{ label: 'Deal', price: 999 }], badge: 'Deal' },
      { id: 'dl4', name: 'Deal 4', description: '4 Chicken Afghani Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=500', prices: [{ label: 'Deal', price: 1349 }], badge: 'Deal' },
      { id: 'dl5', name: 'Deal 5', description: '3 Zinger Burger, 1 Regular Fries, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500', prices: [{ label: 'Deal', price: 1599 }], badge: 'Deal' },
      { id: 'dl6', name: 'Deal 6', description: '2 4B Small Pizza, 1 Half Pasta, 1 Regular Fries, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500', prices: [{ label: 'Deal', price: 1699 }], badge: 'Deal' },
      { id: 'dl7', name: 'Deal 7', description: '4 Zinger Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=500', prices: [{ label: 'Deal', price: 1799 }], badge: 'Deal' },
      { id: 'dl8', name: 'Deal 8', description: '1 4B Medium Pizza, 1 Half Pasta, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500', prices: [{ label: 'Deal', price: 1899 }], badge: 'Deal' },
      { id: 'dl9', name: 'Deal 9', description: '3 Zinger Burger, 3 Shawarma, 1 Fries, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?q=80&w=500', prices: [{ label: 'Deal', price: 1999 }], badge: 'Deal' },
      { id: 'dl10', name: 'Deal 10', description: '2 4B Small Pizza, 2 Zinger Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=500', prices: [{ label: 'Deal', price: 2149 }], badge: 'Deal' },
      { id: 'dl11', name: 'Deal 11', description: '1 4B Medium Pizza, 3 Zinger Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500', prices: [{ label: 'Deal', price: 2199 }], badge: 'Deal' },
      { id: 'dl12', name: 'Deal 12', description: '1 4B Large Pizza, 3 Zinger Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=500', prices: [{ label: 'Deal', price: 2499 }], badge: 'Deal' },
      { id: 'dl13', name: 'Deal 13', description: '1 4B Large Pizza, 1 Large Pizza (Reg), 1 Full Pasta, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=500', prices: [{ label: 'Deal', price: 3499 }], badge: 'Deal' },
      { id: 'dl14', name: 'Deal 14', description: '1 4B Large Pizza, 1 Large Pizza (Reg), 2 Crispy Petty Burger, 2 Zinger Burger, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=500', prices: [{ label: 'Deal', price: 4199 }], badge: 'Deal' },
      { id: 'dl15', name: 'Deal 15', description: '2 4B Large Pizza, 3 Zinger Burger, 1 Full Pasta, 10 Pcs Hot Wings, 1 Regular Fries, 1 Drink 1.5 Ltr', image: 'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=500', prices: [{ label: 'Deal', price: 4899 }], badge: 'Mega' },
      { id: 'dl16', name: 'Deal 16', description: '1 4B Large Pizza, 2 Large Pizza (Regular), 4 Crispy Petty Burger, 4 Chicken Shawarma, 1 Family Fries, 2 Drinks 1.5 Ltr', image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=500', prices: [{ label: 'Deal', price: 5999 }], badge: 'Family' },
      { id: 'dl17', name: 'Birthday Deal', description: '2 4B Large Special Pizza, 10 Hot Wings, 10 Nuggets, 2 Pound Cake, 2 1.5 Ltr Drink, 2 Zinger Burger, 1 Family Fries', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500', prices: [{ label: 'Deal', price: 8999 }], badge: 'Birthday' },
      { id: 'dl18', name: '4B Member Deal (Buy 1 Get 1 Free)', description: '4B Special Flavour - Buy 1 Get 1 Free', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500', prices: [{ label: 'Small', price: 1399 }, { label: 'Medium', price: 2299 }, { label: 'Large', price: 2649 }], badge: 'B1G1' },
    ],
  },
];

export const toppings = [
  { id: 'cheese', name: 'Extra Cheese', price: 150 },
  { id: 'olives', name: 'Olives', price: 100 },
  { id: 'mushroom', name: 'Mushrooms', price: 120 },
  { id: 'onion', name: 'Onion', price: 60 },
  { id: 'pepper', name: 'Capsicum', price: 80 },
  { id: 'jalapeno', name: 'Jalapeño', price: 90 },
  { id: 'chicken', name: 'Extra Chicken', price: 200 },
  { id: 'beef', name: 'Beef Topping', price: 250 },
];

export const DELIVERY_FEE = 100;
