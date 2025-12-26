import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import GenderCategory from '../components/GenderCategory';
import TypeCategory from '../components/TypeCategory';
import Banners from '../components/Banners';
import HorizontalScroll from '../components/HorizontalScroll';

const demoProducts = {
  power: [
    { id: 'p1', name: 'Classic Rectangle', category: 'power', subcategory: 'Rectangle', price: 129, originalPrice: 179, isNew: true, image: '' },
    { id: 'p2', name: 'Modern Round', category: 'power', subcategory: 'Round', price: 149, image: '' },
    { id: 'p3', name: 'Elite Square', category: 'power', subcategory: 'Square', price: 169, isNew: true, image: '' },
    { id: 'p4', name: 'Progressive Plus', category: 'power', subcategory: 'Progressive', price: 199, originalPrice: 249, image: '' },
    { id: 'p5', name: 'Slim Oval', category: 'power', subcategory: 'Oval', price: 139, image: '' },
    { id: 'p6', name: 'Bold Cat Eye', category: 'power', subcategory: 'Cat Eye', price: 159, isNew: true, image: '' },
  ],
  sunglasses: [
    { id: 's1', name: 'Aviator Gold', category: 'sunglasses', subcategory: 'Aviator', price: 189, originalPrice: 239, isNew: true, image: '' },
    { id: 's2', name: 'Wayfarer Black', category: 'sunglasses', subcategory: 'Wayfarer', price: 169, image: '' },
    { id: 's3', name: 'Retro Round', category: 'sunglasses', subcategory: 'Round', price: 149, isNew: true, image: '' },
    { id: 's4', name: 'Sport Shield', category: 'sunglasses', subcategory: 'Shield', price: 199, image: '' },
    { id: 's5', name: 'Oversized Glam', category: 'sunglasses', subcategory: 'Oversized', price: 179, originalPrice: 219, image: '' },
    { id: 's6', name: 'Clubmaster', category: 'sunglasses', subcategory: 'Clubmaster', price: 159, isNew: true, image: '' },
  ]
};

export default function Home() {
  const [powerProducts, setPowerProducts] = useState(demoProducts.power);
  const [sunglassesProducts, setSunglassesProducts] = useState(demoProducts.sunglasses);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const powerRes = await fetch('/api/products?category=power&limit=8');
        const sunglassesRes = await fetch('/api/products?category=sunglasses&limit=8');
        
        if (powerRes.ok) {
          const powerData = await powerRes.json();
          if (powerData.products && powerData.products.length > 0) {
            setPowerProducts(powerData.products);
          } else {
            setPowerProducts([]); // No fallback to demo if DB is empty but connected
          }
        }
        
        if (sunglassesRes.ok) {
          const sunglassesData = await sunglassesRes.json();
          if (sunglassesData.products && sunglassesData.products.length > 0) {
            setSunglassesProducts(sunglassesData.products);
          } else {
            setSunglassesProducts([]);
          }
        }
      } catch (error) {
        setPowerProducts([]);
        setSunglassesProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Head>
        <title>TrioEyewear - Premium Eyewear Collection</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <Layout>
        <Hero />
        <GenderCategory />
        <TypeCategory />
        <Banners />
        <HorizontalScroll
          title="Power Glasses"
          subtitle="Precision lenses for crystal clear vision"
          products={powerProducts}
          seeAllLink="/products/power"
          seeAllText="View All Power Glasses"
        />
        <HorizontalScroll
          title="Sunglasses"
          subtitle="Shield your eyes in style"
          products={sunglassesProducts}
          seeAllLink="/products/sunglasses"
          seeAllText="View All Sunglasses"
        />
      </Layout>
    </>
  );
}
