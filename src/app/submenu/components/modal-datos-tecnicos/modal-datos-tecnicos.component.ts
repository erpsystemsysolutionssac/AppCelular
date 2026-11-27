import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalService } from 'src/app/service/global.service';
import { ProductoService } from 'src/app/service/mantenimiento/producto.service';
import { ToolsService } from 'src/app/service/tools.service';

@Component({
  selector: 'app-modal-datos-tecnicos',
  templateUrl: './modal-datos-tecnicos.component.html',
  styleUrls: ['./modal-datos-tecnicos.component.scss'],
})
export class ModalDatosTecnicosComponent implements OnInit {

  public arrayDatosTecnicos: any;

  @Input() documento: any;

  constructor(
    private modalCtrl: ModalController,
    private productoService: ProductoService,
    private toolsService: ToolsService,
    private globalService: GlobalService
  ) { }

  ngOnInit() { 
    this.listaDatosTecnicos(this.documento);
  }

  async listaDatosTecnicos(articulo: any) {
    let idLoading = await this.toolsService.mostrarCargando('Cargando Datos Tecnicos')
    await this.productoService.listaDatosTecnicos(articulo).then((resp: any) => {
      console.log(resp)
      this.arrayDatosTecnicos = resp;
      this.toolsService.ocultarCargando(idLoading)
    }).catch((err) => {
      console.log(err)
    })
  }

  close() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

}
