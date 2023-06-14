import { NgModule } from '@angular/core';
//import modules
import { RouterModule, Routes } from '@angular/router';

//import routes components
import { WelcomComponent } from './pages/welcom/welcom.component';
import { AboutComponent } from './pages/about/about.component';
import { GaleryComponent } from './pages/galery/galery.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ServiceComponent } from './pages/service/service.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ServiceDeatailsComponent } from './components/service/service-deatails/service-deatails.component';

const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  { path: 'accueil', component: WelcomComponent },
  { path: 'apropos', component: AboutComponent },
  { path: 'galerie', component: GaleryComponent },
  { path: 'produits', component: ShopComponent },
  { path: 'Biomateriaux', component: ShopComponent },
  { path: 'Instrument', component: ShopComponent },
  { path: 'kit', component: ShopComponent },
  { path: 'Equipement', component: ShopComponent },
  { path: 'Protection', component: ShopComponent },
  { path: 'Consommable', component: ShopComponent },
  { path: 'services', component: ServiceComponent },
  { path: 'services/vente-equipements', component: ServiceDeatailsComponent },
  { path: 'services/consception-guide', component: ServiceDeatailsComponent },
  { path: 'services/scan-numerique', component: ServiceDeatailsComponent },
  { path: 'contact', component: ContactComponent },

  { path: '**', pathMatch: 'full', redirectTo: 'accueil' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
