import React from 'react';
import Container from '@/app/components/common/container';
import Flex from '@/app/components/common/flex';
import { CiClock2 } from 'react-icons/ci';
import { IoCallOutline } from 'react-icons/io5';
import Bar from '@/app/components/common/bar';
import { Select } from '@headlessui/react';

const Top = () => {
  return (
    <>
      <div className="bg-[#FEBC1F] py-2">
        <Container>
          <Flex className="flex-wrap justify-between items-center">
            {/* Left Section: Timing and Contact */}
            <Flex className="items-center w-full sm:w-auto mb-2 sm:mb-0 sm:flex-row xs:flex-col">
              <Flex className="items-center xs:items-start">
                <CiClock2 size={20} />
                <p className="text-sm pl-2">
                  Mon - Fri: <b>9:00am - 9:00pm</b>
                </p>
              </Flex>
              <Bar className="hidden sm:block border-l h-5 mx-3" />
              <Flex className="items-center xs:items-start sm:pt-0 xs:pt-2">
                <IoCallOutline size={20} />
                <p className="text-sm pl-2">
                  Call us: <b>+1-202-555-0168</b>
                </p>
              </Flex>
            </Flex>

            {/* Right Section: Language and Currency */}
            <Flex className="items-center w-full sm:w-auto justify-between">
              <div className="text-sm">
                Language:{' '}
                <b>
                  <Select
                    className="bg-transparent focus:outline-none"
                    name="language"
                    aria-label="Select Language"
                  >
                    <option value="english">English</option>
                    <option value="arabic">Arabic</option>
                  </Select>
                </b>
              </div>
              <div className="text-sm pl-5">
                Currency:{' '}
                <b>
                  <Select
                    className="bg-transparent focus:outline-none"
                    name="currency"
                    aria-label="Select Currency"
                  >
                    <option value="usd">USD</option>
                    <option value="euro">EURO</option>
                    <option value="aed">AED</option>
                  </Select>
                </b>
              </div>
            </Flex>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Top;
