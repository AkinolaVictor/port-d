import { useEffect, useRef } from "react"
import { menuToggle } from "../utils/main_functions"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { findScrollingElement } from "z-flux-utils"
// import React from 'react'

gsap.registerPlugin(ScrollTrigger)
interface Props {}

function Home(props: Props) {
    const {} = props
    const homeCon = useRef<any>(null)
    const circleCon = useRef<any>(null)
    const circle = useRef<any>(null)
    function genPos({x, y}:any){
        function recurGen(min:any, max:any){
            const gen = Math.floor(Math.random()*(max-min + 1)) + min
            return gen
        }
        const yBound = recurGen(y[1], y[2])*4
        const xBound = recurGen(x[1], x[2])*4
        return {
            [y[0]]: yBound,
            [x[0]]: xBound
        }
    }

    function genSquare(a:any, b:any){
        function recurGen(min:any, max:any){
            const gen = Math.floor(Math.random()*(max-min + 1)) + min
            return gen
        }
        const bound = recurGen(a, b) * 4
        return {
            width: bound,
            height: bound,
        }
    }

    const otherBalls = [
        [
            {
                position: ` bg-yellow-500s`,
                style: {
                    ...genPos({x: ["left", 5, 15], y: ["top", 5, 15]}),
                    ...genSquare(30, 45),
                }
            },
            {
                position: ` bg-yellow-500s`,
                style: {
                    ...genPos({x: ["left", 20, 35], y: ["bottom", 5, 15]}),
                    ...genSquare(20, 40),
                }
            }
        ],

        [
            {
                position: `w-22 h-22`,
                style: {
                    ...genPos({x: ["left", 45, 60], y: ["top", 28, 40]}),
                    ...genSquare(15, 30),
                    background: "blusswe"
                }
            },
            {
                position: `w-22 h-22`,
                style: {
                    ...genPos({x: ["left", 75, 90], y: ["top", 30, 50]}),
                    ...genSquare(15, 30),
                }
            },
            {
                position: `w-22 h-22`,
                style: {
                    ...genPos({x: ["left", 70, 95], y: ["bottom", 15, 30]}),
                    ...genSquare(40, 50),
                }
            }
        ],

        [
            {
                position: `top-10 right-10 w-30 h-30`,
                style: {}
            },
            {
                position: `bottom-10 right-10 w-30 h-30`,
                style: {}
            }
        ]
    ]

    function calcHeight(){
        const tl1 = innerHeight - 300,
        tl2 = 20,
        tl3 = 10

        return tl1+tl2+tl3+tl1-100
    }
    
    function init_anim(){
        const tl = gsap.timeline({delay: 0, paused: false})
        const el = circle.current
        if(
            !circle.current && 
            circleCon.current
        ) return

        if(!el) return

        const ctx = gsap.context(()=>{
            tl.to(circleCon.current, {
                width: "100%",
                height: "100vh",
                borderRadius: 0,
                margin: 0,
                padding: 0,
                ease: "none",
                // background: "rgba(0,0,0,0.6)"
                // duration: 2
            })
            tl.to(circle.current, {
                width: 900,
                height: 500,
                borderRadius: 20,
                ease: "none"
                // duration: 2
            })
            tl.to(".homeContentCon", {
                margin: 0,
                clipPath: "inset(0% 0% 0% 0%)"
                // duration: 2
            })




            const scroller = findScrollingElement(circleCon.current, true)
            ScrollTrigger.create({
                trigger: homeCon.current,
                scroller,
                start: "top top",
                end: `+=${calcHeight()}px`,
                scrub: 3,
                pin: true,
                pinSpacing: true,
                animation: tl,
                invalidateOnRefresh: true,
                onUpdate: ()=>{
                    // ScrollTrigger.refresh()
                },
                onEnter: () => tl.restart(),
                onLeaveBack: () => tl.pause(),
            })
        })

        return ()=>{
            ctx.revert()
        }
    }

    useEffect(()=>{
        const anim = init_anim()
        return anim
    }, [])

    return (
        <div 
            ref={homeCon}
            className='w-full min-h-full h-auto  relative center flex-col mt-10'
        >
            <div ref={circleCon} className="w-[98%] h-[calc(100vh-20px)] mt-2.5 p-5 rounded-[25px] bg-green-500 center">
                <div ref={circle} className="bg-white w-75 h-75 rounded-[150px] center">
                    <div 
                        style={{clipPath: "inset(0% 0% 100% 0%)"}}
                        className="homeContentCon w-full h-full flex justify-center items-center"
                    >
                        <div className="h-full w-full bg-gray-400 rounded-tl-[20px] rounded-bl-[20px]">
                            <img src="/pastorAdeboye.jpg" className="w-full h-full object-cover rounded-tl-[20px] rounded-bl-[20px]"/>
                        </div>
                        <div className="h-full w-full bg-amber-300 rounded-tr-[20px] rounded-br-[20px]">

                        </div>
                    </div>
                </div>

                {/* other balls */}
                <div className={`w-full h-full absolute ${false?"flex":"hidden"} justify-center items-center`}>
                    {
                        otherBalls.map((item, index)=>{
                            return (
                                <div key={index} className={`w-full h-full relatives`}>
                                    {
                                        item.map((item2, index2)=>{
                                            const {position, style} = item2
                                            return (
                                                <div 
                                                    key={index2}
                                                    style={{...style}}
                                                    className={`absolutes bg-white center rounded-full ${position}`}
                                                >
                                                    
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            )
                        })
                    }
                </div>

            </div>
            <div className="h-screen w-full">

            </div>

            <div 
                onClick={menuToggle}
                className="w-15 h-15 neu center cursor-pointer absolute top-20 left-20"
            >
                <p>Menu</p>
            </div>
        </div>
    )
}

export default Home
