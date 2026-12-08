import { DetailsHero } from '@/components/details/detailsHero'
import { DetailsMain } from '@/components/details/detailsMain'
import { ArrowLeft } from 'lucide-react'


const detailsPage = () => {
  return (
    <div className=''>
      <DetailsHero/>
      <DetailsMain/>
    </div>
  )
}

export default detailsPage