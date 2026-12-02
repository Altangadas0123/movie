import { Footer } from "@/components/header-footer/footer"
import { Header } from "@/components/header-footer/header"
import { HeroSection } from "@/components/homePage/hero-section"
import { Movies } from "@/components/homePage/movies"


const homePage = () => {
  return (
    <div>
      <Header/>

      <div className='flex flex-col'>

        <HeroSection/>

        <Movies/>

      </div>

      <Footer/>
    </div>
  )
}

export default homePage