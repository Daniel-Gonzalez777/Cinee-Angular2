import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css'
})
export class Searchbar {
  searchQuery: string = '';

  @Output() buscar = new EventEmitter<string>();

  actualizarBusqueda(event: any) {
    this.searchQuery = event.target.value;
    this.buscar.emit(this.searchQuery);
  }
}