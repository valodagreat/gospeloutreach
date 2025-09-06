import React from 'react';
import Mail from "../../assets/Mail.svg";
// import Twitter from "../../assets/Twitter.svg";
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
    const navTabs = ["Premier League", "Championship ", "League One", "European Matches", "Friendlies"]
  return (
    <div className='bg-[#EAECED] p-5 md:p-10 md:min-h-[40vh]' >
        <div className='flex md:flex-row flex-col md:justify-between md:items-start' >
            <div>
                {/* <Image priority width={300} height={108} className='w-[300px] h-[108px] md:block hidden' src={FooterLogo} alt="Comapny logo" />
                <Image priority width={150} height={54} className='w-[150px] h-[54px] block md:hidden' src={MobileFooterLogo} alt="Comapny logo" /> */}

            </div>
            <div className='flex md:flex-row flex-col pt-6 md:pt-0' >
                <div className='flex' >
                    {/* <div>
                        <h1 className='font-semibold text-[#000A0F] text-[16px] leading-[24px] pb-1' >Leagues</h1>
                        {navTabs?.map((nav, index)=> <Link key={index} href={`/league/${nav}`} ><p className='text-[#4E575C] py-1 text-[16px] leading-[24px]' >{nav}</p></Link>)}
                    </div> */}
                    <div className='md:pl-12' >
                        <h1 className='font-semibold text-[#000A0F] text-[1rem] md:leading-[24px] pb-1' >Terms</h1>
                        <p className='text-[#4E575C] py-1 text-[1rem] md:leading-[24px]' >Privacy Policy</p>
                        <p className='text-[#4E575C] py-1 text-[1rem] md:leading-[24px]' >Terms of Use</p>
                    </div>
                </div>
                <div>
                    <div className='pt-6 md:pt-0 md:px-20' >
                        <h1 className='font-semibold text-[#000A0F] text-[1rem] md:leading-[24px] pb-1' >Contact Us</h1>
                        <a href='mailto:contact@gospeloutreach@gmail.com' ><p className='text-[#4E575C] py-1 text-[1rem] md:leading-[24px] flex items-center' ><Image priority width={24} height={24} src={Mail} alt="Mail us" className='h-[24px] w-[24px] md:mr-2' />contact@gospeloutreach@gmail.com</p></a>
                        {/* <p className='text-[#4E575C] py-1 text-[16px] leading-[24px] flex items-center' ><img src={Twitter} alt="Mail us" className='h-[24px] w-[24px] mr-2' />Follow us @footballpreviews</p> */}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer