<template>
  <div>
    <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
      <ol class="carousel-indicators">
        <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active"></li>
        <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></li>
        <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></li>
        <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"></li>
        <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4"></li>
      </ol>
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img class="d-block w-100" src="@/assets/home/slide01.jpg" alt="First slide">
        </div>
        <div class="carousel-item">
          <img class="d-block w-100" src="@/assets/home/slide02.jpg" alt="Second slide">
        </div>
        <div class="carousel-item">
          <img class="d-block w-100" src="@/assets/home/slide03.jpg" alt="Third slide">
        </div>
        <div class="carousel-item">
          <img class="d-block w-100" src="@/assets/home/slide04.jpg" alt="Third slide">
        </div>
        <div class="carousel-item">
          <img class="d-block w-100" src="@/assets/home/slide05.jpg" alt="Third slide">
        </div>
      </div>
      <a class="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-bs-slide="prev">
        <i class="fas fa-chevron-circle-left fa-3x"></i>
        <span class="visually-hidden">Previous</span>
      </a>
      <a class="carousel-control-next" href="#carouselExampleIndicators" role="button" data-bs-slide="next">
        <i class="fas fa-chevron-circle-right fa-3x"></i>
        <span class="visually-hidden">Next</span>
      </a>
    </div>
    <div class="row mt-4">
      <div class="card-columns">
        <div class="col indexCard" v-for="(item, i) in indexPromoImg" :key="`${item.value}${i}`">
          <div class="card my-3 mousePointer" @click="goToSearch(item)">
            <img :src="item.imgUrl" class="card-img-top" alt="...">
          </div>
        </div>
      </div>
    </div>
    <div class="modal fade" id="promoModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <CouponModal></CouponModal>
    </div>
  </div>
</template>
<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CouponModal from '../../components/CouponModal.vue'
import { showModal } from '../../utils/modal'
import promoImg1 from '../../assets/home/43536_560_191004_TW01.jpg'
import promoImg2 from '../../assets/home/43353_560_191015_TW2_chin.jpg'
import promoImg3 from '../../assets/home/FS680_560_191004_TW_1.jpg'
import promoImg4 from '../../assets/home/43455_560_191003_TW03.jpg'
import promoImg5 from '../../assets/home/43377_560_190814_TW_0_chin.jpg'
import promoImg6 from '../../assets/home/43514_560_191019_TW_chin.jpg'
import promoImg7 from '../../assets/home/43640_560_191004_TW2.jpg'
import promoImg8 from '../../assets/home/43492_560_191018_TW_chin.jpg'
import promoImg9 from '../../assets/home/NEWS_560_191003_TW.jpg'

const router = useRouter()

const indexPromoImg = [
  { imgUrl: promoImg1, searchValue: 'men' },
  { imgUrl: promoImg2, searchValue: '運動外套' },
  { imgUrl: promoImg3, searchValue: 'package' },
  { imgUrl: promoImg4, searchValue: 'women' },
  { imgUrl: promoImg5, searchValue: '純棉條紋' },
  { imgUrl: promoImg6, searchValue: 'baby' },
  { imgUrl: promoImg7, searchValue: 'women' },
  { imgUrl: promoImg8, searchValue: 'kids' },
  { imgUrl: promoImg9, searchValue: 'package' }
]

function goToSearch (item) {
  console.log('item', item.searchValue)
  if ('women,men,kids,baby,sports'.indexOf(item.searchValue) !== -1) {
    console.log('item-same', item.searchValue)
    router.push(`/category/${item.searchValue}`)
  } else if (item.searchValue === 'package') {
    router.push(`/page/package`)
  } else {
    router.push(`/search/${item.searchValue}`)
  }
}

onMounted(() => {
  showModal('promoModal')
})
</script>
