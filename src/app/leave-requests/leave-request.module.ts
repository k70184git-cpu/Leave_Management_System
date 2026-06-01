import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { LeaveRequestRoutingModule } from './leave-request-routing.module';

import { LeaveRequestComponent } from './leave-request.component';
import { CreateLeaveRequestComponent } from './create/create-leave-request.component';
import { EditLeaveRequestComponent } from './edit/edit-leave-request.component';
import { UpdateStatusComponent } from './status/update-status.component';

@NgModule({
  declarations: [
    LeaveRequestComponent,
    CreateLeaveRequestComponent,
    EditLeaveRequestComponent,
    UpdateStatusComponent
    
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LeaveRequestRoutingModule
  ]
})
export class LeaveRequestModule {}