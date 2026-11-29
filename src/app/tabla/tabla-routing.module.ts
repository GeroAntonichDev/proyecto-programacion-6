import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TablaPage } from './tabla.page';

const routes: Routes = [
  {
    path: '',
    component: TablaPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TablaPageRoutingModule {}
