import { Component, Input } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SendEmailService } from 'src/app/services/send-email.service';
@Component({
  selector: 'app-service-side-bar',
  templateUrl: './service-side-bar.component.html',
  styleUrls: ['./service-side-bar.component.css'],
})
export class ServiceSideBarComponent {
  @Input('id') id: string | undefined;
  @Input('banner') banner: string | undefined;

  constructor(
    private formBuilder: FormBuilder,
    private sendEmailService: SendEmailService
  ) {}

  subscribeForm!: FormGroup;

  ngOnInit(): void {
    this.subscribeForm = this.formBuilder.group({
      email: new FormControl('', [Validators.email]),
    });
  }

  onSubmit(e: Event) {
    this.sendEmailService.sendEmail(e, this.subscribeForm);
  }
}
