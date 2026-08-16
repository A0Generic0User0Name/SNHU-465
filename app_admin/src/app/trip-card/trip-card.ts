import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})
export class TripCard implements OnInit {

  @Input() trip: any;

  constructor(
  private router: Router,
  private authenticationService: Authentication
) {}

public isLoggedIn(): boolean {
  return this.authenticationService.isLoggedIn();
}

  public editTrip(trip: Trip): void {
  localStorage.setItem('tripCode', trip.code);
  this.router.navigate(['edit-trip']);
}
  ngOnInit(): void {}
}