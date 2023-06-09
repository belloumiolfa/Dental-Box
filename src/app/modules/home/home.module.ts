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
  ],
  imports: [CommonModule, HomeRoutingModule, CoreModule],
})
export class HomeModule {}
