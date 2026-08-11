import { Outlet } from "react-router";
import Nav from "../components/Nav";
import { useRef } from "react";
import { useLenisScroll } from "../utils/useLenisScroll";

function RootLayout() {
    const container = useRef<any>(null)
    const content = useRef<any>(null)

    useLenisScroll({
        wrapperRef: container, 
        contentRef: content
    })

    return (
        <div className='neubg w-full h-full flex gap-3s justify-between items-center'>
            {/* content */}
            <div ref={container} className="w-full h-full bg-amber-950s overflow-auto relative flex justify-center items-center">
                <div ref={content} className="w-full flex justify-center items-start h-full ">
                    <Outlet />
                </div>
            </div>

            {/* nav */}
            <div className="navContainer h-full flex justify-center items-center hideMenuStyle">
                <Nav />
            </div>
        </div>
    )
}

export default RootLayout
