insert into features (title, description, display_order)
values
  (
    'To-Go Plants for Every Season',
    'Pick up easy-care herbs, flowers, and leafy favorites matched to the weather, sunlight, and your comfort level.',
    1
  ),
  (
    'Plants on Sale',
    'Find healthy starter plants, planters, soil mixes, and seasonal bundles at approachable prices.',
    2
  ),
  (
    'Other Gardening Help',
    'Get friendly advice for watering, repotting, plant placement, and fixing common beginner problems.',
    3
  )
on conflict (title) do update set
  description = excluded.description,
  display_order = excluded.display_order;

insert into plants (feature_id, name, price_cents, stock, image_url, display_order)
select features.id, plant.name, plant.price_cents, plant.stock, plant.image_url, plant.display_order
from features
join (
  values
    (
      'To-Go Plants for Every Season',
      'Sunny Basil Starter',
      899,
      24,
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80',
      1
    ),
    (
      'To-Go Plants for Every Season',
      'Lavender Patio Pot',
      1499,
      15,
      'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=900&q=80',
      2
    ),
    (
      'To-Go Plants for Every Season',
      'Autumn Pansy Pack',
      1299,
      31,
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
      3
    ),
    (
      'Plants on Sale',
      'Snake Plant',
      1799,
      10,
      'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=900&q=80',
      1
    ),
    (
      'Plants on Sale',
      'Golden Pothos Basket',
      1199,
      18,
      'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=900&q=80',
      2
    ),
    (
      'Other Gardening Help',
      'Beginner Herb Trio',
      2199,
      12,
      'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=80',
      1
    )
) as plant(feature_title, name, price_cents, stock, image_url, display_order)
  on features.title = plant.feature_title
on conflict (feature_id, name) do update set
  price_cents = excluded.price_cents,
  stock = excluded.stock,
  image_url = excluded.image_url,
  display_order = excluded.display_order;
