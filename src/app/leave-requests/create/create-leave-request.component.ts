import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
//import {Router} from '@angular/router';
import { LeaveRequestServiceProxy } from '@shared/service-proxies/service-proxies';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-create-leave-request',
  templateUrl: './create-leave-request.component.html',
  standalone: false
})
export class CreateLeaveRequestComponent implements OnInit {

  leaveForm!: FormGroup;

  constructor(
     private fb: FormBuilder,
     private router: Router,
     private _leaveService: LeaveRequestServiceProxy,
     private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.leaveForm = this.fb.group({
      employeeName: ['', Validators.required],
      leaveType: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['']
    });

  }

 save(): void {

  if (this.leaveForm.invalid) {
    return;
  }

  this._leaveService.create(this.leaveForm.value)
    .subscribe(() => {

      this.router.navigateByUrl('/app/home', { skipLocationChange: true })
        .then(() => {
          this.router.navigate(['/app/leave-requests']);
        });

    });

}
}