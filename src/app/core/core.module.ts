import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderTopAreaComponent } from './components/header/header-top-area/header-top-area.component';
import { HeaderMiddleAreaComponent } from './components/header/header-middle-area/header-middle-area.component';
import { HeaderMenuComponent } from './components/header/header-menu/header-menu.component';
import { MobileMenuComponent } from './components/header/mobile-menu/mobile-menu.component';
import { SpinnerComponent } from './components/header/spinner/spinner.component';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    HeaderTopAreaComponent,
    HeaderMiddleAreaComponent,
    HeaderMenuComponent,
    MobileMenuComponent,
    SpinnerComponent,
  ],
  imports: [CommonModule],
  exports: [HeaderComponent, FooterComponent],
})
export class CoreModule {}
