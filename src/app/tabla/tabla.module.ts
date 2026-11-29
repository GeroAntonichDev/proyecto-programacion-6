import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { TablaPageRoutingModule } from './tabla-routing.module';
import { TablaPage } from './tabla.page';

@NgModule({
  imports: [IonicModule, CommonModule, FormsModule, TablaPageRoutingModule],
  declarations: [TablaPage]
})
export class TablaPageModule {}
