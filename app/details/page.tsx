import { DetailsHero } from '@/components/details/detailsHero'
import { DetailsMain } from '@/components/details/detailsMain'


const detailsPage = () => {
  return (
    <div className='border border-red-800'>
      <DetailsHero/>
      <DetailsMain/>
    </div>
  )
}

export default detailsPage