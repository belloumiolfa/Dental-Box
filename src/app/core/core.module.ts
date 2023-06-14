//import modules
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

//import components
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderTopAreaComponent } from './components/header/header-top-area/header-top-area.component';
import { HeaderMiddleAreaComponent } from './components/header/header-middle-area/header-middle-area.component';
import { HeaderMenuComponent } from './components/header/header-menu/header-menu.component';
import { MobileMenuComponent } from './components/header/mobile-menu/mobile-menu.component';
import { SpinnerComponent } from './components/header/spinner/spinner.component';
import { BrandAreaComponent } from './components/footer/brand-area/brand-area.component';
import { CallToActionComponent } from './components/footer/call-to-action/call-to-action.component';
import { FooterAreaComponent } from './components/footer/footer-area/footer-area.component';
import { CopyrightAreaComponent } from './components/footer/copyright-area/copyright-area.component';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    HeaderTopAreaComponent,
    HeaderMiddleAreaComponent,
    HeaderMenuComponent,
    MobileMenuComponent,
    SpinnerComponent,
    BrandAreaComponent,
    CallToActionComponent,
    FooterAreaComponent,
    CopyrightAreaComponent,
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, BrowserModule],
  exports: [HeaderComponent, FooterComponent],
})
export class CoreModule {}
