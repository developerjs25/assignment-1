import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper} from 'swiper/react';


const Swiperslider = ({ modules, children, slidesPerView,pagination}:any) => {
  return (
    <Swiper
      modules={modules}
      slidesPerView={slidesPerView}
      pagination={pagination}
      className="mySwiper h-128"
    >
      {children}
    </Swiper>
  )
}

export default Swiperslider;