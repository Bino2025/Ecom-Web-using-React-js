export const products = [
  {
    id: 'men-1',
    title: 'Heritage Denim Jacket',
    category: 'men',
    price: 129.99,
    description:
      'A timeless denim jacket crafted from premium cotton with a relaxed, everyday fit.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN6xhYbB3KY-Yw3pIdJkeyr8ZiZn0H1RP3vg&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTY61fVLPBrpCDz_D5UPF0efy-yiswdjx3Nw&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlX18ZMUOEsVpTTcXwh2fBh4413snqyc_rXg&s',
    ],
  },
  {
    id: 'men-2',
    title: 'City Knit Sweater',
    category: 'men',
    price: 89.5,
    description:
      'Lightweight merino blend sweater that layers perfectly for transitional weather.',
    sizes: ['S', 'M', 'L'],
    images: [
      'data:image/jpeg;base64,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',
      'https://media.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000014340169-Blue-BLUE-1000014340169_01-2100.jpg',
      'https://media.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000014440637-Orange-RUST-1000014440637_01-2100.jpg',
    ],
  },
  {
    id: 'men-3',
    title: 'Weekend Chino Pants',
    category: 'men',
    price: 74.0,
    description:
      'Stretch chino pants with tapered legs and a soft, brushed finish for all-day comfort.',
    sizes: ['30', '32', '34', '36'],
    images: [
      'https://img.tatacliq.com/images/i22//437Wx649H/MP000000025040074_437Wx649H_202501142007371.jpeg',
      'https://www.bombayshirts.com/cdn/shop/files/Weekendvibestretchchinos-lavender_copy2_800x.jpg?v=1715942821',
      'https://www.bombayshirts.com/cdn/shop/files/Weekendvibestretchchinos-ightgreencopy3_800x.jpg?v=1715942828',
    ],
  },
  {
    id: 'men-4',
    title: 'Aero Running Sneakers',
    category: 'men',
    price: 149.0,
    description:
      'Responsive road runners with breathable mesh uppers and shock-absorbing midsoles.',
    sizes: ['8', '9', '10', '11'],
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFHFbHNUtLnvLU2ha3u0b5blFp4W5wd38F7Q&s',
      'https://assets.ajio.com/medias/sys_master/root/20250520/g5zE/682c7c1c7a6cd4182f4049f9/-473Wx593H-469753894-black-MODEL.jpg',
      'https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_100,w_1080/v1/assets/images/10527372/2019/12/19/e9e59621-cb7f-4c8f-a227-3b22a297c3ea1576758676189-HRX-by-Hrithik-Roshan-Women-Black-Aero-Active-Running-Shoe-9-1.jpg',
    ],
  },
  {
    id: 'women-1',
    title: 'Silk Midi Dress',
    category: 'women',
    price: 159.99,
    description:
      'Flowy silk midi dress with subtle pleats and a flattering v-neckline.',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
      'https://static.massimodutti.net/assets/public/837f/f0ca/d015490b97cb/fe19845e9148/06625585122-o6/06625585122-o6.jpg?ts=1747747722671',
      'https://d3v4qpjzw4kz8j.cloudfront.net/optimise/2019_07_31_Susie_Dom_UrbanTouch61245.webp?height=880&quality=75&signature=78b42cf12ecdb09cab59251e27c321c255f7e40348e2c348af083e8827c53b31&src0=uploads%2Fproduct_image%2Fphoto%2F5d41eb1b9736d42442397b0b%2F2019_07_31_Susie_Dom_UrbanTouch61245.jpg&version=20221026&watermark=false&width=550',
    ],
  },
  {
    id: 'women-2',
    title: 'Cloud Soft Cardigan',
    category: 'women',
    price: 98.0,
    description:
      'Oversized cardigan knit from ultra-soft yarn for effortless layering.',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://i.etsystatic.com/26021575/r/il/5fdb21/3591048929/il_570xN.3591048929_1z4a.jpg',
      'https://sugercandy.com/cdn/shop/products/cloud-sweater-919766.jpg?v=1718957572',
      'https://cdn.shopify.com/s/files/1/0082/9351/5349/files/PB1042S25_CLOUD_IMAGE1.jpg?v=1750350318',
    ],
  },
  {
    id: 'women-3',
    title: 'Essential Leather Tote',
    category: 'women',
    price: 135.0,
    description:
      'Structured leather tote bag with interior organization for daily essentials.',
    sizes: ['One Size'],
    images: [
      'https://assets.aspinaloflondon.com/cdn-cgi/image/fit=crop%2Cformat=auto%2Cquality=85%2Cwidth=999%2Cheight=999/images/original/329309-042-1172-139900001.jpg',
      'https://assets.aspinaloflondon.com/cdn-cgi/image/fit=crop%2Cformat=auto%2Cquality=85%2Cwidth=999%2Cheight=999/images/original/329301-042-1172-162800001.jpg',
      'https://f08c4e54.aerocdn.com/image-factory/8a745c8bbf85027387ac095c7ed5b6fb2eb88741~334x334/images/products/nzCDUiVRiTQ2MJcT49B7SnrwmdR6XBB2dLjWuUTR.jpg',
    ],
  },
  {
    id: 'women-4',
    title: 'Studio Trainer Sneakers',
    category: 'women',
    price: 112.0,
    description:
      'Lightweight cross-trainers with flexible support for studio classes.',
    sizes: ['6', '7', '8', '9'],
    images: [
      'https://www.sportvision.cz/files/images/slike_proizvoda/media/684/684897-011/images/684897-011_3.jpg',
      'https://i3.mediaport.pl/images/products/13/36/58/nike-684894602-wmns_studio_trainer_2_print-1.jpg',
      'https://i.ytimg.com/vi/WCF1sgj40hc/maxresdefault.jpg',
    ],
  },
]

