import { useState } from 'react'
import './App.css'
import MedicineCard from './components/MedicineCard'
import zincImg from './assets/zinc.jpg'
import omegaImg from './assets/omega3.jpg'
import magnesiumImg from './assets/magnesium.jpg'

// Bitta massivda 3 xil dori vositasi
const medicines = [
  {
    id: 1,
    image: zincImg,
    title: 'Zinc 50mg Immune Support',
    rating: 5,
    reviews: 128,
    description:
      'Essential trace mineral that supports immune defense, skin health, and healthy cellular metabolism',
    tags: ['Immune support', 'Non-GMO'],
    servingSize: '1 tablet',
    totalServings: '60 servings',
    affordability: 1,
    price: 14,
  },
  {
    id: 2,
    image: omegaImg,
    title: 'Omega-3 Fish Oil 1000mg',
    rating: 5,
    reviews: 214,
    description:
      'Purified deep-sea EPA & DHA softgels to support heart, brain, eye, and joint health every day',
    tags: ['Heart & Brain', 'Mercury free'],
    servingSize: '2 softgels',
    totalServings: '45 servings',
    affordability: 2,
    price: 22,
  },
  {
    id: 3,
    image: magnesiumImg,
    title: 'Magnesium Glycinate 240mg',
    rating: 4,
    reviews: 96,
    description:
      'High-absorption chelated magnesium to promote deep sleep, calm nerves, and muscle recovery',
    tags: ['Sleep & Calm', 'Gluten free'],
    servingSize: '2 capsules',
    totalServings: '30 servings',
    affordability: 2,
    price: 24,
  },
]

export default function App() {
  const [selectedNotice, setSelectedNotice] = useState('')

  function handleBuy(title, price) {
    setSelectedNotice(`${title} ($${price}) savatchaga qo'shildi!`)
    setTimeout(() => setSelectedNotice(''), 2500)
  }

  return (
    <main className="page-wrapper">
      <h1 className="section-heading">Supplements</h1>

      <section className="cards-grid">
        {medicines.map((item) => (
          <MedicineCard
            key={item.id}
            image={item.image}
            title={item.title}
            rating={item.rating}
            reviews={item.reviews}
            description={item.description}
            tags={item.tags}
            servingSize={item.servingSize}
            totalServings={item.totalServings}
            affordability={item.affordability}
            price={item.price}
            onBuy={handleBuy}
          />
        ))}
      </section>

      {selectedNotice && (
        <div className="toast-banner" role="status">
          {selectedNotice}
        </div>
      )}
    </main>
  )
}
