import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LeaveRequestComponent } from './leave-request.component';
import { CreateLeaveRequestComponent } from './create/create-leave-request.component';
import { EditLeaveRequestComponent } from './edit/edit-leave-request.component';
import { UpdateStatusComponent } from './status/update-status.component';
//import { statusLeaveRequestComponent} from './status/update-status.component';

const routes: Routes = [
  {
    path: '',
    component: LeaveRequestComponent
  },
  {
    path: 'create',
    component: CreateLeaveRequestComponent
  },
  {
    path: 'edit/:id',
    component: EditLeaveRequestComponent
  },
  {
  path: 'status/:id',
  component: UpdateStatusComponent
}
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LeaveRequestRoutingModule {}