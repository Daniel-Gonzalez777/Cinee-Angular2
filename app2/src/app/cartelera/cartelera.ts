import { Component } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { Peliculacard } from '../components/peliculacard/peliculacard';
import { Searchbar } from '../shared/components/searchbar/searchbar';

@Component({
  selector: 'app-cartelera',
  imports: [Nav,Footer,Searchbar,Peliculacard],  
  templateUrl: './cartelera.html',
  styleUrl: './cartelera.css'
})
export class Cartelera {
searchText: string = '';

  onBuscar(texto: string) {
    this.searchText = texto;
  }
}
