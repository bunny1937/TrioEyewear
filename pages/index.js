import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import GenderCategory from '../components/GenderCategory';
import TypeCategory from '../components/TypeCategory';
import Banners from '../components/Banners';
import HorizontalScroll from '../components/HorizontalScroll';

const demoProducts = {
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
  const [sunglassesProducts, setSunglassesProducts] = useState(demoProducts.sunglasses);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const sunglassesRes = await fetch('/api/products?category=sunglasses&limit=8');
        
        if (sunglassesRes.ok) {
          const sunglassesData = await sunglassesRes.json();
          if (sunglassesData.products && sunglassesData.products.length > 0) {
            setSunglassesProducts(sunglassesData.products);
          } else {
            setSunglassesProducts([]);
          }
        }
      } catch (error) {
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
