// import React from 'react'

interface Props {}

function NotFound(props: Props) {
    const {} = props

    return (
        <div className='w-full h-full flex flex-col gap-5 justify-center items-center'>
            <p className="text-[20px] font-bold">Oops!!!</p>
            <p className="text-[20px] font-bold">Sorry, page does not exist</p>
        </div>
    )
}

export default NotFound
