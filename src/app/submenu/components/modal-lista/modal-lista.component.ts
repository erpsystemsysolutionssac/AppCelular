import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-lista',
  templateUrl: './modal-lista.component.html',
  styleUrls: ['./modal-lista.component.scss'],
})
export class ModalListaComponent implements OnInit {

  @Input() titulo: string = 'Seleccionar';
  @Input() lista: any[] = [];

  @Input() campoCodigo: string = 'codigo';
  @Input() campoNombre: string = 'nombre';

  @Input() valorSeleccionado: any = null;


  elementos = [
    {
      codigo: '001',
      nombre: 'Apple',
      descripcion: 'Fruta fresca y crujiente',
      imagen: 'assets/frutas/apple.png'
    },
    {
      codigo: '002',
      nombre: 'Apricot',
      descripcion: 'Dulce y nutritivo',
      imagen: 'assets/frutas/apricot.png'
    },
    {
      codigo: '003',
      nombre: 'Banana',
      descripcion: 'Energética y natural',
      imagen: 'assets/frutas/banana.png'
    }
  ];

  elementosFiltrados = [...this.elementos];

  elementoSeleccionado: any = null;

  textoBusqueda = '';

  constructor(
    private modalController: ModalController
  ) { }

  ngOnInit() {
    this.elementos = [...this.lista];

    this.elementos.forEach((e: any) => {
      e.descripcion = e.direccion
    })
    this.elementosFiltrados = [...this.elementos];

    if (this.valorSeleccionado) {
      this.elementoSeleccionado = this.elementos.find(
        (elemento: any) =>
          elemento[this.campoCodigo] === this.valorSeleccionado
      ) || null;
    }
  }

  seleccionar(elemento: any) {
    this.elementoSeleccionado = elemento;
  }

  filtrarElementos() {

    const texto = this.textoBusqueda
      .toLowerCase()
      .trim();

    if (!texto) {
      this.elementosFiltrados = [...this.elementos];
      return;
    }

    this.elementosFiltrados = this.elementos.filter(elemento =>
      elemento.nombre.toLowerCase().includes(texto) ||
      elemento.codigo.toLowerCase().includes(texto) ||
      elemento.descripcion?.toLowerCase().includes(texto)
    );
  }

  limpiarBusqueda() {
    this.textoBusqueda = '';

    this.elementosFiltrados = [...this.elementos];
  }

  cancelar() {
    this.modalController.dismiss();
  }

  confirmar() {

    if (!this.elementoSeleccionado) {
      return;
    }

    this.modalController.dismiss(
      this.elementoSeleccionado,
      'confirmar'
    );
    // devolver elemento seleccionado
  }

}
