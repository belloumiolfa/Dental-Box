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

@NgModule({
  declarations: [
    WelcomComponent,
    AboutComponent,
    GaleryComponent,
    ShopComponent,
    ServiceComponent,
    ContactComponent,
  ],
  imports: [CommonModule, HomeRoutingModule, CoreModule],
})
export class HomeModule {}
