import gsap from "gsap"
import { Flip } from "gsap/Flip"

gsap.registerPlugin(Flip)


 export function menuToggle(){
    const navCon = document.querySelector(".navContainer")

    let state = Flip.getState(".navContainer")

    const navclasses = navCon?.classList
    if(navclasses?.contains("hideMenuStyle")) {
        navCon?.classList.remove("hideMenuStyle")
        navCon?.classList?.add("showMenuStyle")
    } else {
        navCon?.classList?.remove("showMenuStyle")
        navCon?.classList?.add("hideMenuStyle")
    }


    Flip.from(state, {
        duration: 1.4,
        ease: "power1.out"
    })
}