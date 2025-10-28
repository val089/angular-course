import { Component } from '@angular/core';

// standalone components - nie trzeba ich deklarowac w module
@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {}
