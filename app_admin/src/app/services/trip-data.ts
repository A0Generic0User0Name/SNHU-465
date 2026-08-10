import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  constructor(private http: HttpClient) {}

  addTrip(trip: Trip): Observable<Trip> {
  return this.http.post<Trip>('http://localhost:3000/api/trips', trip);
}

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>('http://localhost:3000/api/trips');
  }

  getTrip(tripCode: string): Observable<Trip[]> {
  return this.http.get<Trip[]>(
    'http://localhost:3000/api/trips/' + tripCode
  );
}

updateTrip(trip: Trip): Observable<Trip> {
  return this.http.put<Trip>(
    'http://localhost:3000/api/trips/' + trip.code,
    trip
  );
}
}