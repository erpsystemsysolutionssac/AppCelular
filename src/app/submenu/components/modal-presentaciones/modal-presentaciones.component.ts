import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalService } from 'src/app/service/global.service';
import { ProductoService } from 'src/app/service/mantenimiento/producto.service';
import { ToolsService } from 'src/app/service/tools.service';

@Component({
  selector: 'app-modal-presentaciones',
  templateUrl: './modal-presentaciones.component.html',
  styleUrls: ['./modal-presentaciones.component.scss'],
})
export class ModalPresentacionesComponent implements OnInit {

  public arrayNombresPresentaciones: any;

  @Input() documento: any;

  constructor(
    private modalCtrl: ModalController,
    private productoService: ProductoService,
    private toolsService: ToolsService,
    private globalService: GlobalService
  ) { }

  ngOnInit() { 
    this.listaNombresPresentaciones(this.documento);
  }

  async listaNombresPresentaciones(articulo: any) {
    let idLoading = await this.toolsService.mostrarCargando('Cargando Datos Tecnicos')
    await this.productoService.listaNombresPresentaciones(articulo).then((resp: any) => {
      console.log(resp)
      this.arrayNombresPresentaciones = resp;
      this.toolsService.ocultarCargando(idLoading)
    }).catch((err) => {
      console.log(err)
    })
  }

  close() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

}
