import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Articulo } from 'src/app/interfaces/articulo';
import { GlobalService } from '../global.service';
import { LoginService } from '../login.service';
import { ToolsService } from '../tools.service';

@Injectable({
    providedIn: 'root',
})
export class ProductoService {
    public listaPrecioCliente: string = '';
    public eventSeleccionArticulo = new BehaviorSubject<boolean>(false);

    public arrayProductos: Articulo[] = []

    private ruta = this.toolsService.obtenerUrl('urlApi') + '/productos/app/v1';
    private rutaCambiarImagen = 'https://erp-solutionsperu.com/formato_impresion/cambiarImagen/';
    // private rutaCambiarImagen = 'http://localhost:5000/formato_impresion/cambiarImagen/';

    private customHeaders = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
        }),
    };

    public subject = new Subject<any>();

    constructor(
        private http: HttpClient,
        private loginService: LoginService,
        private toolsService: ToolsService,
        private globalService: GlobalService
    ) { }

    listaArticulosDetalle(limite: number, inicio: number, punto_venta: string, texto: string, filtro: string, tipoListaPrecios: string ): Observable<Articulo[]> {
        let tipo: string;
        let codLista: string;

        tipo = '12'

        switch (this.loginService.codigo_empresa) {
            case "0000000033":
                /* Configuración para Lubricantes*/
                if (tipoListaPrecios == "lista_precios_provincia") {
                    codLista = "rango"
                } else {
                    if (tipoListaPrecios == "lista_precios_lima") {
                        codLista = "04"
                    } else {
                        codLista = tipoListaPrecios;
                    }
                }
                break;
            default:
                /* Configuración para ERP*/
                if (tipoListaPrecios == "lista_precios_provincia") {
                    codLista = "02"
                } else {
                    if (tipoListaPrecios == "lista_precios_lima") {
                        codLista = "01"
                    } else {
                        codLista = tipoListaPrecios;
                    }
                }
                break;
        }
        console.log('codigo_empresa: '+ this.loginService.codigo_empresa, limite, inicio, punto_venta, texto, filtro, tipo, 'Lista Precio: '+ codLista,' codigo_usuario: '+ this.loginService.codigo_usuario)
        return this.http.post<Articulo[]>(this.ruta + '/lista_articulo_detalle_v3',{ codigo_empresa: this.loginService.codigo_empresa, limite, inicio, punto_venta, texto, filtro, tipo, codLista, codigo_usuario: this.loginService.codigo_usuario }, this.customHeaders);
    }

    listaBonificaciones(articulo: any, fecha: string){
        return this.http.post<any[]>(this.ruta + '/lista_bonificaciones/' + this.globalService.calcularNumeroRandomUrl(), { codigo_empresa: this.loginService.codigo_empresa, codigo_articulo: articulo.codigo, fecha}, this.customHeaders).toPromise();
    }

    listaDatosTecnicos(articulo: any){
        return this.http.post<any[]>(this.ruta + '/lista_datos_tecnicos/' + this.globalService.calcularNumeroRandomUrl(), { codigo_empresa: this.loginService.codigo_empresa, codigo_articulo: articulo.codigo}, this.customHeaders).toPromise();
    }

    listaNombresPresentaciones(articulo: any){
        return this.http.post<any[]>(this.ruta + '/nombre_presentacion/' + this.globalService.calcularNumeroRandomUrl(), { codigo_empresa: this.loginService.codigo_empresa, codigo_articulo: articulo.codigo}, this.customHeaders).toPromise();
    }


    cambiarImagen(arrayBody: any, fecha: string) {
        arrayBody = Object.assign({}, arrayBody, { codigoEmpresa: this.loginService.codigo_empresa, usuario: this.loginService.codigo_usuario })
        return this.http.post<any>(this.rutaCambiarImagen + this.globalService.calcularNumeroRandomUrl(), arrayBody).toPromise();
    }

    actualizarImagen(arrayBody: any) {
        arrayBody = Object.assign({}, arrayBody, { codigoEmpresa: this.loginService.codigo_empresa })
        return this.http.post<any>(this.ruta + '/actualizarImagen_v1/' + this.globalService.calcularNumeroRandomUrl(), arrayBody).toPromise();
    }

    setListaPrecioCliente(listaPrecioCliente) {
        this.listaPrecioCliente = listaPrecioCliente;
    }
    
    getListaPrecioCliente() {
        return this.listaPrecioCliente;
      }

    refrescar() {
        this.subject.next(true);;
    }
}