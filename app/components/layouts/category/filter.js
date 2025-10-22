'use client'
import React, { useState } from 'react';
import PortionHead from '@/app/components/headers/portion-head'
import Flex from '@/app/components/common/flex'
import Button from '@/app/components/common/button'
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

const Filter = ({ tags=['chicken','best sellers','fruits'], onApplyFilter }) => {

    const [priceRange, setPriceRange] = useState([0, 500]); // Default price range
    const [selectedTags, setSelectedTags] = useState([]);
    
    const handleTagClick = (tag) => {
      if (selectedTags.includes(tag)) {
        setSelectedTags(selectedTags.filter((t) => t !== tag));
      } else {
        setSelectedTags([...selectedTags, tag]);
      }
    };
  
    const handleApplyFilter = () => {
    //   onApplyFilter({ priceRange, selectedTags });
    }

    const handleClearAll = () => {
        setPriceRange([1000, 5000]);
        setSelectedTags([]);
      };
  return (
   <>
   <div className='bg-white rounded-2xl pb-10'>
    <div className='text-center  rounded-tl-2xl rounded-tr-2xl bg-dark-green text-white py-4'>
    <PortionHead text="Product Filters"/>
    </div>
    {/* Slider build and range setup */}
    <div className='w-full px-4'>
    <PortionHead text="Price Range:" className='font-bold  py-5 underline underline-offset-[12px] decoration-[3px]'/>
    <Slider
          styles={{
            track: { backgroundColor:'#003725', height: 10 },
            rail: { backgroundColor:'#E9E9E9', height: 10 },
            handle: {
              borderColor: '#003725',
              height: 20,
              width: 20,
              backgroundColor: '#003725',
            }
          }}
            range
            min={0}
            max={10000}
            step={10}
            value={priceRange}
            onChange={setPriceRange}
          />
          <Flex className="gap-x-2 text-sm mt-2 text-dark-green font-medium">
          <span>Price: </span>
          <span>${priceRange[0]}</span>
          <span>-</span>
          <span>${priceRange[1]}</span>
          </Flex>
    </div>  
      {/* Product Tags */}
      <div className="px-4 my-4 pb-12">
      <PortionHead text="Product Tags:" className=" text-dark-green font-semibold underline underline-offset-[12px] decoration-[3px]"/>
        <div className="flex flex-wrap gap-2 pt-8">
          {tags.map((tag) => (
            <button
              key={tag} 
              onClick={() => handleTagClick(tag)}
              className={`px-3 py-1 border rounded-xl ${
                selectedTags.includes(tag) ? 'bg-dark-green text-white' : 'text-dark-green bg-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <Flex className='flex-col px-4 gap-y-2'>
      <Button  onClick={handleApplyFilter}
          className="px-4 py-2 bg-dark-green text-white rounded hover:bg-white hover:text-dark-green">
                Apply Filter
          </Button>
          <Button onClick={handleClearAll}
          className="px-4 py-2 text-dark-green bg-white hover:bg-dark-green hover:text-white rounded  ">
            Clear All
          </Button>
      </Flex>
    </div>
   
   </>
  )
}

export default Filter