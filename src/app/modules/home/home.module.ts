import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoreModule } from 'src/app/core/core.module';

import { HomeRoutingModule } from './home-routing.module';
import { WelcomComponent } from './pages/welcom/welcom.component';
import { AboutComponent } from './pages/about/about.component';
import { GaleryComponent } from './pages/galery/galery.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ServiceComponent } from './pages/service/service.component';
import { ContactComponent } from './pages/contact/contact.component';
import { SliderAreaComponent } from './components/welcom/slider-area/slider-area.component';
import { SliderItemComponent } from './components/welcom/slider-item/slider-item.component';
import { PresentationComponent } from './components/welcom/presentation/presentation.component';
import { BannerAreaComponent } from './components/welcom/banner-area/banner-area.component';
import { ProductItemComponent } from './components/shared/product-item/product-item.component';
import { CategoryComponent } from './components/welcom/category/category.component';
import { PreferedSectionComponent } from './components/welcom/prefered-section/prefered-section.component';
import { StrengthComponent } from './components/welcom/strength/strength.component';
import { ModalComponent } from './components/shared/modal/modal.component';
import { DescriptionComponent } from './components/about/description/description.component';
import { OfferDayComponent } from './components/about/offer-day/offer-day.component';
import { CaracteristicComponent } from './components/about/caracteristic/caracteristic.component';
import { QuestionsComponent } from './components/about/questions/questions.component';
import { WhyUsComponent } from './components/about/why-us/why-us.component';
import { VideoAreaComponent } from './components/about/video-area/video-area.component';
import { ProgressBarComponent } from './components/about/progress-bar/progress-bar.component';
import { CounterUpAreaComponent } from './components/about/counter-up-area/counter-up-area.component';
import { TestimonialComponent } from './components/about/testimonial/testimonial.component';
import { FAQAreaComponent } from './components/about/faq-area/faq-area.component';
import { BlogComponent } from './components/about/blog/blog.component';
import { ShopOptionsComponent } from './components/shop/shop-options/shop-options.component';
import { TabContentComponent } from './components/shop/tab-content/tab-content.component';
import { PaginationComponent } from './components/shop/pagination/pagination.component';
import { MenuComponent } from './components/shop/menu/menu.component';
import { PriceFilterComponent } from './components/shop/price-filter/price-filter.component';
import { TopRatedComponent } from './components/shop/top-rated/top-rated.component';
import { SearchComponent } from './components/shop/search/search.component';
import { TagCloudComponent } from './components/shop/tag-cloud/tag-cloud.component';

@NgModule({
  declarations: [
    WelcomComponent,
    AboutComponent,
    GaleryComponent,
    ShopComponent,
    ServiceComponent,
    ContactComponent,
    SliderAreaComponent,
    SliderItemComponent,
    PresentationComponent,
    BannerAreaComponent,
    ProductItemComponent,
    CategoryComponent,
    PreferedSectionComponent,
    StrengthComponent,
    ModalComponent,
    DescriptionComponent,
    OfferDayComponent,
    CaracteristicComponent,
    QuestionsComponent,
    WhyUsComponent,
    VideoAreaComponent,
    ProgressBarComponent,
    CounterUpAreaComponent,
    TestimonialComponent,
    FAQAreaComponent,
    BlogComponent,
    ShopOptionsComponent,
    TabContentComponent,
    PaginationComponent,
    MenuComponent,
    PriceFilterComponent,
    TopRatedComponent,
    SearchComponent,
    TagCloudComponent,
  ],
  imports: [CommonModule, HomeRoutingModule, CoreModule],
})
export class HomeModule {}
