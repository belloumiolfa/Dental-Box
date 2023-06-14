import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';

import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { environment } from '../../../../../../../environment';
import { SendEmailService } from 'src/app/services/send-email.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css'],
})
export class ContactFormComponent {
  contactForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private sendEmailService: SendEmailService
  ) {}

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.email]),
      subject: new FormControl('', [Validators.required]),
      phone: new FormControl('', [Validators.minLength(8)]),
      message: new FormControl('', [Validators.minLength(6)]),
      agree: new FormControl('', [Validators.required]),
    });
  }

  onSubmit(e: Event) {
    this.sendEmailService.sendEmail(e, this.contactForm);
  }
}
