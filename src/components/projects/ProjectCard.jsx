import React from 'react'

function ProjectCard(props) {
    return (
        <>
            <div className='lg:w-1/2 group h-full transition-all relative rounded-none hover:rounded-[50px] overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 h-full w-full bg-black/10'>
                    <h2 className='uppercase text-6xl font-[font1] text-white border-2 pt-2 px-4 rounded-full'>Vior le projet</h2>
                </div>
            </div>
            <div className='lg:w-1/2 group h-full transition-all relative rounded-none hover:rounded-[50px] overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 h-full w-full bg-black/10'>
                    <h2 className='uppercase text-6xl font-[font1] text-white border-2 pt-2 px-4 rounded-full'>Vior le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard
