import React from 'react'
import Cards from './components/Cards'
import Shoes from './assets/Picture.png'

const App = () => {
  
  const Products = [
    { id: 1,
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#CBCBCB]", 
      buttonColor: "bg-[#A5A5A5]"
    },
    { id: 2, 
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#5CA7FF]",
      buttonColor: "bg-[#FFC700]"
    },
    { id: 3, 
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#D083FF]",
      buttonColor: "bg-[#00FFB2]" 
    },
    { id: 4, 
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#FF99E2]",
      buttonColor: "bg-[#FFF500]" 
    },
    { id: 5, 
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#C5C1C7]",
      buttonColor: "bg-[#00FFB2]" 
    },
    { id: 6, 
      title: "NIKE AIR FORCE 1 ‘07 (white/black)", 
      price: "$89.99", 
      image: Shoes,
      borderColor: "bg-[#5CFF62]",
      buttonColor: "bg-[#FFC700]" 
    }
  ]

  return (
    <div className="min-h-screen bg-[#2A5AF7] py-20 flex flex-col items-center">
      
      <h1 className="text-6xl text-white font-black mb-20">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 px-10">
      {Products.map((product) => (
        <Cards
        key={product.id}
        title={product.title}
        price={product.price}
        image={product.image}
        buttonColor={product.buttonColor}
        borderColor={product.borderColor}
        />
      ))}
      </div>
    </div>
  )
}

export default App