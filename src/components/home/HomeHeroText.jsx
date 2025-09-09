import React from 'react'
import Video from './Video'

function HomeHeroText() {
    return (
        <div className='font-[font1] lg:mt-0 mt-73.5 pt-5 text-center'>
            <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]'>
                L'étincelle
            </div>
            <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[11vw]'>
                qui
                <div className='rounded-full overflow-hidden lg:h-[7vw] h-[8vw] lg:w-[16vw] w-[20vw] lg:-mt-3 mt-0'>
                    <Video />
                </div>
                génère
            </div>
            <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]'>
                la créativité
            </div>
        </div>
    )
}

export default HomeHeroText
