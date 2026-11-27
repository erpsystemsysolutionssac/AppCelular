(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_menu_facturacion_facturacion_module_ts"],{

/***/ 36516:
/*!****************************************************************!*\
  !*** ./src/app/menu/facturacion/facturacion-routing.module.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FacturacionRoutingModule: () => (/* binding */ FacturacionRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _facturacion_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./facturacion.component */ 10850);
/* harmony import */ var src_app_submenu_components_lista_articulos_lista_articulos_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/submenu/components/lista-articulos/lista-articulos.component */ 86063);
/* harmony import */ var src_app_submenu_mantenimientos_articulo_articulo_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/submenu/mantenimientos/articulo/articulo.component */ 25352);
/* harmony import */ var src_app_submenu_facturacion_promociones_promociones_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/submenu/facturacion/promociones/promociones.component */ 10416);
/* harmony import */ var src_app_submenu_components_lista_precios_lista_precios_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/submenu/components/lista-precios/lista-precios.component */ 47127);
/* harmony import */ var src_app_submenu_facturacion_lista_factura_lista_factura_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/submenu/facturacion/lista-factura/lista-factura.component */ 66552);
/* harmony import */ var src_app_submenu_facturacion_factura_factura_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/submenu/facturacion/factura/factura.component */ 84272);
/* harmony import */ var src_app_submenu_components_lista_clientes_lista_clientes_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/submenu/components/lista-clientes/lista-clientes.component */ 57343);
/* harmony import */ var src_app_submenu_mantenimientos_cliente_cliente_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/submenu/mantenimientos/cliente/cliente.component */ 63108);
/* harmony import */ var src_app_submenu_facturacion_carrito_v2_carrito_v2_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/submenu/facturacion/carrito-v2/carrito-v2.component */ 89208);
/* harmony import */ var src_app_submenu_mantenimientos_vendedor_vendedor_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/submenu/mantenimientos/vendedor/vendedor.component */ 13268);
/* harmony import */ var src_app_submenu_components_lista_agencias_transporte_lista_agencias_transporte_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/submenu/components/lista-agencias-transporte/lista-agencias-transporte.component */ 26719);
/* harmony import */ var src_app_submenu_mantenimientos_agencia_agencia_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/submenu/mantenimientos/agencia/agencia.component */ 7692);
/* harmony import */ var src_app_submenu_facturacion_ver_mas_ver_mas_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/submenu/facturacion/ver-mas/ver-mas.component */ 30368);

















const routes = [{
  path: '',
  component: _facturacion_component__WEBPACK_IMPORTED_MODULE_0__.FacturacionComponent,
  children: [{
    path: '',
    redirectTo: 'articulos',
    pathMatch: 'full'
  }, {
    path: 'articulos',
    component: src_app_submenu_components_lista_articulos_lista_articulos_component__WEBPACK_IMPORTED_MODULE_1__.ListaArticulosComponent
  }, {
    path: 'articulos/:cod',
    component: src_app_submenu_mantenimientos_articulo_articulo_component__WEBPACK_IMPORTED_MODULE_2__.ArticuloComponent
  }, {
    path: 'promociones',
    component: src_app_submenu_facturacion_promociones_promociones_component__WEBPACK_IMPORTED_MODULE_3__.PromocionesComponent
  }, {
    path: 'listaPrecios',
    component: src_app_submenu_components_lista_precios_lista_precios_component__WEBPACK_IMPORTED_MODULE_4__.ListaPreciosComponent
  }, {
    path: 'facturas',
    component: src_app_submenu_facturacion_lista_factura_lista_factura_component__WEBPACK_IMPORTED_MODULE_5__.ListaFacturaComponent
  }, {
    path: 'factura/:motivo/:numeroDocumento',
    component: src_app_submenu_facturacion_factura_factura_component__WEBPACK_IMPORTED_MODULE_6__.FacturaComponent
  }, {
    path: 'clientes',
    component: src_app_submenu_components_lista_clientes_lista_clientes_component__WEBPACK_IMPORTED_MODULE_7__.ListaClientesComponent
  }, {
    path: 'clientes/:ccod_cliente',
    component: src_app_submenu_mantenimientos_cliente_cliente_component__WEBPACK_IMPORTED_MODULE_8__.ClienteComponent
  }, {
    path: 'carrito',
    component: src_app_submenu_facturacion_carrito_v2_carrito_v2_component__WEBPACK_IMPORTED_MODULE_9__.CarritoV2Component
  }, {
    path: 'vendedor',
    component: src_app_submenu_mantenimientos_vendedor_vendedor_component__WEBPACK_IMPORTED_MODULE_10__.VendedorComponent
  }, {
    path: 'agenciasTransportes',
    component: src_app_submenu_components_lista_agencias_transporte_lista_agencias_transporte_component__WEBPACK_IMPORTED_MODULE_11__.ListaAgenciasTransporteComponent
  }, {
    path: 'agenciasTransportes/:evento/:ccod_agencia',
    component: src_app_submenu_mantenimientos_agencia_agencia_component__WEBPACK_IMPORTED_MODULE_12__.AgenciaComponent
  }, {
    path: 'verMas/:random',
    component: src_app_submenu_facturacion_ver_mas_ver_mas_component__WEBPACK_IMPORTED_MODULE_13__.VerMasComponent
  }, {
    path: '**',
    redirectTo: 'articulos'
  }]
}];
let FacturacionRoutingModule = class FacturacionRoutingModule {};
FacturacionRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_15__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_16__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_16__.RouterModule]
})], FacturacionRoutingModule);


/***/ }),

/***/ 10850:
/*!***********************************************************!*\
  !*** ./src/app/menu/facturacion/facturacion.component.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FacturacionComponent: () => (/* binding */ FacturacionComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _facturacion_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./facturacion.component.html?ngResource */ 96014);
/* harmony import */ var _facturacion_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./facturacion.component.scss?ngResource */ 58854);
/* harmony import */ var _facturacion_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_facturacion_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var src_app_service_mantenimiento_producto_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/mantenimiento/producto.service */ 38422);
/* harmony import */ var src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tomadorPedidos/carrito.service */ 27162);








let FacturacionComponent = class FacturacionComponent {
  constructor(router, loginService, carritoService, productoService) {
    this.router = router;
    this.loginService = loginService;
    this.carritoService = carritoService;
    this.productoService = productoService;
    this.subscricion = null;
    this.catalogoMenu = [{
      titulo: 'Articulos',
      url: 'articulos'
    }, {
      titulo: 'Familias',
      url: '/catalogo'
    }, {
      titulo: 'Sub Familais',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 1',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 2',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 3',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 4',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 5',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 6',
      url: '/catalogo'
    }, {
      titulo: 'Concepto 7',
      url: '/catalogo'
    }];
  }
  ngOnInit() {
    console.log('ngOnInit FacturacionComponent: ', this.loginService.getModulo());
    let dataCarrito = localStorage.getItem('arrCarrito_' + this.loginService.getModulo());
    let dataCliente = localStorage.getItem('objCliente_' + this.loginService.getModulo());
    this.carritoService.arrayCarrito = [];
    if (JSON.parse(dataCarrito)) {
      this.carritoService.arrayCarrito = JSON.parse(dataCarrito);
      this.carritoService.calcularDetalleVenta();
    }
    this.carritoService.objCliente = {};
    this.carritoService.arrFormasPago = [];
    this.carritoService.arrDirecciones = [];
    this.carritoService.arrAgencias = [];
    if (JSON.parse(dataCliente)) {
      this.carritoService.objCliente = JSON.parse(dataCliente);
      this.carritoService.arrFormasPago = [];
      this.carritoService.arrDirecciones = [];
      this.carritoService.arrAgencias = [];
      if (this.carritoService.objCliente.ccod_cliente) {
        this.carritoService.arrDirecciones.push(...this.carritoService.objCliente.direcciones);
        this.carritoService.arrAgencias.push(...this.carritoService.objCliente.agencias);
        this.carritoService.arrFormasPago.push(...this.carritoService.objCliente.forma_pagos);
      }
    }
  }
  random() {
    return new Date().getTime().toString();
  }
  irRuta() {
    this.router.navigate(['/facturacion/verMas/', this.random()]);
  }
  eventoActualizarArticulos() {
    this.productoService.eventSeleccionArticulo.next(true);
  }
  ngOnDestroy() {
    console.log('Facuración destruido', this.subscricion);
    if (this.subscricion != null) {
      if (!this.subscricion.closed) {
        this.subscricion.unsubscribe();
      }
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__.LoginService
    }, {
      type: src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_4__.CarritoService
    }, {
      type: src_app_service_mantenimiento_producto_service__WEBPACK_IMPORTED_MODULE_3__.ProductoService
    }];
  }
};
FacturacionComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-facturacion',
  template: _facturacion_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_facturacion_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], FacturacionComponent);


/***/ }),

/***/ 34149:
/*!********************************************************!*\
  !*** ./src/app/menu/facturacion/facturacion.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FacturacionModule: () => (/* binding */ FacturacionModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _facturacion_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./facturacion-routing.module */ 36516);
/* harmony import */ var src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/layout/header/header.module */ 45046);
/* harmony import */ var _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/cdk/scrolling */ 2356);
/* harmony import */ var src_app_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/shared.module */ 44179);
/* harmony import */ var swiper_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! swiper/angular */ 72443);
/* harmony import */ var ngx_image_cropper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ngx-image-cropper */ 98691);
/* harmony import */ var src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/submenu/components/componentes.module */ 15778);
/* harmony import */ var src_app_submenu_mantenimientos_mantenimientos_modulo__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/submenu/mantenimientos/mantenimientos.modulo */ 37667);
/* harmony import */ var _facturacion_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./facturacion.component */ 10850);
/* harmony import */ var src_app_submenu_facturacion_ver_mas_ver_mas_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/submenu/facturacion/ver-mas/ver-mas.component */ 30368);
/* harmony import */ var src_app_submenu_facturacion_lista_factura_lista_factura_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/submenu/facturacion/lista-factura/lista-factura.component */ 66552);
/* harmony import */ var src_app_submenu_facturacion_factura_factura_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/submenu/facturacion/factura/factura.component */ 84272);
/* harmony import */ var src_app_submenu_facturacion_carrito_v2_carrito_v2_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/submenu/facturacion/carrito-v2/carrito-v2.component */ 89208);


















let FacturacionModule = class FacturacionModule {};
FacturacionModule = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_12__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonicModule, _facturacion_routing_module__WEBPACK_IMPORTED_MODULE_0__.FacturacionRoutingModule, src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_1__.HeaderModule, _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_15__.ScrollingModule, src_app_shared_module__WEBPACK_IMPORTED_MODULE_2__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.ReactiveFormsModule, swiper_angular__WEBPACK_IMPORTED_MODULE_16__.SwiperModule, ngx_image_cropper__WEBPACK_IMPORTED_MODULE_17__.ImageCropperModule, src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_3__.ComponentesModule, src_app_submenu_mantenimientos_mantenimientos_modulo__WEBPACK_IMPORTED_MODULE_4__.MantenimientosModule],
  declarations: [_facturacion_component__WEBPACK_IMPORTED_MODULE_5__.FacturacionComponent, src_app_submenu_facturacion_ver_mas_ver_mas_component__WEBPACK_IMPORTED_MODULE_6__.VerMasComponent, src_app_submenu_facturacion_lista_factura_lista_factura_component__WEBPACK_IMPORTED_MODULE_7__.ListaFacturaComponent, src_app_submenu_facturacion_factura_factura_component__WEBPACK_IMPORTED_MODULE_8__.FacturaComponent,
  // PromocionesComponent,
  src_app_submenu_facturacion_carrito_v2_carrito_v2_component__WEBPACK_IMPORTED_MODULE_9__.CarritoV2Component]
})], FacturacionModule);


/***/ }),

/***/ 75676:
/*!************************************************************!*\
  !*** ./src/app/service/facturacion/facturacion.service.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FacturacionService: () => (/* binding */ FacturacionService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _login_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../login.service */ 70418);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../tools.service */ 47560);
/* harmony import */ var _global_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../global.service */ 43686);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 10819);







let FacturacionService = class FacturacionService {
  constructor(http, loginService, toolsService, globalService) {
    this.http = http;
    this.loginService = loginService;
    this.toolsService = toolsService;
    this.globalService = globalService;
    this.urlArchivos = this.toolsService.obtenerUrl('urlArchivos') + '/pedidos';
    this.rutaApi = this.toolsService.obtenerUrl('urlApi');
    this.facturaCabecera = {};
    this._refresh$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    this.rutaClientes = [];
  }
  refresh() {
    this._refresh$.next(true);
  }
  obtenerFacturas(inicio, limite, filtro, campo) {
    return this.http.post(this.rutaApi + '/facturacion/app/v1/obtener_facturas', {
      codigo_empresa: this.loginService.codigo_empresa,
      inicio,
      limite,
      vendedor: this.loginService.objVendedor.ccod_vendedor,
      filtro,
      campo
    }).toPromise();
  }
  obtenerFacturaDetalle(cnum_doc, motivo) {
    return this.http.post(this.rutaApi + '/facturacion/app/v1/obtener_factura_detalle_v2', {
      codigo_empresa: this.loginService.codigo_empresa,
      cnum_doc,
      motivo
    }).toPromise();
  }
  subir_archivos(imagen, fecha, motivo_venta, numero_pedido) {
    imagen.append('ccod_empresa', this.loginService.codigo_empresa);
    imagen.append('fecha', fecha);
    imagen.append('ruc_empresa_usuario', this.loginService.ruc_empresa_usuario);
    imagen.append('ccod_almacen', this.loginService.ccod_almacen);
    imagen.append('motivo_venta', motivo_venta);
    imagen.append('numero_pedido', numero_pedido);
    return this.http.post(this.urlArchivos + '/subir_archivos/subirimagen', imagen).toPromise();
  }
  listaPedidosPendientes(inicio, limite, texto, fechaInicio, fechaFinal, busqueda) {
    const body = {
      codigo_empresa: this.loginService.codigo_empresa,
      inicio,
      limite,
      texto,
      fecha_inicio: fechaInicio,
      fecha_final: fechaFinal,
      busqueda,
      usuario_areas: 'N',
      codigo_punto_venta: this.loginService.datosUsu.punto_venta
    };
    return this.http.post(this.rutaApi + '/pedido/app/v1/lista_documentos_pendientes/' + this.globalService.calcularNumeroRandomUrl(), body).toPromise();
  }
  consultarPedidioPendiente(codigoPuntoVenta, codigoMotivo, numero) {
    const body = {
      codigo_empresa: this.loginService.codigo_empresa,
      codigo_punto_venta: codigoPuntoVenta,
      codigo_motivo: codigoMotivo,
      numero_documento: numero
    };
    return this.http.post(this.rutaApi + '/pedido/app/v1/consular_documento_pendiente/' + this.globalService.calcularNumeroRandomUrl(), body).toPromise();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient
    }, {
      type: _login_service__WEBPACK_IMPORTED_MODULE_0__.LoginService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_1__.ToolsService
    }, {
      type: _global_service__WEBPACK_IMPORTED_MODULE_2__.GlobalService
    }];
  }
};
FacturacionService = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Injectable)({
  providedIn: 'root'
})], FacturacionService);


/***/ }),

/***/ 39302:
/*!*************************************************************!*\
  !*** ./src/app/service/mantenimiento/talonarios.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TalonariosService: () => (/* binding */ TalonariosService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _login_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../login.service */ 70418);
/* harmony import */ var _global_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../global.service */ 43686);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../tools.service */ 47560);






let TalonariosService = class TalonariosService {
  constructor(http, loginService, globalService, toolsService) {
    this.http = http;
    this.loginService = loginService;
    this.globalService = globalService;
    this.toolsService = toolsService;
    this.ruta = this.toolsService.obtenerUrl('urlApi') + '/talonarios/app/v1';
    this.customHeaders = {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }
  listaTalonarios(tipoDocumento) {
    return this.http.post(this.ruta + '/serie_documento/' + this.globalService.calcularNumeroRandomUrl(), {
      codigo_empresa: this.loginService.codigo_empresa,
      punto_venta: this.loginService.punto_venta,
      tipo_documento: tipoDocumento
    }, this.customHeaders).toPromise();
    return this.http.post(this.ruta + '/serie_documento/' + this.globalService.calcularNumeroRandomUrl(), {
      codigo_empresa: this.loginService.codigo_empresa,
      punto_venta: this.loginService.punto_venta,
      tipo_documento: tipoDocumento
    }, this.customHeaders);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient
    }, {
      type: _login_service__WEBPACK_IMPORTED_MODULE_0__.LoginService
    }, {
      type: _global_service__WEBPACK_IMPORTED_MODULE_1__.GlobalService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_2__.ToolsService
    }];
  }
};
TalonariosService = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], TalonariosService);


/***/ }),

/***/ 89208:
/*!************************************************************************!*\
  !*** ./src/app/submenu/facturacion/carrito-v2/carrito-v2.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CarritoV2Component: () => (/* binding */ CarritoV2Component)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _carrito_v2_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./carrito-v2.component.html?ngResource */ 82812);
/* harmony import */ var _carrito_v2_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./carrito-v2.component.scss?ngResource */ 91118);
/* harmony import */ var _carrito_v2_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_carrito_v2_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var src_app_service_mantenimiento_cliente_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/mantenimiento/cliente.service */ 46436);
/* harmony import */ var src_app_service_mantenimiento_producto_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/mantenimiento/producto.service */ 38422);
/* harmony import */ var src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/tomadorPedidos/carrito.service */ 27162);
/* harmony import */ var src_app_service_tomadorPedidos_promociones_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/service/tomadorPedidos/promociones.service */ 60610);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);
/* harmony import */ var _components_modal_direccion_modal_direccion_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/modal-direccion/modal-direccion.component */ 45755);
/* harmony import */ var _components_modal_promociones_modal_promociones_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/modal-promociones/modal-promociones.component */ 55903);
/* harmony import */ var src_app_service_mantenimiento_punto_venta_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/service/mantenimiento/punto-venta.service */ 74975);
/* harmony import */ var src_app_service_mantenimiento_ubigeo_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/service/mantenimiento/ubigeo.service */ 57901);
/* harmony import */ var src_app_service_mantenimiento_vehiculo_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/service/mantenimiento/vehiculo.service */ 69025);
/* harmony import */ var src_app_service_mantenimiento_chofer_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/service/mantenimiento/chofer.service */ 57907);
/* harmony import */ var src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/app/service/facturacion/facturacion.service */ 75676);
/* harmony import */ var src_app_service_tomadorPedidos_pedidos_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/service/tomadorPedidos/pedidos.service */ 50078);
/* harmony import */ var src_app_service_guias_remision_guias_remision_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/app/service/guias-remision/guias-remision.service */ 37882);
/* harmony import */ var src_app_service_mantenimiento_talonarios_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! src/app/service/mantenimiento/talonarios.service */ 39302);
























let CarritoV2Component = class CarritoV2Component {
  constructor(clienteService, router, route, carritoService, toolsService, fb, loginService, productoService, promoS, modalCtrl, puntoVentaService, ubigeoService, vehiculoSevice, choferService, facturacionService, pedidosService, guiasRemisionService, talonariosService) {
    this.clienteService = clienteService;
    this.router = router;
    this.route = route;
    this.carritoService = carritoService;
    this.toolsService = toolsService;
    this.fb = fb;
    this.loginService = loginService;
    this.productoService = productoService;
    this.promoS = promoS;
    this.modalCtrl = modalCtrl;
    this.puntoVentaService = puntoVentaService;
    this.ubigeoService = ubigeoService;
    this.vehiculoSevice = vehiculoSevice;
    this.choferService = choferService;
    this.facturacionService = facturacionService;
    this.pedidosService = pedidosService;
    this.guiasRemisionService = guiasRemisionService;
    this.talonariosService = talonariosService;
    this.arrayCarrito = [];
    this.arrfiltroListaPrecio = [];
    this.arrTipoDocumento = [];
    this.arrTalonario = [];
    this.arrTalonar = [];
    this.objVendedor = {};
    this.arrUbigeos = [];
    this.arrVehiculos = [];
    this.arrChoferes = [];
    this.objFormaPago = {};
    this.isSelecArticulo = false;
    this.edicionCampo = false;
    this.ubigeoOpen = false;
  }
  ngOnInit() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let idLoaing = yield _this.toolsService.mostrarCargando();
      _this.facturaForm = _this.fb.group({
        tipoDocumento: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        serie: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        puntoPartida: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        ubigeoPartida: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        direcciones: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        ubigeoLlegada: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        agencias: ['00'],
        formaPago: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        vehiculo: ['00'],
        chofer: ['00'],
        fechaEntrega: [_this.toolsService.fechaYHoraIso(), [_angular_forms__WEBPACK_IMPORTED_MODULE_19__.Validators.required]],
        glosa: ['']
      });
      _this.arrayCarrito = _this.carritoService.arrayCarrito;
      _this.arrfiltroListaPrecio = _this.carritoService.arrfiltroListaPrecio;
      _this.objCliente = _this.carritoService.objCliente;
      _this.objVendedor = _this.loginService.objVendedor;
      yield _this.listarTipoDocuYTalo();
      yield _this.listaUbigeos();
      yield _this.datosPuntoVenta();
      _this.listaChoferes();
      _this.listaVehiculos();
      yield _this.toolsService.ocultarCargando(idLoaing);
      _this.route.params.subscribe( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (param) {
          if (_this.carritoService.documentoPendienteSeleccionado && _this.carritoService.documentoPendienteSeleccionado != '') {
            _this.docPendSeleccionado = _this.carritoService.documentoPendienteSeleccionado;
            _this.cargarDocumentoPendiente(_this.carritoService.documentoPendienteSeleccionado);
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    })();
  }
  get clienteExiste() {
    if (Object.keys(this.objCliente).length == 0) {
      return false;
    } else {
      if (!this.edicionCampo) {
        this.facturaForm.patchValue({
          direcciones: this.objCliente.cdireccion
        });
      }
      return true;
    }
  }
  listarTipoDocuYTalo() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield Promise.all([_this2.carritoService.listaTipoDocumento(), _this2.talonariosService.listaTalonarios('03'), _this2.carritoService.getPublicIP()]).then(resp => {
        if (resp.estado) console.log(resp.msg);
        _this2.arrTipoDocumento.push(...resp[0]);
        _this2.arrTalonario = resp[1];
        _this2.facturaForm.patchValue({
          tipoDocumento: '03',
          serie: _this2.arrTalonario[0].cnum_serie
        });
        _this2.ip = resp[2];
      }).catch(err => {
        console.log(err);
      });
    })();
  }
  cambiarTalonar(e) {
    let value = e.detail.value;
    this.arrTalonar = this.arrTalonario.filter(talonario => talonario.tip_doc == value);
  }
  changeTipoDocumento() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let codigoTipoDocumento = _this3.facturaForm.get('tipoDocumento').value;
      if (codigoTipoDocumento != '') {
        let data = yield _this3.talonariosService.listaTalonarios(codigoTipoDocumento);
        _this3.arrTalonario = data;
        _this3.facturaForm.patchValue({
          serie: _this3.arrTalonario[0].cnum_serie
        });
      }
    })();
  }
  formaPagoChange() {
    let codigoFormaPago = this.facturaForm.get('formaPago').value;
    let formaPago = this.carritoService.arrFormasPago.find(formaPago => formaPago.ccod_forpago === codigoFormaPago);
    this.objFormaPago = formaPago;
  }
  seleccionarCliente() {
    this.edicionCampo = false;
    this.isSelecArticulo = this.arrayCarrito.length == 0 ? false : true;
    this.clienteService.clientesOn = true;
    this.clienteService.refresh();
    this.router.navigate(['../clientes'], {
      relativeTo: this.route
    });
  }
  seleccionarArticulo() {
    this.isSelecArticulo = true;
    this.productoService.refrescar();
    this.productoService.setListaPrecioCliente(this.objCliente.lista_precios);
    this.productoService.eventSeleccionArticulo.next(true);
    this.router.navigate(['../articulos'], {
      relativeTo: this.route
    });
  }
  sumarCantidad(detalleVenta) {
    detalleVenta.Cantidad += 1;
  }
  restarCantidad(detalleVenta) {
    if (detalleVenta.Cantidad > 0) {
      detalleVenta.Cantidad -= 1;
    }
  }
  valorInput(detalleVenta) {
    if (isNaN(detalleVenta.Cantidad) || detalleVenta.Cantidad <= 0) {
      detalleVenta.Cantidad = 1;
    }
    this.carritoService.calcularDetalleVenta();
  }
  valorPromocion(event, detalleVenta) {
    detalleVenta.check_bonificacion = event.detail.checked;
    if (detalleVenta.check_bonificacion) {
      detalleVenta.Desc2 = 100;
    } else {
      detalleVenta.Desc2 = 0;
    }
    this.carritoService.calcularDetalleVenta();
  }
  borrarArticulo(index) {
    this.toolsService.confirmarAlerta('Eliminar ' + this.arrayCarrito[index].Nombre).then(resp => {
      if (resp) {
        this.arrayCarrito.splice(index, 1);
        this.carritoService.calcularDetalleVenta();
      }
    });
  }
  borrarTodos() {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (preguntar = false) {
      if (preguntar) {
        yield _this4.toolsService.confirmarAlerta('Se limpiara el carrito', 'info').then(resp => {
          if (resp) {
            _this4.isSelecArticulo = false;
            _this4.productoService.setListaPrecioCliente('');
            _this4.arrayCarrito.splice(0, _this4.arrayCarrito.length);
            _this4.carritoService.calcularDetalleVenta();
            _this4.carritoService.objCliente = {};
            _this4.objCliente = {};
            _this4.objCliente = _this4.carritoService.objCliente;
            _this4.facturaForm.patchValue({
              formaPago: '',
              tipoDocumento: ''
            });
            _this4.productoService.refrescar();
            _this4.carritoService.documentoPendienteSeleccionado = '';
            localStorage.setItem('objCliente_' + _this4.loginService.getModulo(), JSON.stringify(_this4.objCliente));
            localStorage.setItem('arrCarrito_' + _this4.loginService.getModulo(), JSON.stringify(_this4.arrayCarrito));
          }
        });
      } else {
        _this4.arrayCarrito.splice(0, _this4.arrayCarrito.length);
        _this4.carritoService.calcularDetalleVenta();
        _this4.carritoService.objCliente = {};
        _this4.objCliente = {};
        _this4.objCliente = _this4.carritoService.objCliente;
        _this4.productoService.refrescar();
        _this4.facturaForm.patchValue({
          formaPago: ''
        });
        _this4.carritoService.documentoPendienteSeleccionado = '';
        localStorage.setItem('objCliente_' + _this4.loginService.getModulo(), JSON.stringify(_this4.objCliente));
      }
    }).apply(this, arguments);
  }
  generarFactura() {
    var _this5 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      console.log(_this5.facturaForm.getRawValue(), _this5.objFormaPago);
      if (_this5.arrayCarrito.length == 0) {
        _this5.toolsService.mostrarAlerta('Ingrese un Producto');
        return;
      }
      if (_this5.isUbigeoLlegada == '') {
        _this5.toolsService.mostrarAlerta('Seleccione Ubigeo de Llegada');
        return;
      }
      if (_this5.facturaForm.invalid) {
        _this5.facturaForm.markAllAsTouched();
        return;
      }
      let estado = false;
      yield _this5.toolsService.confirmarAlerta('Finalizar Factura', 'warning').then(conf => {
        estado = conf;
      });
      if (!estado) return;
      let idLoading = yield _this5.toolsService.mostrarCargando('Creando Factura');
      _this5.carritoService.guardarFactura(_this5.datoFacturaCabecera()).then( /*#__PURE__*/function () {
        var _ref2 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          yield _this5.toolsService.ocultarCargando(idLoading);
          if (resp.estado) {
            _this5.isSelecArticulo = false;
            _this5.productoService.setListaPrecioCliente('');
            _this5.toolsService.mostrarAlerta(`Factura ${resp.codigo} Creado`, 'success', 4000);
            _this5.facturaForm.reset({
              tipoDocumento: '',
              formaPago: '',
              fechaEntrega: _this5.toolsService.fechaYHoraIso(),
              glosa: ''
            });
            _this5.borrarTodos();
            _this5.facturacionService.refresh();
            _this5.productoService.refrescar();
            _this5.promoS.refrescar();
          } else {
            _this5.toolsService.mostrarAlerta(resp.mensaje, 'error');
          }
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }());
    })();
  }
  datoFacturaCabecera() {
    // console.log(this.facturaForm.getRawValue())
    let dataFormulario = this.facturaForm.getRawValue();
    let fechaDocumentoReferencia;
    if (this.docPendSeleccionado) {
      fechaDocumentoReferencia = this.toolsService.convertirFechaDate(this.docPendSeleccionado.Fecha, '/');
    }
    return {
      codigo_empresa: this.loginService.codigo_empresa,
      codigo_punto_venta: this.loginService.punto_venta,
      anio: this.toolsService.year(),
      omitirVentaPrecioCosto: 'S',
      validar_precio_costo: 'N',
      consultar_stock: 'N',
      serie: dataFormulario.serie,
      numero_correlativo: '',
      tipo_documento: dataFormulario.tipoDocumento,
      tipo_movimiento: 'S',
      automatico: 'A',
      fecha_doc: this.toolsService.fechaYHora(),
      fecha_entr: this.toolsService.parsearIso(dataFormulario.fechaEntrega),
      fecha_validez: this.toolsService.addDays(this.toolsService.fechaYHora(), this.objFormaPago.nro_dias),
      moneda: 'S/',
      importe: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Importe, 2),
      forma_pago: dataFormulario.formaPago,
      codigo_cliente: this.objCliente.ccod_cliente,
      nombre_cliente: this.objCliente.cnom_cliente,
      ruc_cliente: this.objCliente.cnum_ruc.length == 0 ? this.objCliente.cnum_dni : this.objCliente.cnum_ruc,
      estado: 'Ingresado',
      observacion: '',
      mas_igv: this.carritoService.masIgv,
      tipo_cambio: 'VTA',
      tasa_cambio: this.carritoService.tipoCambioVenta,
      codigo_persona: '00',
      lista_precios: this.objCliente.lista_precios,
      telefono_cliente: this.objCliente.ctelefonos,
      fax: this.objCliente.cfax,
      email: this.objCliente.ce_mail,
      aprobado: 'Sin Aprobacion',
      fecha_aprobacion: '01/01/1900',
      codigo_empleado_aprobacion: '00',
      observacion_aprobacion: '',
      codigo_centro_costos: this.loginService.centro_costo,
      descuento: '0',
      orden_trabajo: '00',
      pto_partida: dataFormulario.puntoPartida,
      pto_llegada: dataFormulario.direcciones,
      dias: this.objFormaPago.nro_dias,
      pais: this.objCliente.ccod_pais,
      atencion: 'Pendiente',
      porcentaje: '0',
      codigo_unidad_negocio: this.loginService.unidad_negocio,
      codigo_contacto: '00',
      nom_contacto: '',
      vendedor_1: this.loginService.objVendedor.ccod_vendedor,
      vendedor_2: '00',
      Glosa: dataFormulario.glosa,
      codigo_agencia: dataFormulario.agencias,
      usuario: this.loginService.codigo_usuario,
      codigo_usuario: this.loginService.codigo_usuario,
      Pc_User: 'App Movil',
      Pc_Fecha: this.toolsService.fechaYHora(),
      Pc_Ip: this.ip,
      comentario1: '',
      comentario8: '',
      erp_presupuesto: '00',
      subtotal_sin_descuentos: this.toolsService.redondear(this.carritoService.montoTotalesVenta.SubTotal_Sin_Descuentos, 2),
      erp_Ddescuento: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Descuentos, 2),
      erp_Dsubtotal: this.toolsService.redondear(this.carritoService.montoTotalesVenta.SubTotal_Con_Descuentos, 2),
      erp_Digv: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Igv, 2),
      erp_Dimporte: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Importe, 2),
      erp_Dpercepcion: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Total_Percepcion, 2),
      erp_Dtotal: this.toolsService.redondear(this.carritoService.montoTotalesVenta.Total, 2),
      erp_ICBPER: 0,
      erp_gestor: '00',
      tipo: this.docPendSeleccionado ? this.docPendSeleccionado.Tipo_Documento == '09' ? 'FACTURAR GUIAS DE VENTA' : 'FACTURAR PEDIDO' : 'VENTA DIRECTA',
      tipo_documento_cliente: this.objCliente.tip_doc,
      codigo_transportista: '00',
      nombre_transportista: '',
      codigo_vehiculo: dataFormulario.vehiculo,
      motivo_traslado: '01',
      numero_orden: '',
      atencion_prod: 'Pendiente',
      porcentaje_prod: '0%',
      erp_tipdoc: '0',
      flag_ruta_contacto: 'N',
      ruta_contacto: '',
      erp_dscto_stock: 'S',
      erp_contacto_vendedor: '',
      tipo_comprobante: '00',
      serie_comprobante: '',
      numero_comprobante: '',
      fecha_comprobante: '01/01/1900',
      tipo_documento_referencia: this.docPendSeleccionado ? this.docPendSeleccionado.Tipo_Documento : '00',
      serie_documento_referencia: this.docPendSeleccionado ? this.docPendSeleccionado.Codigo_Motivo_Serie : '',
      numero_documento_referencia: this.docPendSeleccionado ? this.docPendSeleccionado.Numero : '',
      fecha_referencia: this.docPendSeleccionado ? this.toolsService.parsearMysqlDate(fechaDocumentoReferencia) : '01/01/1900',
      anticipo: '0.00',
      impmn: '0.00',
      impme: '0.00',
      costo: '0.00',
      codigo_almacen_d: '',
      codigo_cliente_2: '',
      nombre_cliente_2: '',
      direccion_cliente_2: '',
      codigo_proveedor: '00',
      nombre_proveedor_c: '',
      modulo: 'Facturacion',
      ccod_almacen2: '',
      ccod_almacend2: '',
      codigo_transaccion: '00',
      codigo_detraccion: '00',
      contabilizada: 'N',
      serie_guia_prov: '',
      nro_guia_prov: '',
      serie_fac_prov: '',
      nro_fac_prov: '',
      fecha_emision: '01/01/1900',
      codigo_caja: '00',
      erp_vuelto: '0',
      erp_motivo: '00',
      erp_monto_recaudo: '0',
      erp_ck_recaudo_sn: 'N',
      erp_cuenta_recaudo: '00',
      erp_anexo_recaudo: '00',
      erp_tiporig_recaudo: 'N',
      estado_fe: 'Ingreso',
      detalleanulacion: '',
      fechagen: '01/01/1900',
      fechabaja: '01/01/1900',
      tribute_concept: 'OPERACION GRAVADA',
      motivo_nota: '',
      igv_icbper: '0.00',
      redondeo: '0.00',
      agencia_transporte: dataFormulario.agencias,
      codigo_chofer: dataFormulario.chofer,
      serie_destino: '',
      numero_destino: '',
      via_nom_partida: '',
      n_req: '',
      viatipo_partida: '',
      nro_partida: '',
      interior_partida: '',
      zona_partida: '',
      distrito_partida: '',
      prov_partida: '',
      dep_partida: '',
      tip_nro_doc_partida: '',
      viatipo_llegada: '',
      via_nom_llegada: '',
      nro_llegada: '',
      interior_llegada: '',
      zona_llegada: '',
      distrito_llegada: '',
      prov_llegada: '',
      dep_llegada: '',
      tipo_venta_ref: '',
      erp_ejecon: '',
      erp_percon: '',
      erp_codsub: '',
      erp_numcon: '',
      erp_costome: '0.00',
      erp_costomn: '0.00',
      erp_cosme: '0.00',
      erp_cosmn: '0.00',
      erp_iteref: '',
      ruta_cont_ped: '',
      erp_nro_exp: '',
      erp_ejercon_02: '',
      erp_percon_02: '',
      erp_cobsub_02: '',
      erp_numcon_02: '',
      erp_selecc: '',
      tipdoc_ref_2: '',
      ptovta_ref_2: '',
      motivo_ref_2: '',
      nro_ref_2: '',
      erp_cod_rubro: '00',
      cnum_lote: '',
      ubigeo_partida: dataFormulario.ubigeoPartida,
      ubigeo_llegada: dataFormulario.ubigeoLlegada,
      peso_total: '0',
      num_bultos: '0',
      ruta_pdf: '',
      placas_cliente: '',
      n_correlativo: '',
      numero_expediente1: '',
      numero_expediente2: '',
      tipo_operacion: 'OPERACION GRAVADA',
      datos_anticipos: JSON.stringify([]),
      filas_detalle: this.datosFacturaDetalle()
    };
  }
  datosFacturaDetalle() {
    let filas_detalle = [];
    this.carritoService.arrayCarrito.forEach(element => {
      filas_detalle.push({
        Codigo: element.Codigo,
        Nombre: element.Nombre,
        Codigo_Unidad: element.Codigo_Unidad,
        Factor: element.Factor,
        Cantidad_Kardex: element.Cantidad_Kardex,
        Cantidad: element.Cantidad,
        Igv: element.Igv,
        Unit: this.toolsService.redondear(element.Unit, 2),
        Base_Imponible: this.toolsService.redondear(element.Base_Imponible, 2),
        Base_Calculada: this.toolsService.redondear(element.Base_Calculada, 2),
        Importe: this.toolsService.redondear(element.Importe, 2),
        Igv_Art: element.Igv_Art,
        Precio_original: element.Precio_original,
        Desc1: element.Desc1,
        Desc2: element.Desc2,
        Monto_Descuento: this.toolsService.redondear(element.Monto_Descuento, 2),
        Stock_SN: 'S',
        Lote_SN: 'N',
        Lote_Numero: '',
        Lote_Vencimiento: '1900-01-01',
        Serie_SN: 'N',
        Serie_Numero: '',
        Barticulo: 'S',
        Origen_Punto_Venta: element.Origen_Punto_Venta,
        Origen_Serie: element.Origen_Serie,
        Origen_Numero: element.Origen_Numero,
        Origen_NItem: element.Origen_NItem,
        Cantidad_presentacion: element.Cantidad,
        Unidad_presentacion: element.Codigo_Unidad,
        Nombre_presentacion: element.Nombre,
        Precio_presentacion: this.toolsService.redondear(element.Unit, 2),
        Codigo_Almacen: this.loginService.ccod_almacen,
        Desc3: 0,
        Percepcion_sn: '',
        Percepcion_uni: 0,
        Perpecion_porc: 0,
        Boni_sn: '',
        BonItem_bonii_sn: '0',
        Desc4: 0,
        Peso: element.Peso,
        Base_calculada_dec: this.toolsService.redondear(element.Base_calculada_dec, 2),
        Base_imp_dec: this.toolsService.redondear(element.Base_imp_dec, 2),
        Igv_dec: this.toolsService.redondear(element.Igv_dec, 2),
        Importe_dec: this.toolsService.redondear(element.Importe_dec, 2),
        Comision_porcentaje: 0,
        Comision_monto: 0,
        Codigo_presentacion: element.Codigo,
        Codigo_Cencos: '00',
        Codigo_OT: '00',
        Codigo_Unidad_negocio: '00',
        pedido_numero: element.pedido_numero,
        pedido_motivo: element.pedido_motivo,
        pedido_punto_venta: element.pedido_punto_venta,
        pedido_nitem: element.pedido_nitem,
        guia_punto_venta: element.guia_punto_venta,
        guia_serie: element.guia_serie,
        guia_numero: element.guia_numero,
        guia_nitem: element.guia_nitem
      });
    });
    // console.log(filas_detalle);
    return JSON.stringify(filas_detalle);
  }
  eventoAbrirModal(event) {
    var _this6 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this6.edicionCampo = true;
      const modal = yield _this6.modalCtrl.create({
        component: _components_modal_direccion_modal_direccion_component__WEBPACK_IMPORTED_MODULE_9__.ModalDireccionComponent,
        componentProps: {
          direcciones: _this6.carritoService.arrDirecciones
        },
        animated: true,
        id: 'modal-direccion'
      });
      modal.onDidDismiss().then(direccion => {
        if (direccion !== null && direccion.role != "backdrop") {
          var direc = direccion.data;
          _this6.facturaForm.patchValue({
            direcciones: direc.direccion
          });
        }
      });
      yield modal.present();
    })();
  }
  mostrarModalPromociones(documento) {
    var _this7 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this7.modalCtrl.create({
        component: _components_modal_promociones_modal_promociones_component__WEBPACK_IMPORTED_MODULE_10__.ModalPromocionesComponent,
        componentProps: {
          documento: documento
        }
      });
      yield modal.present();
    })();
  }
  modificarDireccion() {
    this.edicionCampo = true;
  }
  cargarDocumentoPendiente(data) {
    var _this8 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let idLoading = yield _this8.toolsService.mostrarCargando('Consultando Documento');
      console.log(data);
      if (data.Tipo_Documento == '09') {
        yield _this8.guiasRemisionService.consultarDetalleGuiaPendiente(data.Punto_Venta, data.Codigo_Motivo_Serie, data.Numero).then( /*#__PURE__*/function () {
          var _ref3 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
            _this8.arrayCarrito = resp;
            _this8.carritoService.arrayCarrito = _this8.arrayCarrito;
          });
          return function (_x3) {
            return _ref3.apply(this, arguments);
          };
        }());
      } else {
        yield _this8.pedidosService.consultarDetallePedidioPendiente(data.Punto_Venta, data.Codigo_Motivo_Serie, data.Numero).then( /*#__PURE__*/function () {
          var _ref4 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
            _this8.arrayCarrito = resp;
            _this8.carritoService.arrayCarrito = _this8.arrayCarrito;
          });
          return function (_x4) {
            return _ref4.apply(this, arguments);
          };
        }());
      }
      yield _this8.clienteService.consultarCliente(data.Codigo_Cliente).then( /*#__PURE__*/function () {
        var _ref5 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          console.log(resp);
          let dataCliente = resp[0];
          yield _this8.clienteService.clienteFormasPago(data.Codigo_Cliente).then(resp => {
            dataCliente.forma_pagos = resp;
          });
          yield _this8.clienteService.clienteDirecciones(data.Codigo_Cliente).then(resp => {
            dataCliente.direcciones = resp;
          });
          yield _this8.clienteService.clienteAgencias(data.Codigo_Cliente).then(resp => {
            dataCliente.agencias = resp;
          });
          yield _this8.carritoService.agregarCliente(dataCliente);
        });
        return function (_x5) {
          return _ref5.apply(this, arguments);
        };
      }());
      _this8.edicionCampo = true;
      if (data.Tipo_Documento == '09') {
        _this8.facturaForm.patchValue({
          tipoDocumento: '03',
          'direcciones': data.Punto_Llegada,
          'agencias': data.Agencia_Transporte,
          'formaPago': data.Forma_Pago,
          'fechaEntrega': data.Fecha_Entrega_Iso,
          'ubigeoLlegada': _this8.objCliente.codigoUbigeo,
          'vehiculo': data.Codigo_Vehiculo,
          'chofer': data.Codigo_Chofer
        });
        _this8.changeTipoDocumento();
      } else {
        let tipoDocumento = data.Tipo_Documento_Pago == '' ? '03' : data.Tipo_Documento_Pago;
        _this8.facturaForm.patchValue({
          tipoDocumento: tipoDocumento,
          'direcciones': data.Punto_Llegada,
          'agencias': data.codigo_agencia_transporte,
          'formaPago': data.Codigo_Forma_Pago,
          'fechaEntrega': data.Fecha_Entrega_Iso,
          'ubigeoLlegada': _this8.objCliente.codigoUbigeo
        });
        _this8.changeTipoDocumento();
      }
      _this8.formaPagoChange();
      _this8.datosPuntoVenta();
      yield _this8.toolsService.ocultarCargando(idLoading);
    })();
  }
  datosPuntoVenta() {
    var _this9 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        _this9.puntoVentaService.datosPuntoVenta(_this9.loginService.punto_venta).subscribe(resp => {
          _this9.facturaForm.patchValue({
            puntoPartida: resp[0].Direccion
          });
          _this9.facturaForm.patchValue({
            ubigeoPartida: resp[0].Ubigeo
          });
          resolve('acabo');
        }, err => {
          _this9.toolsService.mostrarAlerta(err, 'error');
          console.log(err);
        });
      });
    })();
  }
  listaUbigeos() {
    var _this0 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        _this0.ubigeoService.listaUbigeos().subscribe(resp => {
          _this0.arrUbigeos = resp;
          resolve('acabo');
        }, err => {
          _this0.toolsService.mostrarAlerta(err, 'error');
          console.log(err);
        });
      });
    })();
  }
  listaVehiculos() {
    var _this1 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        _this1.vehiculoSevice.listaVehiculos().subscribe(resp => {
          _this1.arrVehiculos = resp;
          resolve('acabo');
        }, err => {
          _this1.toolsService.mostrarAlerta(err, 'error');
          console.log(err);
        });
      });
    })();
  }
  listaChoferes() {
    var _this10 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        _this10.choferService.listaChoferes().subscribe(resp => {
          _this10.arrChoferes = resp;
          resolve('acabo');
        }, err => {
          _this10.toolsService.mostrarAlerta(err, 'error');
          console.log(err);
        });
      });
    })();
  }
  abrirModalUbigeos() {
    this.ubigeoOpen = true;
  }
  ubigeoSelectionChanged(ubigeos) {
    this.facturaForm.patchValue({
      ubigeoLlegada: ubigeos.Codigo
    });
    this.ubigeoOpen = false;
  }
  cerrarModalUbigeos() {
    this.ubigeoOpen = false;
  }
  get isUbigeoLlegada() {
    return this.facturaForm.get('ubigeoLlegada')?.value;
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_mantenimiento_cliente_service__WEBPACK_IMPORTED_MODULE_4__.clienteService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_20__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_20__.ActivatedRoute
    }, {
      type: src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_6__.CarritoService
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_8__.ToolsService
    }, {
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_19__.FormBuilder
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_3__.LoginService
    }, {
      type: src_app_service_mantenimiento_producto_service__WEBPACK_IMPORTED_MODULE_5__.ProductoService
    }, {
      type: src_app_service_tomadorPedidos_promociones_service__WEBPACK_IMPORTED_MODULE_7__.PromocionesService
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.ModalController
    }, {
      type: src_app_service_mantenimiento_punto_venta_service__WEBPACK_IMPORTED_MODULE_11__.PuntoVentaService
    }, {
      type: src_app_service_mantenimiento_ubigeo_service__WEBPACK_IMPORTED_MODULE_12__.UbigeoService
    }, {
      type: src_app_service_mantenimiento_vehiculo_service__WEBPACK_IMPORTED_MODULE_13__.VehiculoService
    }, {
      type: src_app_service_mantenimiento_chofer_service__WEBPACK_IMPORTED_MODULE_14__.ChoferService
    }, {
      type: src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_15__.FacturacionService
    }, {
      type: src_app_service_tomadorPedidos_pedidos_service__WEBPACK_IMPORTED_MODULE_16__.PedidosService
    }, {
      type: src_app_service_guias_remision_guias_remision_service__WEBPACK_IMPORTED_MODULE_17__.GuiasRemisionService
    }, {
      type: src_app_service_mantenimiento_talonarios_service__WEBPACK_IMPORTED_MODULE_18__.TalonariosService
    }];
  }
  static {
    this.propDecorators = {
      listaCantidadCarrito: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_22__.ViewChildren,
        args: ["listaCantidadCarrito", {
          read: _angular_core__WEBPACK_IMPORTED_MODULE_22__.ElementRef
        }]
      }],
      fecha: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_22__.ViewChild,
        args: ['fecha', {
          read: _angular_core__WEBPACK_IMPORTED_MODULE_22__.ElementRef
        }]
      }]
    };
  }
};
CarritoV2Component = (0,tslib__WEBPACK_IMPORTED_MODULE_23__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_22__.Component)({
  selector: 'app-carrito',
  template: _carrito_v2_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_carrito_v2_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], CarritoV2Component);


/***/ }),

/***/ 84272:
/*!******************************************************************!*\
  !*** ./src/app/submenu/facturacion/factura/factura.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FacturaComponent: () => (/* binding */ FacturaComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _factura_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./factura.component.html?ngResource */ 11508);
/* harmony import */ var _factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./factura.component.scss?ngResource */ 74586);
/* harmony import */ var _factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _capacitor_camera__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor/camera */ 54982);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/login.service */ 70418);
/* harmony import */ var _capacitor_share__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @capacitor/share */ 74334);
/* harmony import */ var _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @capacitor/filesystem */ 63474);
/* harmony import */ var dom_to_image__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! dom-to-image */ 20590);
/* harmony import */ var dom_to_image__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(dom_to_image__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/service/facturacion/facturacion.service */ 75676);













let FacturaComponent = class FacturaComponent {
  constructor(router, route, facturacionService, toolS, loginS) {
    this.router = router;
    this.route = route;
    this.facturacionService = facturacionService;
    this.toolS = toolS;
    this.loginS = loginS;
    this.croppedImage = '';
    this.cropperLoading = true;
    this.textoBusqueda = '';
    this.facturaCabecera = {};
    this.facturaDetalle = [];
    this.totalD = 0;
    this.totalIgv = 0;
    this.subtotal = 0;
    this.descuento = 0;
    this.rutaImages = this.toolS.obtenerUrl('urlImagenes');
  }
  ngOnInit() {
    this.route.params.subscribe(param => {
      this.cnum_doc = param.numeroDocumento;
      this.motivo = param.motivo;
      this.obtenerPedido(this.cnum_doc, this.motivo);
      this.facturaCabecera = this.facturacionService.facturaCabecera;
    });
  }
  obtenerPedido(cnum_doc, motivo) {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let idLoading = yield _this.toolS.mostrarCargando();
      _this.facturacionService.obtenerFacturaDetalle(cnum_doc, motivo).then( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          _this.facturaDetalle = [];
          _this.facturaDetalle.push(...resp);
          _this.totalD = 0;
          for (const guiaRemisionD of _this.facturaDetalle) {
            _this.totalIgv += guiaRemisionD.nigvcalc;
            _this.subtotal += guiaRemisionD.base_calculada;
            _this.totalD += guiaRemisionD.NPRECIO_IMPORTE;
            _this.totalD = _this.toolS.redondear(_this.totalD);
          }
          yield _this.toolS.ocultarCargando(idLoading);
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    })();
  }
  upload() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const image = yield _capacitor_camera__WEBPACK_IMPORTED_MODULE_3__.Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: _capacitor_camera__WEBPACK_IMPORTED_MODULE_3__.CameraResultType.Uri,
        source: _capacitor_camera__WEBPACK_IMPORTED_MODULE_3__.CameraSource.Photos
      });
      const response = yield fetch(image.webPath);
      const blob = yield response.blob();
      var nombre_imagen = "voucher_pago." + image.format;
      const formImagenes = new FormData();
      formImagenes.append('imagenes', blob, nombre_imagen);
      var archivosubido = yield _this2.facturacionService.subir_archivos(formImagenes, _this2.facturaCabecera.dfecha_doc.toString(), _this2.facturaCabecera.cnum_serie, _this2.facturaCabecera.cnum_doc);
      if (archivosubido.estado == true) {
        _this2.toolS.mostrarAlerta('Archivo subido', 'success');
      } else {
        _this2.toolS.mostrarAlerta('Ocurrió un error: ' + archivosubido.msg, 'error');
      }
    })();
  }
  download() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      var fecha = _this3.facturaCabecera.dfecha_doc.toString();
      var ejercicio = fecha.slice(0, 4);
      var periodo = fecha.slice(5, 7);
      window.open(`${_this3.rutaImages}/${_this3.loginS.ruc_empresa_usuario}/pedido/${ejercicio}/${periodo}/${_this3.facturaCabecera.cnum_serie}-${_this3.facturaCabecera.cnum_doc}-${_this3.facturaCabecera.ruta_pdf}`, "_blank");
    })();
  }
  savePdf() {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let pdfTable = _this4.pdfTable.nativeElement;
      var node = document.getElementById('pdfTable');
      let container = document.querySelector("#pdfTable");
      var nombre_img = _this4.facturaCabecera.cnum_serie + ' - ' + _this4.facturaCabecera.cnum_doc;
      nombre_img = nombre_img + '.png';
      var img = new Image();
      var data_url;
      yield dom_to_image__WEBPACK_IMPORTED_MODULE_8___default().toPng(container, {
        width: 750,
        height: 850
      }).then(function (dataUrl) {
        img.src = dataUrl;
        data_url = dataUrl;
      });
      let uri;
      yield _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_7__.Filesystem.writeFile({
        path: nombre_img,
        data: data_url,
        directory: _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_7__.Directory.Cache
      }).then(resp => {
        uri = resp.uri;
      });
      yield _capacitor_share__WEBPACK_IMPORTED_MODULE_6__.Share.share({
        title: nombre_img,
        text: "Factura Nro: " + nombre_img,
        url: uri,
        dialogTitle: nombre_img
      });
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute
    }, {
      type: src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_9__.FacturacionService
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__.ToolsService
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_5__.LoginService
    }];
  }
  static {
    this.propDecorators = {
      pdfTable: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_11__.ViewChild,
        args: ['pdfTable']
      }],
      cropperModal: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_11__.ViewChild,
        args: ['cropperModal']
      }],
      cropper: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_11__.ViewChild,
        args: ['cropper']
      }]
    };
  }
};
FacturaComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
  selector: 'app-factura',
  template: _factura_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  providers: [],
  styles: [(_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], FacturaComponent);


/***/ }),

/***/ 66552:
/*!******************************************************************************!*\
  !*** ./src/app/submenu/facturacion/lista-factura/lista-factura.component.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListaFacturaComponent: () => (/* binding */ ListaFacturaComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _lista_factura_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lista-factura.component.html?ngResource */ 79100);
/* harmony import */ var _lista_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./lista-factura.component.scss?ngResource */ 59362);
/* harmony import */ var _lista_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_lista_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/facturacion/facturacion.service */ 75676);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);









let ListaFacturaComponent = class ListaFacturaComponent {
  /*
    Filtrar por estado Cliente fecha y por nro pedido
   */
  constructor(facturacionService, toolsS, router, route, fb) {
    this.facturacionService = facturacionService;
    this.toolsS = toolsS;
    this.router = router;
    this.route = route;
    this.fb = fb;
    this.arrFacturaCabecera = [];
    this.inicio = 0;
    this.limite = 100;
    this.filtro = [''];
    this.campo = '';
    this.filaClick = 0;
    this.clickCount = 0;
    this.fechasOn = false;
  }
  ngOnInit() {
    this.buscarForm = this.fb.group({
      buscar: [''],
      filtro: ['NroPedido']
    });
    this.obtenerFacturas();
    this.subscripcion = this.facturacionService._refresh$.subscribe(() => {
      console.log('refresh');
      this.obtenerFacturas();
    });
  }
  crearRuta() {
    this.facturacionService.rutaClientes.push(...this.arrFacturaCabecera);
    this.router.navigate(['../verMas', new Date().getTime()], {
      relativeTo: this.route
    });
  }
  ionRefrescar(e) {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.obtenerFacturas(false);
      e.target.complete();
      console.log('refresco');
    })();
  }
  clickRow(i, doc) {
    if (i != this.filaClick) this.clickCount = 0;
    this.filaClick = i;
    this.clickCount++;
    if (this.clickCount == 2) {
      let facturaCabecera = this.arrFacturaCabecera.find(pedido => {
        return pedido.cnum_doc == doc;
      });
      Object.assign(this.facturacionService.facturaCabecera, facturaCabecera);
      this.router.navigate(['../facturacion/factura', facturaCabecera.cnum_serie, doc]);
    }
    setTimeout(() => {
      this.clickCount = 0;
    }, 300);
  }
  obtenerFacturas() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (cargar = true) {
      let idLoading;
      if (cargar) idLoading = yield _this2.toolsS.mostrarCargando('Cargando Facturas');
      yield _this2.facturacionService.obtenerFacturas(_this2.inicio, _this2.limite, _this2.filtro, _this2.campo).then( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          _this2.arrFacturaCabecera = [];
          for (const pedido1 of resp) {
            for (let [key, value] of Object.entries(pedido1)) {
              if (typeof value == 'string' && value.endsWith('Z') && value.length == 24) {
                pedido1[key] = _this2.toolsS.parsearMysqlDate(value);
              }
            }
          }
          _this2.arrFacturaCabecera.push(...resp);
          _this2.facturacionService.rutaClientes = _this2.arrFacturaCabecera;
          if (cargar) yield _this2.toolsS.ocultarCargando(idLoading);
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    }).apply(this, arguments);
  }
  filtrarPedido() {
    let datos = this.buscarForm.value;
    this.campo = datos.filtro;
    this.filtro = [];
    switch (datos.filtro) {
      case 'Fecha':
        let f1 = this.toolsS.parsearIso(this.fechaDel.value.toString(), false);
        let f2 = this.toolsS.parsearIso(this.fechaHasta.value.toString(), false);
        this.filtro.push(f1, f2);
        break;
      default:
        this.filtro.push(datos.buscar);
        break;
    }
    this.obtenerFacturas();
  }
  selectCambio() {
    let filtro = this.filtroSelect.value;
    if (filtro == 'Fecha') {
      this.fechasOn = true;
      this.fechaDel.value = this.toolsS.fechaYHoraIso();
      this.fechaHasta.value = this.toolsS.fechaYHoraIso();
    } else this.fechasOn = false;
  }
  cambiarFiltro() {
    this.filtroSelect.open();
  }
  mostrarMdDel() {
    this.modalDel.present();
  }
  cerrarMdDe() {
    this.modalDel.dismiss();
  }
  mostrarMdHasta() {
    this.modalHasta.present();
  }
  cerrarMdHasta() {
    this.modalHasta.dismiss();
  }
  ngOnDestroy() {
    console.log('destruidoClientes');
    if (!this.subscripcion.closed) {
      this.subscripcion.unsubscribe();
    }
    // this.clienteService._refresh$.unsubscribe()
  }

  static {
    this.ctorParameters = () => [{
      type: src_app_service_facturacion_facturacion_service__WEBPACK_IMPORTED_MODULE_3__.FacturacionService
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__.ToolsService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }, {
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder
    }];
  }
  static {
    this.propDecorators = {
      filtroSelect: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['filtroSelect']
      }],
      fechaDel: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['fechaDel']
      }],
      fechaHasta: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['fechaHasta']
      }],
      modalDel: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['modalDel']
      }],
      modalHasta: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['modalHasta']
      }]
    };
  }
};
ListaFacturaComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-lista-factura',
  template: _lista_factura_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_lista_factura_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ListaFacturaComponent);


/***/ }),

/***/ 10416:
/*!**************************************************************************!*\
  !*** ./src/app/submenu/facturacion/promociones/promociones.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PromocionesComponent: () => (/* binding */ PromocionesComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _promociones_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./promociones.component.html?ngResource */ 99212);
/* harmony import */ var _promociones_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./promociones.component.scss?ngResource */ 84034);
/* harmony import */ var _promociones_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_promociones_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/tomadorPedidos/carrito.service */ 27162);
/* harmony import */ var src_app_service_tomadorPedidos_promociones_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tomadorPedidos/promociones.service */ 60610);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! swiper */ 36705);











swiper__WEBPACK_IMPORTED_MODULE_7__["default"].use([swiper__WEBPACK_IMPORTED_MODULE_7__.Navigation, swiper__WEBPACK_IMPORTED_MODULE_7__.Pagination, swiper__WEBPACK_IMPORTED_MODULE_7__.A11y, swiper__WEBPACK_IMPORTED_MODULE_7__.Zoom]);
let PromocionesComponent = class PromocionesComponent {
  constructor(promoS, toolsS, carritoS, fb) {
    this.promoS = promoS;
    this.toolsS = toolsS;
    this.carritoS = carritoS;
    this.fb = fb;
    this.arrPromo = [];
    this.arrPromoDetalle = [];
    this.arrArticulos = [];
    this.config = {
      slidesPerView: 1,
      spaceBetween: 50,
      navigation: true,
      // loop:true,
      pagination: {
        clickable: true
      },
      autoHeight: true,
      centeredSlides: true,
      centeredSlidesBounds: true,
      zoom: {
        maxRatio: 10
      }
    };
    this.limite = src_environments_environment__WEBPACK_IMPORTED_MODULE_6__.environment.limitePromocioes;
    this.inicio = 0;
    this.ionInfi = src_environments_environment__WEBPACK_IMPORTED_MODULE_6__.environment.limitePromocioes;
    this.texto = '';
    this.filtrarDb = true;
    this.arrFiltro = [];
    this.tabDiferente = true;
    this.estadoRecargar = false;
    this.sliederArr = [];
    this.subscricion = null;
    this.buscarArticulos = form => {
      this.texto = form.value.buscar;
      this.arrArticulos = this.arrFiltro;
      this.arrArticulos = this.arrArticulos.filter(articulo => {
        return articulo.nombre.toUpperCase().includes(this.texto.toUpperCase());
      });
    };
  }
  ngOnInit() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.buscarForm = _this.fb.group({
        buscar: ['', []]
      });
      let idLoading;
      idLoading = yield _this.toolsS.mostrarCargando('Buscando Promociones');
      yield _this.obtenerPromociones();
      yield _this.toolsS.ocultarCargando(idLoading);
      _this.subscricion = _this.promoS.subject.subscribe(() => {
        console.log('refrescar promos');
        _this.obtenerArticuloPromo(_this.relistarFiltro, _this.relistarDatos, true);
      });
    })();
  }
  tabPromocion(tabPromo) {
    for (const pro of this.arrPromo) pro.activo = true;
    tabPromo.activo = false;
    for (const pro of this.arrPromoDetalle) pro.activo = true;
    this.arrPromoDetalle = [];
    if (tabPromo.tipo_promocion != 'articulo') this.arrPromoDetalle.push(...tabPromo.promocionDetalle);else {
      this.texto = '';
      this.obtenerArticuloPromo(tabPromo.tipo_promocion, tabPromo.promocionDetalle, true);
    }
  }
  tabPromocionDetalle(tabPromo) {
    let filtro = this.arrPromo.find(pr => pr.activo == false);
    for (const pro of this.arrPromoDetalle) pro.activo = true;
    tabPromo.activo = false;
    this.texto = '';
    this.obtenerArticuloPromo(filtro.tipo_promocion, [tabPromo.codigo_articulo, tabPromo.descuento], true);
  }
  obtenerPromociones() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.promoS.obtenerPromociones().then(resp => {
        for (const promo of resp) {
          for (let [key, value] of Object.entries(promo)) {
            if (typeof value == 'string' && value.endsWith('Z') && value.length == 24) {
              promo[key] = _this2.toolsS.parsearMysqlDate(value);
            }
          }
        }
        _this2.arrPromo = resp;
      }).catch(err => {
        console.log(err);
        _this2.toolsS.mostrarAlerta('error', 'error');
      });
    })();
  }
  obtenerArticuloPromo() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (filtro = '', codFiltro = [], limpiar = false) {
      let idLoading;
      idLoading = yield _this3.toolsS.mostrarCargando('Cargando Articulos');
      yield _this3.promoS.obtenerArticulosPromo(_this3.limite, _this3.inicio, _this3.texto, filtro, codFiltro).then( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resp) {
          _this3.arrFiltro = resp;
          if (_this3.arrArticulos.length == _this3.ionInfi) {
            _this3.filtrarDb = true;
          }
          _this3.relistarDatos = codFiltro;
          _this3.relistarFiltro = filtro;
          if (limpiar) _this3.arrArticulos = [];
          _this3.arrArticulos.push(...resp);
          for (const articulo of _this3.arrArticulos) {
            _this3.aplicarDescuento(articulo);
          }
          yield _this3.toolsS.ocultarCargando(idLoading);
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }()).catch( /*#__PURE__*/function () {
        var _ref2 = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (err) {
          console.log(err);
          yield _this3.toolsS.ocultarCargando(idLoading);
          yield _this3.toolsS.mostrarAlerta('error', 'error');
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }());
    }).apply(this, arguments);
  }
  recargarArticulos(event) {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.inicio = _this4.inicio + _this4.limite;
      yield _this4.obtenerArticuloPromo(_this4.relistarFiltro, _this4.relistarDatos, false).then();
      yield event.target.complete();
    })();
  }
  aplicarDescuento(articulo) {
    for (const lista of articulo.listaPrecios) {
      lista.monto = this.toolsS.redondear(lista.precioOriginal * (1 - articulo.descuentoPromo / 100));
      lista.montoMasIgv = 258;
    }
  }
  sumarCantidad(cod) {
    let value;
    let articulo = this.listaCantidad.find(item => {
      return item.nativeElement.id == cod;
    });
    let articu = this.arrArticulos.find(articulo => {
      return articulo.codigo == cod;
    });
    value = articulo.nativeElement.value;
    value++;
    articu.cantidad = value;
    articulo.nativeElement.value = value;
  }
  restarCantidad(cod) {
    let value;
    let articulo = this.listaCantidad.find(item => {
      return item.nativeElement.id == cod;
    });
    let articu = this.arrArticulos.find(articulo => {
      return articulo.codigo == cod;
    });
    value = articulo.nativeElement.value;
    if (value == 1) return;
    value--;
    articu.cantidad = value;
    articulo.nativeElement.value = value;
  }
  valorInput(event, cod) {
    let inputValor = parseInt(event.detail.value);
    if (isNaN(inputValor) || inputValor <= 0) {
      inputValor = 1;
    }
    let articu = this.arrArticulos.find(articulo => {
      return articulo.codigo == cod;
    });
    if (inputValor > articu.Stock) {
      inputValor = articu.Stock;
    }
    articu.cantidad = inputValor;
    articu.listaPrecios.forEach(precio => {
      precio.monto = this.toolsS.redondear(precio.precioOriginal) * articu.cantidad;
      precio.monto = this.toolsS.redondear(precio.monto * (1 - articu.descuentoPromo / 100));
      // precio.montoMasIgv = 25; //Agregado para pruebas
    });
  }
  //#region imagenes
  abrirImagenesModal(articulo) {
    var _this5 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this5.sliederArr = [];
      yield _this5.modalImg.present();
      let ind = 1;
      for (let [key, value] of Object.entries(articulo)) {
        if (key.includes('imagen')) {
          if (value == null) value = '';
          _this5.sliederArr.push({
            nro: ind,
            src: value,
            change: false,
            blob: null,
            name: '',
            borrar: false,
            namePrev: value
          });
          ind++;
        }
      }
    })();
  }
  cerrarModal() {
    var _this6 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this6.modalImg.dismiss();
    })();
  }
  //#endregion
  agregarCarrito(articulo, index) {
    let listaEscojida = articulo.listaPrecios.find((lista, i) => {
      return i == index;
    });
    let objArticulo = {
      ...articulo
    };
    objArticulo.listaPrecios = [{
      ...listaEscojida
    }];
    // this.carritoS.agregarCarrito(objArticulo)
    this.toolsS.mostrarAlerta(`${objArticulo.nombre} agregado al Carrito`, 'success', 1000);
    // this.carritoService.arrCarrito.push(objArticulo)
  }

  ngOnDestroy() {
    console.log('promos destroy');
    if (!this.subscricion.closed) {
      this.subscricion.unsubscribe();
    }
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_tomadorPedidos_promociones_service__WEBPACK_IMPORTED_MODULE_4__.PromocionesService
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__.ToolsService
    }, {
      type: src_app_service_tomadorPedidos_carrito_service__WEBPACK_IMPORTED_MODULE_3__.CarritoService
    }, {
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormBuilder
    }];
  }
  static {
    this.propDecorators = {
      listaCantidad: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChildren,
        args: ["listaCantidad", {
          read: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ElementRef
        }]
      }],
      modalImg: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild,
        args: ["modalImg"]
      }],
      ionRecargar: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild,
        args: ["recargar"]
      }]
    };
  }
};
PromocionesComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-promociones',
  template: _promociones_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_promociones_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], PromocionesComponent);


/***/ }),

/***/ 30368:
/*!******************************************************************!*\
  !*** ./src/app/submenu/facturacion/ver-mas/ver-mas.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerMasComponent: () => (/* binding */ VerMasComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _ver_mas_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ver-mas.component.html?ngResource */ 21012);
/* harmony import */ var _ver_mas_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ver-mas.component.scss?ngResource */ 89290);
/* harmony import */ var _ver_mas_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_ver_mas_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _googlemaps_js_api_loader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @googlemaps/js-api-loader */ 70703);
/* harmony import */ var src_app_service_tomadorPedidos_pedidos_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tomadorPedidos/pedidos.service */ 50078);








const apiKey = 'AIzaSyCrZ_hKSgj5NwR6b2LnxdR6SfBwqM0geT4';
const loader = new _googlemaps_js_api_loader__WEBPACK_IMPORTED_MODULE_3__.Loader({
  apiKey: apiKey,
  version: "weekly",
  libraries: ["places"]
});
let VerMasComponent = class VerMasComponent {
  constructor(pedidoS, router, route) {
    this.pedidoS = pedidoS;
    this.router = router;
    this.route = route;
  }
  ngOnInit() {
    var _this = this;
    this.route.params.subscribe( /*#__PURE__*/function () {
      var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (param) {
        _this.verificarRutas();
        yield _this.coords();
        _this.mapa();
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  verificarRutas() {
    if (this.pedidoS.rutaClientes.length == 0) {
      this.router.navigate(['../../pedidos'], {
        relativeTo: this.route
      });
    }
  }
  direcciones() {
    let arrFiltrado = [];
    for (const pedido of this.pedidoS.rutaClientes) {
      let existe = {};
      existe = arrFiltrado.find(pedidoF => pedidoF.ccod_cliente == pedido.ccod_cliente);
      if (existe == undefined) arrFiltrado.push(pedido);
    }
    let arrGoogle = {
      origin: {},
      destination: {},
      waypoints: [],
      travelMode: google.maps.TravelMode.DRIVING
    };
    arrFiltrado = arrFiltrado.filter(pedido => {
      if (pedido.lat == null || pedido.lng == null) return false;else return true;
    });
    arrFiltrado.forEach((pedido, ind, arr) => {
      if (ind == 0) {
        arrGoogle.origin = pedido.punto_partida;
      }
      if (ind == arr.length - 1) {
        arrGoogle.destination = {
          lat: pedido.lat,
          lng: pedido.lng
        };
      } else {
        arrGoogle.waypoints.push({
          location: {
            location: {
              lat: pedido.lat,
              lng: pedido.lng
            }
          },
          stopover: true
        });
      }
    });
    return arrGoogle;
  }
  coords() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(pos => {
          _this2.lat = pos.coords.latitude;
          _this2.lng = pos.coords.longitude;
          resolve(true);
        });
      });
    })();
  }
  mapa() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const mapRef = _this3.map.nativeElement;
      yield loader.load().then(google => {
        let Google = google.maps;
        _this3.mapaG = new Google.Map(mapRef, {
          center: {
            lat: -12.089529686701699,
            lng: -77.08427480629884
          },
          zoom: 15
        });
      });
      //  this.markador = new google.maps.Marker({
      //       position: {
      //         lat: -12.089529686701699,
      //         lng: -77.08427480629884,
      //       },
      //       map: this.mapaG,
      //       draggable:true
      //   });
      // this.markador.addListener('dragend',(e)=>{
      //   this.lat = e.latLng.lat()
      //   this.lng=e.latLng.lng()      
      //   let datos:google.maps.LatLng = e.latLng
      //   this.mapaG.panTo(datos);
      // })
      // 1 -12.089529686701699 -77.08427480629884
      // 1 -12.083151150821156 -77.08072713696869
      // 1 -12.08578091580089 -77.07386068189057
      // 1 -12.062923473603606 -77.06338933789642
      let request = _this3.direcciones();
      let direccionesRend = new google.maps.DirectionsRenderer({
        map: _this3.mapaG,
        polylineOptions: {
          strokeColor: '#7d78fb',
          strokeWeight: 7
        }
        // suppressMarkers:true
      });

      direccionesRend.addListener("directions_changed", (e, a) => {});
      _this3.direc = new google.maps.DirectionsService();
      _this3.direc.route(request, goo => {
        // let i = 0
        // for (const ruta of goo.routes[0].legs) {
        //   if (i ==0) {
        //     new google.maps.Marker({
        //         position:ruta.start_location,
        //         map: this.mapaG,
        //         label:ruta.start_address,
        //     });
        //     new google.maps.Marker({
        //       position:ruta.end_location,
        //       map: this.mapaG,
        //       label:ruta.end_address,
        //     });
        //   }else{
        //     new google.maps.Marker({
        //       position:ruta.end_location,
        //       map: this.mapaG,
        //       label:ruta.end_address,
        //     });
        //   }
        //   i++
        // }
        direccionesRend.setDirections(goo);
        const route = goo.routes[0];
        let panelRef = _this3.directionsPanel.nativeElement;
        const summaryPanel = document.getElementById("directions-panel");
        panelRef.innerHTML = "";
        // For each route, display summary information.
        for (let i = 0; i < route.legs.length; i++) {
          const routeSegment = i + 1;
          panelRef.innerHTML += "<b>Destino " + routeSegment + " :</b><br>";
          panelRef.innerHTML += route.legs[i].start_address + " a ";
          panelRef.innerHTML += route.legs[i].end_address + ' | ';
          panelRef.innerHTML += route.legs[i].duration.text + ' ' + route.legs[i].distance.text + "<br><br>";
          for (const leg of route.legs[i].steps) {
            panelRef.innerHTML += leg.instructions + `<br> (${leg.duration.text} | ${leg.distance.text})` + "<br><br>";
          }
        }
      });
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_tomadorPedidos_pedidos_service__WEBPACK_IMPORTED_MODULE_4__.PedidosService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }];
  }
  static {
    this.propDecorators = {
      map: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.ViewChild,
        args: ['map']
      }],
      directionsPanel: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.ViewChild,
        args: ['directionsPanel']
      }]
    };
  }
};
VerMasComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-ver-mas',
  template: _ver_mas_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_ver_mas_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], VerMasComponent);


/***/ }),

/***/ 58854:
/*!************************************************************************!*\
  !*** ./src/app/menu/facturacion/facturacion.component.scss?ngResource ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-menu-button {
  color: var(--ion-color-primary);
}

#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  color: #8c8c8c;
  margin: 0;
}

#container a {
  text-decoration: none;
}

.custom-bg-primary {
  background-color: #5260ff;
}

.fs-badge {
  font-size: 13px;
}

.tab-bar-custom {
  height: 45px;
  margin-bottom: 0px;
  --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));
}

.button-erp {
  --box-shadow:none;
  --ion-color-base:transparent !important;
  --border-style:none;
  --box-shadow:none;
  margin: 0px;
  --padding-start: 0px;
  --padding-end: 0px;
}

.bg-tertiary {
  background-color: #6a64ff;
}

.bg-1 {
  --color: rgb(255, 255, 255);
  --background:#6a64ff;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-1.tab-selected {
  --background:#7d78fb;
}

.bg-2 {
  --color: rgb(255, 255, 255);
  --background:#0dcaf0;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-2.tab-selected {
  --background:#50dcf8;
}

.bg-3 {
  --color: rgb(255, 255, 255);
  --background:#198754;
  --color-selected:rgb(45, 23, 23) ;
}

.bg-3.tab-selected {
  --background:#439770;
}

.bg-4 {
  --color: rgb(255, 255, 255);
  --background:#0d6efd;
}

.bg-4.tab-selected {
  --background:#408cff;
}

.menu {
  --padding-start:1px;
  --padding-end:1px;
}

.icon-custom {
  font-size: 25px;
}

.text-custom {
  --color: rgb(0, 0, 128);
  --ion-text-color-rgb: rgb(0, 0, 128);
  --color-selected: #fd821a;
}

.icon-color-erp {
  --color: rgb(0, 0, 128);
  --background: #fff;
  --box-shadow:none;
  --color-selected: #fd821a;
}

.icon-color-erp2 {
  --color: rgb(0, 0, 128);
  --background: #fff;
  --box-shadow:none;
  --color-selected: rgb(0, 0, 128);
}

.erp-color {
  --ion-color-base: rgb(0, 0, 128) ;
  color: rgb(0, 0, 128);
}

.border-color {
  border-color: rgb(0, 0, 128) !important;
}`, "",{"version":3,"sources":["webpack://./src/app/menu/facturacion/facturacion.component.scss"],"names":[],"mappings":"AAAA;EACI,+BAAA;AACJ;;AAEA;EACE,kBAAA;EACA,kBAAA;EACA,OAAA;EACA,QAAA;EACA,QAAA;EACA,2BAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;EACA,cAAA;EACA,SAAA;AACF;;AAEA;EACE,qBAAA;AACF;;AAEA;EACE,yBAAA;AACF;;AAIA;EACE,eAAA;AADF;;AAKA;EACE,YAAA;EACA,kBAAA;EACA,8HAAA;AAFF;;AAKA;EAEE,iBAAA;EACA,uCAAA;EACA,mBAAA;EACA,iBAAA;EACA,WAAA;EACA,oBAAA;EACA,kBAAA;AAHF;;AAOA;EACE,yBAAA;AAJF;;AAOA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAJF;;AAOA;EACE,oBAAA;AAJF;;AAMA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAHF;;AAMA;EACE,oBAAA;AAHF;;AAKA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAFF;;AAIA;EACE,oBAAA;AADF;;AAIA;EACE,2BAAA;EACA,oBAAA;AADF;;AAGA;EACE,oBAAA;AAAF;;AAGA;EACE,mBAAA;EACA,iBAAA;AAAF;;AAIA;EACE,eAAA;AADF;;AAIA;EACE,uBAAA;EACA,oCAAA;EACA,yBAAA;AADF;;AAIA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,yBAAA;AADF;;AAIA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,gCAAA;AADF;;AAIA;EACE,iCAAA;EACA,qBAAA;AADF;;AAGA;EACE,uCAAA;AAAF","sourcesContent":["ion-menu-button {\r\n    color: var(--ion-color-primary);\r\n  }\r\n\r\n#container {\r\n  text-align: center;\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n}\r\n\r\n#container strong {\r\n  font-size: 20px;\r\n  line-height: 26px;\r\n}\r\n\r\n#container p {\r\n  font-size: 16px;\r\n  line-height: 22px;\r\n  color: #8c8c8c;\r\n  margin: 0;\r\n}\r\n\r\n#container a {\r\n  text-decoration: none;\r\n}\r\n\r\n.custom-bg-primary{\r\n  background-color:#5260ff;\r\n}\r\n\r\n\r\n\r\n.fs-badge{\r\n  font-size: 13px;\r\n}\r\n\r\n\r\n.tab-bar-custom{\r\n  height: 45px;\r\n  margin-bottom: 0px;  \r\n  --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));;\r\n}\r\n\r\n.button-erp{\r\n  // --background : #6c757d;\r\n  --box-shadow:none;\r\n  --ion-color-base:transparent !important;\r\n  --border-style:none;\r\n  --box-shadow:none;\r\n  margin: 0px;\r\n  --padding-start: 0px;\r\n  --padding-end: 0px;\r\n}\r\n\r\n\r\n.bg-tertiary{\r\n  background-color: #6a64ff;\r\n}\r\n\r\n.bg-1{\r\n  --color: rgb(255, 255, 255);\r\n  --background :#6a64ff;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n\r\n.bg-1.tab-selected{\r\n  --background :#7d78fb;\r\n}\r\n.bg-2{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0dcaf0;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n\r\n}\r\n.bg-2.tab-selected{\r\n  --background :#50dcf8;\r\n}\r\n.bg-3{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#198754;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n.bg-3.tab-selected{\r\n  --background :#439770;\r\n}\r\n\r\n.bg-4{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0d6efd;\r\n}\r\n.bg-4.tab-selected{\r\n  --background :#408cff;\r\n}\r\n\r\n.menu{\r\n  --padding-start:1px;\r\n  --padding-end:1px;\r\n}\r\n\r\n\r\n.icon-custom{\r\n  font-size: 25px;\r\n}\r\n\r\n.text-custom{\r\n  --color: rgb(0, 0, 128);\r\n  --ion-text-color-rgb: rgb(0, 0, 128);\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp2{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: rgb(0, 0, 128);\r\n}\r\n\r\n.erp-color{\r\n  --ion-color-base: rgb(0, 0, 128) ;\r\n  color: rgb(0, 0, 128) ;\r\n}\r\n.border-color{\r\n  border-color: rgb(0, 0, 128)!important;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 91118:
/*!*************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/carrito-v2/carrito-v2.component.scss?ngResource ***!
  \*************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-thumbnail {
  width: 200px;
  height: 200px;
  margin-right: auto;
  margin-left: auto;
}

.total {
  font-size: 20px;
}

.item-total {
  --inner-padding-bottom:0px;
  --inner-padding-top:0px;
  --min-height:auto;
}

.color-border {
  border-color: grey !important;
  border-radius: 20px;
}

ion-input.custom-input {
  --padding-bottom:0px;
  --padding-top:0px;
  text-align: center;
  --border-style:none;
  font-size: 13px;
  --padding-start:0px;
}

ion-button.custom-button {
  --border-color:transparent	;
  --padding-bottom:0px;
  --padding-top:0px;
  --padding-start:0px;
  --padding-end:0px;
  --border-style:none;
  --box-shadow:0;
  font-size: 15px;
  --background: white;
  --color:black;
}

.button-footer {
  text-transform: none;
}

.custom-border {
  border-style: dotted !important;
}

.custom-border-top {
  border-style: dotted none none none !important;
}

.custom-item {
  --inner-padding-end:0px;
  --inner-padding-start:0px;
  --padding-start:0px;
}

ion-select {
  --padding-bottom:0px;
}

.titulo-produ {
  color: rgb(98, 98, 98);
  background-color: rgba(216, 216, 216, 0.672);
}

.btn-borrar {
  --padding-start:0px;
  --padding-end:0px;
  --padding-top:0px;
  --padding-bottom:0px;
}

.carta {
  box-shadow: rgba(0, 0, 0, 0.2) 0px 6px 1px -2px, rgba(0, 0, 0, 0.14) -2px -1px 2px 0px;
  border: 1px solid #cccccc;
}

.text-custom {
  --color: rgb(0, 0, 128);
  --border-color: rgb(0, 0, 128);
  --ion-text-color-rgb: rgb(0, 0, 128);
}

.checkbox-sm {
  --size: 0.7rem;
  margin-right: 0.2rem;
}

.color-azul {
  color: rgb(0, 0, 128);
}

.btn-ver-lista {
  font-size: 11px;
  text-decoration: none;
}

.btn-ver-lista:focus {
  box-shadow: none;
}

.modal_descuentos_titulos {
  font-size: 12px;
  color: rgb(0, 0, 128);
  border-color: #fd821a !important;
}

.modal_descuentos_body {
  font-size: 9px;
  border-color: #fd821a !important;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/facturacion/carrito-v2/carrito-v2.component.scss"],"names":[],"mappings":"AAAA;EAGI,YAAA;EACA,aAAA;EACA,kBAAA;EACA,iBAAA;AADJ;;AAIA;EACI,eAAA;AADJ;;AAGA;EACI,0BAAA;EACA,uBAAA;EACA,iBAAA;AAAJ;;AAGA;EACI,6BAAA;EACA,mBAAA;AAAJ;;AAGE;EACE,oBAAA;EACA,iBAAA;EACA,kBAAA;EACA,mBAAA;EACA,eAAA;EACA,mBAAA;AAAJ;;AAGE;EAEE,2BAAA;EACF,oBAAA;EACA,iBAAA;EACA,mBAAA;EACA,iBAAA;EACA,mBAAA;EACA,cAAA;EACA,eAAA;EACA,mBAAA;EACA,aAAA;AADF;;AAIA;EACI,oBAAA;AADJ;;AAIA;EACI,+BAAA;AADJ;;AAIA;EACI,8CAAA;AADJ;;AAIA;EACI,uBAAA;EACA,yBAAA;EACA,mBAAA;AADJ;;AAKA;EACI,oBAAA;AAFJ;;AAKA;EACG,sBAAA;EACA,4CAAA;AAFH;;AAKA;EACI,mBAAA;EACA,iBAAA;EACA,iBAAA;EACA,oBAAA;AAFJ;;AAKA;EACI,sFAAA;EAEA,yBAAA;AAHJ;;AAOA;EACA,uBAAA;EACA,8BAAA;EACA,oCAAA;AAJA;;AAOA;EACI,cAAA;EACA,oBAAA;AAJJ;;AAMA;EACA,qBAAA;AAHA;;AAKA;EACA,eAAA;EACA,qBAAA;AAFA;;AAIA;EACA,gBAAA;AADA;;AAGA;EACE,eAAA;EACA,qBAAA;EACA,gCAAA;AAAF;;AAEA;EACE,cAAA;EACA,gCAAA;AACF","sourcesContent":["ion-thumbnail {\r\n    // --size: 140px;\r\n    // --border-radius: 14px;\r\n    width: 200px;\r\n    height: 200px;\r\n    margin-right: auto;\r\n    margin-left: auto;\r\n}\r\n\r\n.total{\r\n    font-size: 20px;\r\n}\r\n.item-total{\r\n    --inner-padding-bottom:0px;\r\n    --inner-padding-top:0px;\r\n    --min-height:auto;\r\n}\r\n\r\n.color-border{\r\n    border-color: grey !important;\r\n    border-radius: 20px;\r\n}\r\n\r\n  ion-input.custom-input{\r\n    --padding-bottom:0px;\r\n    --padding-top:0px;\r\n    text-align: center;\r\n    --border-style\t:none;\r\n    font-size: 13px;\r\n    --padding-start:0px;\r\n}\r\n  \r\n  ion-button.custom-button{\r\n    // --border-radius:\t50%;\r\n    --border-color:transparent\t;\r\n  --padding-bottom\t:0px;\r\n  --padding-top\t:0px;\r\n  --padding-start\t:0px;\r\n  --padding-end\t:0px;\r\n  --border-style\t:none;\r\n  --box-shadow:0;\r\n  font-size: 15px;\r\n  --background: white;\r\n  --color :black;\r\n  }\r\n\r\n.button-footer{\r\n    text-transform: none;\r\n}\r\n\r\n.custom-border{\r\n    border-style: dotted !important;\r\n}\r\n\r\n.custom-border-top{\r\n    border-style: dotted none none none !important;\r\n}\r\n\r\n.custom-item{\r\n    --inner-padding-end:0px;\r\n    --inner-padding-start:0px;\r\n    --padding-start:0px;\r\n}\r\n\r\n\r\nion-select{\r\n    --padding-bottom:0px;\t\r\n}\r\n\r\n.titulo-produ{\r\n   color: rgb(98, 98, 98);\r\n   background-color: rgba(216, 216, 216, 0.672);\r\n}\r\n\r\n.btn-borrar{\r\n    --padding-start:0px;\r\n    --padding-end:0px;\r\n    --padding-top:0px;\r\n    --padding-bottom:0px;\r\n}\r\n\r\n.carta{\r\n    box-shadow: rgb(0 0 0 / 20%) 0px 6px 1px -2px, \r\n                rgb(0 0 0 / 14%) -2px -1px 2px 0px;\r\n    border: 1px solid #cccccc;\r\n  }\r\n\r\n\r\n.text-custom{\r\n--color: rgb(0, 0, 128);\r\n--border-color\t: rgb(0, 0, 128);\r\n--ion-text-color-rgb: rgb(0, 0, 128);\r\n}\r\n\r\n.checkbox-sm{    \r\n    --size: 0.7rem;\r\n    margin-right: 0.2rem;\r\n}\r\n.color-azul{\r\ncolor: rgb(0, 0, 128);\r\n}\r\n.btn-ver-lista{\r\nfont-size: 11px; \r\ntext-decoration: none;\r\n}\r\n.btn-ver-lista:focus{\r\nbox-shadow:none;\r\n}\r\n.modal_descuentos_titulos{\r\n  font-size: 12px;\r\n  color:rgb(0, 0, 128);\r\n  border-color: #fd821a!important;\r\n}\r\n.modal_descuentos_body{\r\n  font-size: 9px;\r\n  border-color: #fd821a!important;\r\n}\r\n.modal_descuentos_titulos .border{\r\n  // border-color: #fd821a!important;\r\n}\r\n.modal_descuentos_body .border{\r\n  // border-color: #fd821a!important;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 74586:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/facturacion/factura/factura.component.scss?ngResource ***!
  \*******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.input-custom {
  margin: 0px;
}

.card-item-header {
  --min-height:48px;
  --padding-start: 8px;
  --inner-padding-end: 8px;
  --inner-border-width: 0 0 2px 0;
  --highlight-height: 2px;
  --inner-padding-top: 0px;
  --inner-padding-bottom: 25px;
}

.header-pedido {
  --min-height:20px;
}

.pdf-bd-header {
  border-style: solid;
  border-width: thin;
  border-width: 0.1px;
  border-color: rgba(0, 0, 0, 0.004);
}

.pdf-header-fs {
  font-size: 12px;
  line-height: 1.2;
}

.bg-color-pdf {
  background-color: #eaf4fc;
}

.pdf-border-color {
  border-color: #343a40 !important;
}

.pdf-p-left {
  padding-left: 2px;
}

.pdf-lh {
  line-height: 1;
}

.pdf-py {
  padding-top: 1px;
  padding-bottom: 2px;
}

.carta {
  box-shadow: rgba(0, 0, 0, 0.2) 0px 6px 1px -2px, rgba(0, 0, 0, 0.14) -2px -1px 2px 0px;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/facturacion/factura/factura.component.scss"],"names":[],"mappings":"AAEA;EACI,WAAA;AADJ;;AAIA;EACI,iBAAA;EACA,oBAAA;EACA,wBAAA;EACA,+BAAA;EACA,uBAAA;EACA,wBAAA;EACA,4BAAA;AADJ;;AAKA;EACC,iBAAA;AAFD;;AAMA;EACI,mBAAA;EACA,kBAAA;EACA,mBAAA;EACA,kCAAA;AAHJ;;AAOA;EACI,eAAA;EACA,gBAAA;AAJJ;;AAOA;EACI,yBAAA;AAJJ;;AAOA;EACI,gCAAA;AAJJ;;AAOA;EACI,iBAAA;AAJJ;;AAMA;EACI,cAAA;AAHJ;;AAKA;EACI,gBAAA;EACA,mBAAA;AAFJ;;AAKA;EACI,sFAAA;AAFJ","sourcesContent":["\r\n\r\n.input-custom{\r\n    margin: 0px;\r\n}\r\n\r\n.card-item-header{\r\n    --min-height:48px;\r\n    --padding-start: 8px;\r\n    --inner-padding-end: 8px;\r\n    --inner-border-width: 0 0 2px 0;\r\n    --highlight-height: 2px;\r\n    --inner-padding-top: 0px;\r\n    --inner-padding-bottom: 25px;\r\n}\r\n//------------------------pdf------------------------\r\n\r\n.header-pedido{\r\n --min-height:20px;\r\n}\r\n\r\n\r\n.pdf-bd-header{\r\n    border-style: solid;\r\n    border-width: thin;\r\n    border-width: 0.1px; \r\n    border-color: rgba(0, 0, 0, 0.004);\r\n\r\n}\r\n\r\n.pdf-header-fs{\r\n    font-size: 12px;\r\n    line-height: 1.2;\r\n}\r\n\r\n.bg-color-pdf{\r\n    background-color: #eaf4fc;\r\n}\r\n\r\n.pdf-border-color{\r\n    border-color: #343a40 !important;\r\n}\r\n\r\n.pdf-p-left{\r\n    padding-left: 2px;\r\n}\r\n.pdf-lh{\r\n    line-height: 1;\r\n}\r\n.pdf-py{\r\n    padding-top: 1px;\r\n    padding-bottom: 2px;\r\n}\r\n\r\n.carta{\r\n    box-shadow: rgb(0 0 0 / 20%) 0px 6px 1px -2px, \r\n                rgb(0 0 0 / 14%) -2px -1px 2px 0px;\r\n  }\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 59362:
/*!*******************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/lista-factura/lista-factura.component.scss?ngResource ***!
  \*******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.color-custom {
  color: #2e6e9e;
}

.bg-custom {
  background-color: #dfeffc;
}

.border-custom {
  border-color: #c5dbec;
}

.bg-row-first {
  border: 1px solid #fad42e;
  background: #fbec88;
  color: #363636;
}

.carta {
  box-shadow: rgba(0, 0, 0, 0.2) 0px 6px 1px -2px, rgba(0, 0, 0, 0.14) -2px -1px 2px 0px;
}

/*#region Fitlro*/
.input-col {
  border-radius: 30px;
  --inner-padding-end:0px !important;
  --min-height:30px;
}

.input-buscar {
  --padding-bottom:0px;
  --padding-top:0px;
  --padding-end:0px;
  --padding-start:0px;
  --inner-padding-end:0px !important;
}

.btn-buscar {
  --background: transparent;
  --color: grey;
  --box-shadow:none;
}

.btn-filtrar {
  --border-color: #fd821a;
  --background: white;
  text-transform: none;
  --color: grey;
  --padding-start:4px;
  --padding-end:4px;
  --inner-padding-end:0px;
}

.col-bg {
  background-color: #fd821a;
  --background:#fd821a !important;
}

.ion-valid {
  --highlight-color-valid:transparent;
}

.btn-fecha {
  --background:white ;
  --color: grey;
}

/*#endregion Filtro*/
/*#region Modal*/
ion-modal#example-modal {
  --width: fit-content;
  --min-width: 250px;
  --height: fit-content;
  --border-radius: 6px;
  --box-shadow: 0 28px 48px rgba(0, 0, 0, 0.4);
}

ion-modal#example-modal h1 {
  margin: 20px 20px 10px 20px;
}

ion-modal#example-modal ion-icon {
  margin-right: 6px;
  width: 48px;
  height: 48px;
  padding: 4px 0;
  color: #aaaaaa;
}

ion-modal#example-modal .wrapper {
  margin-bottom: 10px;
}

/*#endregion */`, "",{"version":3,"sources":["webpack://./src/app/submenu/facturacion/lista-factura/lista-factura.component.scss"],"names":[],"mappings":"AACA;EACI,cAAA;AAAJ;;AAGA;EACI,yBAAA;AAAJ;;AAIA;EACI,qBAAA;AADJ;;AAIA;EACI,yBAAA;EACA,mBAAA;EACA,cAAA;AADJ;;AAIA;EACI,sFAAA;AADJ;;AAMA,iBAAA;AACA;EACI,mBAAA;EACA,kCAAA;EACA,iBAAA;AAHJ;;AAKA;EACI,oBAAA;EACA,iBAAA;EACA,iBAAA;EACA,mBAAA;EACA,kCAAA;AAFJ;;AAIA;EACI,yBAAA;EACA,aAAA;EACA,iBAAA;AADJ;;AAGA;EACI,uBAAA;EACA,mBAAA;EACA,oBAAA;EACA,aAAA;EACA,mBAAA;EACA,iBAAA;EACA,uBAAA;AAAJ;;AAEA;EACI,yBAAA;EACA,+BAAA;AACJ;;AAEA;EACI,mCAAA;AACJ;;AAEA;EACI,mBAAA;EACA,aAAA;AACJ;;AAIA,oBAAA;AAIA,gBAAA;AAEA;EACI,oBAAA;EACA,kBAAA;EACA,qBAAA;EACA,oBAAA;EACA,4CAAA;AALJ;;AAQE;EACE,2BAAA;AALJ;;AAQE;EACE,iBAAA;EAEA,WAAA;EACA,YAAA;EAEA,cAAA;EAEA,cAAA;AARJ;;AAWE;EACE,mBAAA;AARJ;;AAWA,cAAA","sourcesContent":["\r\n.color-custom{\r\n    color: #2e6e9e;\r\n}\r\n\r\n.bg-custom{\r\n    background-color:#dfeffc;\r\n\r\n}\r\n\r\n.border-custom{\r\n    border-color:#c5dbec;\r\n}    \r\n\r\n.bg-row-first{\r\n    border: 1px solid #fad42e;\r\n    background: #fbec88;\r\n    color: #363636;\r\n}\r\n\r\n.carta{\r\n    box-shadow: rgb(0 0 0 / 20%) 0px 6px 1px -2px, \r\n                rgb(0 0 0 / 14%) -2px -1px 2px 0px;\r\n}\r\n\r\n\r\n/*#region Fitlro*/\r\n.input-col{\r\n    border-radius: 30px;\r\n    --inner-padding-end:0px !important;\r\n    --min-height:30px;\r\n}\r\n.input-buscar{\r\n    --padding-bottom\t:0px;\r\n    --padding-top\t:0px;\r\n    --padding-end\t:0px;\r\n    --padding-start\t:0px;\r\n    --inner-padding-end:0px !important;\r\n}\r\n.btn-buscar{\r\n    --background: transparent;\r\n    --color: grey;\r\n    --box-shadow:none;\r\n}\r\n.btn-filtrar{\r\n    --border-color: #fd821a;\r\n    --background: white;\r\n    text-transform: none;\r\n    --color: grey;\r\n    --padding-start:4px;\r\n    --padding-end:4px;\r\n    --inner-padding-end:0px;\r\n}\r\n.col-bg{\r\n    background-color: #fd821a;\r\n    --background:#fd821a !important;\r\n}\r\n\r\n.ion-valid{\r\n    --highlight-color-valid:transparent;\r\n  }\r\n\r\n.btn-fecha{\r\n    --background:white ;\r\n    --color: grey;\r\n}\r\n\r\n\r\n\r\n/*#endregion Filtro*/\r\n\r\n\r\n\r\n/*#region Modal*/\r\n\r\nion-modal#example-modal {\r\n    --width: fit-content;\r\n    --min-width: 250px;\r\n    --height: fit-content;\r\n    --border-radius: 6px;\r\n    --box-shadow: 0 28px 48px rgba(0, 0, 0, 0.4);\r\n  }\r\n  \r\n  ion-modal#example-modal h1 {\r\n    margin: 20px 20px 10px 20px;\r\n  }\r\n  \r\n  ion-modal#example-modal ion-icon {\r\n    margin-right: 6px;\r\n  \r\n    width: 48px;\r\n    height: 48px;\r\n  \r\n    padding: 4px 0;\r\n  \r\n    color: #aaaaaa;\r\n  }\r\n  \r\n  ion-modal#example-modal .wrapper {\r\n    margin-bottom: 10px;\r\n  }\r\n\r\n/*#endregion */\r\n\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 84034:
/*!***************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/promociones/promociones.component.scss?ngResource ***!
  \***************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `cdk-virtual-scroll-viewport {
  height: 100%;
  width: 100%;
}

ion-input.custom-input {
  --padding-bottom:0px;
  --padding-top:0px;
  text-align: center;
  --border-style:none;
  font-size: 17px;
  --padding-start:0px;
}

ion-button.custom-button {
  --border-color:transparent	;
  --padding-bottom:0px;
  --padding-top:0px;
  --padding-start:0px;
  --padding-end:0px;
  --border-style:none;
  --box-shadow:0;
  font-size: 15px;
  --background: white;
  --color:black;
}

.btnPrecio {
  --padding-top: 0px;
  --padding-bottom: 0px;
  margin-top: 3px;
  margin-bottom: 3px;
  margin-left: 2px;
  margin-right: 2px;
  height: 26px;
  --padding-start:6px;
  --padding-end:6px;
}

.color_descuento {
  color: #44ac6d;
  margin-top: 4px;
  margin-bottom: 4px;
}

.color-border {
  border-color: grey !important;
  border-radius: 20px;
}

.contenedor {
  width: 100%;
  display: flex;
  overflow-x: auto;
}

.contenedor::-webkit-scrollbar {
  width: 0px;
  height: 0px;
}

.item {
  width: auto;
  flex-shrink: 0;
}

.chip {
  --background: #0d6efd;
  --color: #fff;
}

.chip.chip-outline {
  border-color: #adb5bd;
  background: transparent;
  color: #0d6efd;
}

.sub-chip {
  --background: #0dcaf0;
  --color: #000;
}

.sub-chip.chip-outline {
  border-color: #adb5bd;
  background: transparent;
  color: #0dcaf0;
}

.col-bg {
  background-color: #fd821a;
  --background:#fd821a !important;
}

.input-col {
  border-radius: 30px;
  --inner-padding-end:0px !important;
  --min-height:30px;
}

.input-buscar {
  --padding-bottom:0px;
  --padding-top:0px;
  --padding-end:0px;
  --padding-start:0px;
  --inner-padding-end:0px !important;
}

.ion-valid {
  --highlight-color-valid:transparent;
}

.btn-buscar {
  --background: transparent;
  --color: grey;
  --box-shadow:none;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/facturacion/promociones/promociones.component.scss"],"names":[],"mappings":"AAAA;EACI,YAAA;EACA,WAAA;AACJ;;AAEA;EACI,oBAAA;EACA,iBAAA;EACA,kBAAA;EACA,mBAAA;EACA,eAAA;EACA,mBAAA;AACJ;;AAEA;EAEI,2BAAA;EACA,oBAAA;EACA,iBAAA;EACA,mBAAA;EACA,iBAAA;EACA,mBAAA;EACA,cAAA;EACA,eAAA;EACA,mBAAA;EACA,aAAA;AAAJ;;AAEA;EACI,kBAAA;EACA,qBAAA;EACA,eAAA;EACA,kBAAA;EACA,gBAAA;EACA,iBAAA;EACA,YAAA;EACA,mBAAA;EACA,iBAAA;AACJ;;AACA;EACI,cAAA;EACA,eAAA;EACA,kBAAA;AAEJ;;AACA;EACI,6BAAA;EACA,mBAAA;AAEJ;;AACA;EACI,WAAA;EACA,aAAA;EACA,gBAAA;AAEJ;;AACA;EACI,UAAA;EACA,WAAA;AAEJ;;AACA;EACI,WAAA;EACA,cAAA;AAEJ;;AACA;EACI,qBAAA;EACA,aAAA;AAEJ;;AACA;EACI,qBAAA;EACA,uBAAA;EACA,cAAA;AAEJ;;AACA;EACI,qBAAA;EACA,aAAA;AAEJ;;AAAA;EACI,qBAAA;EACA,uBAAA;EACA,cAAA;AAGJ;;AAEA;EACI,yBAAA;EACA,+BAAA;AACJ;;AAEA;EACI,mBAAA;EACA,kCAAA;EACA,iBAAA;AACJ;;AAEA;EACI,oBAAA;EACA,iBAAA;EACA,iBAAA;EACA,mBAAA;EACA,kCAAA;AACJ;;AAEA;EACI,mCAAA;AACJ;;AAEA;EACI,yBAAA;EACA,aAAA;EACA,iBAAA;AACJ","sourcesContent":["cdk-virtual-scroll-viewport {\r\n    height: 100%;\r\n    width: 100%;\r\n}\r\n\r\nion-input.custom-input{\r\n    --padding-bottom:0px;\r\n    --padding-top:0px;\r\n    text-align: center;\r\n    --border-style\t:none;\r\n    font-size: 17px;\r\n    --padding-start:0px;\r\n}\r\n  \r\nion-button.custom-button{\r\n    // --border-radius:\t50%;\r\n    --border-color:transparent\t;\r\n    --padding-bottom\t:0px;\r\n    --padding-top\t:0px;\r\n    --padding-start\t:0px;\r\n    --padding-end\t:0px;\r\n    --border-style\t:none;\r\n    --box-shadow:0;\r\n    font-size: 15px;\r\n    --background: white;\r\n    --color :black;\r\n}\r\n.btnPrecio{\r\n    --padding-top: 0px;\r\n    --padding-bottom: 0px;\r\n    margin-top:3px ;\r\n    margin-bottom:3px ;\r\n    margin-left:2px ;\r\n    margin-right:2px ;\r\n    height:26px;\r\n    --padding-start:6px;\r\n    --padding-end:6px;\r\n}\r\n.color_descuento{\r\n    color: #44ac6d;\r\n    margin-top: 4px;\r\n    margin-bottom: 4px\r\n}\r\n\r\n.color-border{\r\n    border-color: grey !important;\r\n    border-radius: 20px;\r\n}\r\n\r\n.contenedor {\r\n    width: 100%;\r\n    display: flex;\r\n    overflow-x: auto;\r\n}\r\n  \r\n.contenedor::-webkit-scrollbar {\r\n    width: 0px;\r\n    height: 0px;\r\n}\r\n\r\n.item {\r\n    width: auto;\r\n    flex-shrink: 0;\r\n}\r\n\r\n.chip{\r\n    --background: #0d6efd;\r\n    --color: #fff;\r\n}\r\n\r\n.chip.chip-outline{\r\n    border-color: #adb5bd;\r\n    background: transparent;\r\n    color: #0d6efd;\r\n}\r\n\r\n.sub-chip{\r\n    --background: #0dcaf0;\r\n    --color: #000;\r\n}\r\n.sub-chip.chip-outline{\r\n    border-color: #adb5bd;\r\n    background: transparent;\r\n    color: #0dcaf0;\r\n}\r\n\r\n//Filtro\r\n\r\n.col-bg{\r\n    background-color: #fd821a;\r\n    --background:#fd821a !important;\r\n}\r\n\r\n.input-col{\r\n    border-radius: 30px;\r\n    --inner-padding-end:0px !important;\r\n    --min-height:30px;\r\n}\r\n  \r\n.input-buscar{\r\n    --padding-bottom\t:0px;\r\n    --padding-top\t:0px;\r\n    --padding-end\t:0px;\r\n    --padding-start\t:0px;\r\n    --inner-padding-end:0px !important;\r\n}\r\n\r\n.ion-valid{\r\n    --highlight-color-valid:transparent;\r\n}\r\n\r\n.btn-buscar{\r\n    --background: transparent;\r\n    --color: grey;\r\n    --box-shadow:none;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 89290:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/facturacion/ver-mas/ver-mas.component.scss?ngResource ***!
  \*******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `#map {
  height: 100%;
  width: 100%;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/facturacion/ver-mas/ver-mas.component.scss"],"names":[],"mappings":"AAAA;EACI,YAAA;EACA,WAAA;AACJ","sourcesContent":["#map {\r\n    height: 100%;\r\n    width: 100%;\r\n  }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 96014:
/*!************************************************************************!*\
  !*** ./src/app/menu/facturacion/facturacion.component.html?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<app-menu (execIrRuta)=\"irRuta()\"></app-menu>\r\n\r\n<ion-content>\r\n</ion-content>\r\n\r\n<ion-tabs id=\"main-content\">\r\n  <ion-tab-bar slot=\"top\" class=\"tab-bar-custom d-flex justify-content-between align-items-center\">\r\n    <ion-tab-button style=\"max-width: 30px;\" class=\"erp-sidebar \">\r\n      <ion-menu-toggle>\r\n        <ion-button class=\"button-erp \" class=\"icon-color-erp2\">\r\n          <ion-icon slot=\"\" name=\"menu\" class=\"icon-custom \"></ion-icon>\r\n        </ion-button>\r\n      </ion-menu-toggle>\r\n    </ion-tab-button>\r\n\r\n    <ion-tab-button tab=\"articulos\" class=\"menu text-custom col-auto\" (click)=\"eventoActualizarArticulos()\">\r\n      <ion-label class=\"textos\">Productos</ion-label>\r\n    </ion-tab-button>\r\n\r\n    <ion-tab-button tab=\"listaPrecios\" class=\"menu text-custom col-auto\">\r\n      <ion-label class=\"textos\">ListaPrecios</ion-label>\r\n    </ion-tab-button>\r\n\r\n    <ion-tab-button tab=\"clientes\" class=\"menu text-custom col-auto\">\r\n      <ion-label class=\"textos\">Clientes</ion-label>\r\n    </ion-tab-button>\r\n\r\n    <ion-tab-button tab=\"carrito\" class=\"menu icon-color-erp pe-1\" style=\"max-width: 45px;\">\r\n\r\n      <ion-badge class=\"fs-badge\" color=\"tertiary\">{{carritoService.getTotalItems()}}</ion-badge>\r\n      <ion-icon name=\"cart\" class=\"icon-custom\"></ion-icon>\r\n\r\n    </ion-tab-button>\r\n  </ion-tab-bar>\r\n</ion-tabs>";

/***/ }),

/***/ 82812:
/*!*************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/carrito-v2/carrito-v2.component.html?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-content class=\"\" >\r\n   <ion-list class=\"pt-0 \">\r\n\r\n    <div class=\"titulo-produ d-flex align-items-center px-3 py-1\">\r\n      <ion-icon name=\"briefcase\" class=\"ms-2\"></ion-icon>\r\n      <p class=\"mb-0 mx-3 \">Productos</p>\r\n      <p class=\"mb-0 ms-auto \">T/C: {{this.carritoService.tipoCambioVenta}} </p>\r\n    </div>\r\n    \r\n    <ion-card *ngFor=\"let articulo of arrayCarrito; let i =index \"  class=\"mb-2 ps-2 pe-1 carta \">\r\n      <div class=\"row d-flex align-items-center \">\r\n        <div class=\"col-11 pe-0\">\r\n          <p class=\"mb-0 pl-3 fw-bolder text-dark \">{{articulo.Nombre}}</p>\r\n        </div>\r\n        <div class=\"col-1 my-0 py-0 ps-0\" >\r\n          <ion-button  size=\"small\" fill=\"clear\" color=\"danger\" class=\"btn-borrar\"  (click)=\"borrarArticulo(i)\">\r\n            <ion-icon name=\"close\"></ion-icon>            \r\n          </ion-button>\r\n        </div>\r\n      </div>\r\n      <div class=\"row d-flex align-items-center mb-2 pe-2\">\r\n        <div class=\"col-3 pe-0\">\r\n          <ion-img [src]=\"articulo.imagen_1 | imagen:'articulos'\" ></ion-img>\r\n        </div>\r\n        <div class=\"col pe-0\">\r\n\r\n          <div  *ngIf=\"articulo.Desc3 != 0 || articulo.Desc2 != 0\">\r\n            <ion-card-title class=\"mt-0 fw-bold text-muted text-decoration-line-through textos\">\r\n              {{articulo.moneda}} {{articulo.Unit * articulo.Cantidad | number: '1.0-2'}}\r\n            </ion-card-title>\r\n            <ion-card-title class=\"mt-0 fw-bold text-danger \">\r\n              {{articulo.moneda}} {{ articulo.Importe | number: '1.0-2'}}\r\n            </ion-card-title>\r\n            \r\n            <ion-card-subtitle *ngIf=\"articulo.tipo_descuento == 'P'\" class=\"mt-0 text-primary \">\r\n              <ion-icon name=\"gift-outline\"></ion-icon>\r\n              -{{ articulo.Desc3 || articulo.Desc2 }}% \r\n            </ion-card-subtitle>\r\n            <ion-card-subtitle *ngIf=\"articulo.tipo_descuento == 'M'\" class=\"mt-0 text-primary \">\r\n              <ion-icon name=\"gift-outline\"></ion-icon>\r\n              -{{ articulo.Desc3 || articulo.Desc2 }}\r\n            </ion-card-subtitle>\r\n          </div>\r\n\r\n          <div  *ngIf=\"articulo.Desc3 == 0 && articulo.Desc2 == 0\">\r\n            <ion-card-title class=\"mt-0 fw-bold text-danger \">\r\n              {{articulo.moneda}} {{articulo.Importe | number: '1.0-2'}}\r\n            </ion-card-title>\r\n          </div>\r\n        \r\n          <div class=\"d-flex mt-2 \">\r\n            <ion-card-subtitle class=\"mt-0 text-black \">Present. :{{articulo.Unidad }}</ion-card-subtitle>\r\n          </div>\r\n      \r\n          <div class=\"d-flex mt-2\" style=\"align-items: center\">\r\n            <ion-item class=\"ion-no-padding m-0 p-0\">\r\n              <ion-checkbox  class=\"checkbox-sm my-0 py-0\"  (ionChange)=\"valorPromocion($event, articulo)\" [checked]=\"articulo.check_bonificacion\"></ion-checkbox>\r\n              <ion-label  class=\"text-black my-0 py-0\">Bonificación</ion-label>\r\n            </ion-item>\r\n          </div>\r\n          <div class=\"row mt-1\">\r\n            <div class=\"col \" *ngIf=\"articulo.articulo\" >\r\n              <button (click)=\"mostrarModalPromociones(articulo.articulo)\" type=\"button\" class=\"btn btn-link p-0 mb-0 color-azul btn-ver-lista  d-flex\">\r\n                Listas de Descuentos \r\n                <ion-icon name=\"menu\"></ion-icon>\r\n              </button>\r\n            </div>\r\n          </div>\r\n        </div>\r\n        <div class=\"col-auto d-flex  border color-border px-2 py-0 mx-1 mt-auto textos\">\r\n          <ion-button type=\"button\"  size=\"small\" class=\"custom-button iconos m-auto\" (click)=\"restarCantidad(articulo)\" >\r\n            <ion-icon name=\"remove-outline\"></ion-icon>\r\n          </ion-button>\r\n          <ion-input type=\"number\" inputmode=\"numeric\" [(ngModel)]=\"articulo.Cantidad\" class=\"custom-input text-dark\" [id]=\"i\" (ionChange)=\"valorInput(articulo)\" style=\"width: 30px; \"></ion-input>\r\n          <ion-button type=\"button\"  size=\"small\" class=\"custom-button iconos m-auto\" (click)=\"sumarCantidad(articulo)\">\r\n            <ion-icon name=\"add-outline\"></ion-icon>\r\n          </ion-button>\r\n        </div>\r\n\r\n      </div>\r\n\r\n    </ion-card>\r\n\r\n    <ion-card  *ngIf=\"clienteExiste\"   class=\"custom-border border-success \">\r\n      <ion-card-header class=\"py-1 my-0 \">\r\n        <ion-card-title class=\"titulos-grande\">Datos del Cliente</ion-card-title>\r\n        <ion-card-subtitle class=\" mb-0 textos\"><strong>Nombre:</strong> <span class=\"text-dark\"> {{objCliente.cnom_cliente }}</span>  </ion-card-subtitle>\r\n        <ion-card-subtitle class=\" my-0 textos\"><strong>N° Doc:</strong> <span class=\"text-dark\"> {{objCliente.ndoc_id}}</span>  </ion-card-subtitle>\r\n        <ion-card-subtitle class=\" my-0 textos\"><strong>Dirección:</strong> <span class=\"text-dark\"> {{objCliente.cdireccion}}</span>   </ion-card-subtitle>\r\n        <ion-card-subtitle class=\" my-0 textos\"><strong>Ubigeo:</strong> <span class=\"text-dark\"> {{objCliente.cnom_distrito}} - {{objCliente.cnom_ciudad}} - {{objCliente.cnom_departamento}}</span>   </ion-card-subtitle>\r\n        <ion-card-subtitle class=\" my-0 textos\"><strong>Zona:</strong> <span class=\"text-dark pe-1\"> {{objCliente.cnom_zona}}</span> <strong>Lista Precio:</strong> <span class=\"text-dark\"> {{objCliente.nombre_lista_precio}}</span>  </ion-card-subtitle>\r\n        <ion-card-subtitle class=\" my-0 textos\" *ngIf=\"docPendSeleccionado\" ><strong>Doc. Ref.:</strong> <span class=\"text-dark\"> {{docPendSeleccionado.Tipo_Documento == '09' ? docPendSeleccionado.Motivo_Serie +' - '+docPendSeleccionado.Numero : docPendSeleccionado.Tipo_Documento +' - '+docPendSeleccionado.Numero}}</span>   </ion-card-subtitle>\r\n        \r\n      </ion-card-header>\r\n      <ion-card-content class=\"custom-border-top border-success my-0 py-2 \">\r\n        <ion-card-subtitle class=\" my-0 textos\"><strong>Vendedor:</strong> <span class=\"text-dark\"> {{objVendedor.cnom_vendedor}}</span>   </ion-card-subtitle>\r\n\r\n      </ion-card-content>\r\n\r\n      <ion-card-content class=\"custom-border-top border-success my-0 py-2\">\r\n        <ion-card-title class=\"titulos-grande\">Datos del Comprobante</ion-card-title>\r\n\r\n      <form [formGroup]=\"facturaForm\">\r\n        <ion-list class=\"py-0\">\r\n\r\n          <div class=\"row\">\r\n            <div class=\"col-7\">\r\n              <ion-item class=\"custom-item h-auto\">\r\n                <ion-label position=\"stacked\" class=\"selects-grande\">Tipo Documento</ion-label>\r\n                <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\" formControlName=\"tipoDocumento\" (ionChange)=\"changeTipoDocumento()\">\r\n                  <ion-select-option [value]=\"tipoDocumento.ctip_doc\" *ngFor=\"let tipoDocumento of arrTipoDocumento\">{{tipoDocumento.cnom_doc}} </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n            </div>\r\n            <div class=\"col-5\">\r\n              <ion-item class=\"custom-item h-auto\">\r\n                <ion-label position=\"stacked\" class=\"selects-grande\">Serie</ion-label>\r\n                <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\" formControlName=\"serie\">\r\n                  <ion-select-option [value]=\"talonario.cnum_serie\" *ngFor=\"let talonario of arrTalonario\">{{talonario.cnum_serie}} </ion-select-option>\r\n                </ion-select>\r\n              </ion-item>\r\n            </div>\r\n          </div>\r\n          \r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Punto Partida</ion-label>\r\n            <ion-input placeholder=\"Punto Partida\"  formControlName=\"puntoPartida\" readonly></ion-input>\r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Ubigeo Partida</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\"  formControlName=\"ubigeoPartida\" [style.pointer-events]=\"'none'\">\r\n              <ion-select-option *ngFor=\"let ubigeo of arrUbigeos\" value=\"{{ubigeo.Codigo}}\" >{{ubigeo.Nombre}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n            \r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Dirección Llegada</ion-label>\r\n            <ion-input  (keyup)=\"modificarDireccion()\" placeholder=\"Dirección alternativa\"  formControlName=\"direcciones\" (dblclick)=\"eventoAbrirModal($event)\" ></ion-input>\r\n          </ion-item>\r\n\r\n          <ion-item [button]=\"true\" [detail]=\"false\" id=\"select-ubigeo\" (click)=\"abrirModalUbigeos()\" class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Ubigeo Llegada</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" formControlName=\"ubigeoLlegada\" [style.pointer-events]=\"'none'\">\r\n              <ion-select-option *ngFor=\"let ubigeo of arrUbigeos\" value=\"{{ubigeo.Codigo}}\" >{{ubigeo.Nombre}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n\r\n          <ion-modal [isOpen]=\"ubigeoOpen\"  #modal>\r\n            <ng-template>\r\n              <app-typeahead\r\n                class=\"ion-page\"\r\n                title=\"Ubigeos\"\r\n                [items]=\"arrUbigeos\"\r\n                (selectionChange)=\"ubigeoSelectionChanged($event)\"\r\n                (selectionCancel)=\"cerrarModalUbigeos()\"\r\n              ></app-typeahead>\r\n            </ng-template>\r\n          </ion-modal>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Forma de Pago</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\" formControlName=\"formaPago\" class=\"custom-select\" (ionChange)=\"formaPagoChange()\">\r\n              <ion-select-option [value]=\"forma.ccod_forpago\" *ngFor=\"let forma of carritoService.arrFormasPago\" >{{forma.cnom_forpago}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Agencia de Transporte</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\"  formControlName=\"agencias\">\r\n              <ion-select-option *ngFor=\"let agen of carritoService.arrAgencias\" [value]=\"agen.codigo\" >{{agen.nombre}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Vehiculo</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\"  formControlName=\"vehiculo\">\r\n              <ion-select-option *ngFor=\"let vehiculo of arrVehiculos\" [value]=\"vehiculo.Codigo\" >{{vehiculo.Nombre}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande\">Chofer</ion-label>\r\n            <ion-select placeholder=\"Seleccione\" interface=\"action-sheet\"  formControlName=\"chofer\">\r\n              <ion-select-option *ngFor=\"let chofer of arrChoferes\" [value]=\"chofer.Codigo\" >{{chofer.Nombre}} </ion-select-option>\r\n            </ion-select>\r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande mb-2\">Fecha de Entrega</ion-label>\r\n            <ion-datetime-button datetime=\"datetime\" class=\"textos\"></ion-datetime-button>\r\n            <ion-modal [keepContentsMounted]=\"true\" >\r\n              <ng-template >\r\n                <ion-datetime #fecha locale=\"es-ES\" id=\"datetime\" color=\"tertiary\" formControlName=\"fechaEntrega\"  ></ion-datetime>\r\n              </ng-template>\r\n            </ion-modal>          \r\n          </ion-item>\r\n\r\n          <ion-item class=\"custom-item h-auto\">\r\n            <ion-label position=\"stacked\" class=\"selects-grande mb-2\">Glosa</ion-label>\r\n            <ion-textarea  formControlName=\"glosa\"></ion-textarea>\r\n          </ion-item>\r\n\r\n        </ion-list>\r\n      </form>\r\n\r\n      <ion-button expand=\"block\" color=\"warning\" size=\"small\" (click)=\"seleccionarCliente()\">Cambiar Cliente</ion-button>\r\n\r\n      </ion-card-content>\r\n    </ion-card>\r\n  </ion-list>\r\n\r\n  <ion-card class=\"py-0 \" *ngIf=\"clienteExiste && !isSelecArticulo \" >\r\n    <ion-card-content class=\"py-2\">\r\n      <ion-button  expand=\"block\" fill=\"outline\" shape=\"round\" class=\"text-custom\" (click)=\"seleccionarArticulo()\" >\r\n        Agregar Producto\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <ion-card class=\"py-0 \" *ngIf=\"!clienteExiste\" >\r\n    <ion-card-content class=\"py-2\"   >\r\n      <ion-button  expand=\"block\" fill=\"outline\" shape=\"round\" class=\"text-custom\" (click)=\"seleccionarCliente()\">\r\n        Seleccione un Cliente\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n</ion-content>\r\n\r\n<ion-footer >\r\n  <div class=\"bg-success border border-dark text-light d-flex justify-content-between mx-2 px-3\">\r\n    <p class=\"mb-0 py-2\">Total</p>\r\n    <p class=\"mb-0 py-2\">S/ {{carritoService.montoTotalesVenta.Importe | number: '1.2-2'}}</p>\r\n  </div>\r\n  <div class=\"bg-success text-light border border-dark mx-2 \" style=\"height: 15px;\">\r\n  </div>\r\n  <ion-toolbar  class=\"footer-color border-top border-dark\">\r\n    <ion-buttons slot=\"start\">\r\n      <ion-button color=\"danger\"  fill=\"outline\" class=\"button-footer \" (click)=\"borrarTodos(true)\">\r\n        <ion-icon name=\"trash\"></ion-icon>Eliminar Todo\r\n      </ion-button>\r\n    </ion-buttons>\r\n    <ion-buttons slot=\"end\">\r\n      <!--  -->\r\n      <ion-button color=\"success\"  fill=\"outline\" class=\"button-footer \" (click)=\"generarFactura()\" \r\n      [disabled]=\"!clienteExiste\">\r\n        <ion-icon name=\"checkmark-done-sharp\"></ion-icon>\r\n        Finalizar Factura\r\n      </ion-button>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-footer>";

/***/ }),

/***/ 11508:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/facturacion/factura/factura.component.html?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n\r\n<ion-header>\r\n  <ion-toolbar class=\"header-factura\" >\r\n    <ion-buttons slot=\"start\">\r\n      <ion-back-button defaultHref=\"/facturacion/facturas\" style=\"height:10px;\"></ion-back-button>\r\n    </ion-buttons>\r\n    <ion-item class=\"\">\r\n      <ion-card-title class=\"titulos-medianos\">Factura</ion-card-title>\r\n      <ion-badge slot=\"end\" class=\"\">{{ facturaCabecera.cnum_serie +' - '+ facturaCabecera.cnum_doc }} </ion-badge>\r\n    </ion-item>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n\r\n  <ion-card class=\"py-4 carta\">\r\n    <ion-card-content class=\"py-0 textos text-black\">\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">F.Creacion</div>\r\n        <div class=\"col\">: {{facturaCabecera.dfecha_doc | date:'dd/MM/yyyy'}} </div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Entregar</div>\r\n        <div class=\"col\">: {{facturaCabecera.dfecha_entr| date:'dd/MM/yyyy'}}</div>\r\n      </div>\r\n      \r\n      <!-- <div class=\"row\">\r\n        <div class=\"col-5\">Nro.Pedido</div>\r\n        <div class=\"col\">: {{facturaCabecera.cnum_doc}} </div>\r\n      </div> -->\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Nro Doc. </div>\r\n        <div class=\"col\">: {{facturaCabecera.ccod_cliente}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Cliente</div>\r\n        <div class=\"col\">:</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\">{{facturaCabecera.cnom_cliente_v}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Direccion</div>\r\n        <div class=\"col\">:</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\">{{facturaCabecera.pto_llegada_02}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Punto Venta</div>\r\n        <div class=\"col\">:</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\">{{facturaCabecera.nombre_almacen}}</div>      \r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">VoucherPago</div>\r\n        <div class=\"col\">:</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\" (click)=\"download()\" >{{facturaCabecera.ruta_pdf}}</div>      \r\n      </div>\r\n\r\n      <div class=\"row my-2\">\r\n        <div class=\"col-5 mx-auto\">\r\n          <ion-button (click)=\"savePdf()\" expand=\"block\"  shape=\"round\" color=\"danger\">\r\n            Guia\r\n            <ion-icon slot=\"end\" src=\"./../../../../assets/iconos/png.svg\" ></ion-icon>\r\n            <!-- <ion-icon slot=\"end\" src=\"./../../../../assets/iconos/pdf.svg\" ></ion-icon> -->\r\n          </ion-button>\r\n        </div>\r\n        <div class=\"col-5 mx-auto\">\r\n          <ion-button (click)=\"upload()\" expand=\"block\"  shape=\"round\" color=\"primary\">\r\n            Subir\r\n            <ion-icon slot=\"end\" src=\"./../../../../assets/iconos/png.svg\" ></ion-icon>\r\n          </ion-button>\r\n        </div>\r\n      </div>\r\n\r\n\r\n\r\n      <div class=\"row my-2\" >\r\n        <div class=\"col table-responsive\">\r\n          <table class=\"table table-striped table-bordered\" id=\"content\" #content>\r\n            <thead>\r\n              <tr>\r\n                <th scope=\"col\" class=\"text-center p-1\">Producto</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Cant.</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Unidad</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Factor</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Precio</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">B.Calc.</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">B.Imp.</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Igv</th>\r\n                <th scope=\"col\" class=\"text-center p-1\">Importe</th>\r\n              </tr>\r\n            </thead>\r\n            <tbody>\r\n              <tr *ngFor=\"let factura of facturaDetalle;\" class=\"align-middle\">\r\n                <td class=\"text-center p-1\">{{factura.CNOM_ARTICULO}} </td>\r\n                <td class=\"text-center p-1\">{{factura.NCANTIDAD}} </td>\r\n                <td class=\"text-center p-1\">{{factura.CUNIDAD}} </td>\r\n                <td class=\"text-center p-1\">{{factura.factor}} </td>\r\n                <td class=\"text-center p-1\">{{factura.precio_original | number : '1.2-2'}} </td>\r\n                <td class=\"text-center p-1\">{{factura.base_calculada | number : '1.2-2'}} </td>\r\n                <td class=\"text-center p-1\">{{factura.NBASEIMPON | number : '1.2-2'}} </td>\r\n                <td class=\"text-center p-1\">{{factura.nigvcalc | number : '1.2-2'}} </td>\r\n                <td class=\"text-center p-1\">{{factura.NPRECIO_IMPORTE | number : '1.2-2'}} </td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </div>\r\n\r\n      \r\n\r\n      <div class=\"row\" >\r\n        <div class=\"col-auto ms-auto\">\r\n          Total : <span class=\"text-danger\">{{facturaCabecera.cmoneda}} {{totalD}}</span> \r\n        </div>\r\n      </div>\r\n\r\n    </ion-card-content>\r\n\r\n    \r\n  </ion-card>\r\n</ion-content>\r\n\r\n<div class=\"\" [hidden]=\"true\">\r\n  <div class=\"w-100 d-flex justify-content-center\" style=\" margin-top: 0px;\" >\r\n    <div id=\"pdfTable\" #pdfTable  style=\"font-size:8px; font-weight: 500; width: 568px; padding-left: 8px; padding-right: 15px; background-color: white;\" >\r\n      <div style=\"padding: 15px\">\r\n        <div class=\"row mt-2\">\r\n          <div class=\"col-4 d-flex align-items-center px-0\"> \r\n            <img src=\"./../../../../assets/empresas/{{loginS.ruc_empresa_usuario}}/small_logo.png\" alt=\"\" class=\"img-fluid\" height=\"90\">\r\n          </div>\r\n          <div class=\"col-4 border border-dark rounded bg-color-pdf ms-auto pdf-header-fs pb-0 fw-bold\" >\r\n            <p class=\"mb-0 mt-0 text-center\" > RUC :{{ loginS.ruc_empresa_usuario }}</p>\r\n            <p class=\"mt-0 text-center\" style=\"margin-bottom: 2px; margin-top: 2px;\"> GUIA REMISION</p>\r\n            <p class=\"mt-0 text-center \" style=\"margin-bottom: 3px;\"> {{ facturaCabecera.cnum_serie +' - '+facturaCabecera.cnum_doc }}</p>\r\n          </div>\r\n        </div> \r\n    \r\n        <div class=\"row mt-2 border pdf-border-color\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color \">\r\n            Pto. Venta: \r\n          </div>\r\n          <div style=\"width:160px ;\" class=\"px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.nombre_almacen}}\r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Cencos : \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.nombre_centro_costo}}\r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            T./C : \r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.tipo_cambio | number : '1.3-3'}}\r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Moneda : \r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"px-2\">\r\n            {{facturaCabecera.cmoneda}}\r\n          </div>\r\n        </div>\r\n        <div class=\"row border border-top-0 pdf-border-color\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Codigo: \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.ccod_cliente}}\r\n          </div>\r\n          <div style=\"width:45px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Fecha : \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.dfecha_doc | date:'dd/MM/yyyy'}}\r\n          </div>\r\n          <div style=\"width:55px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Fecha Ent. : \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.dfecha_entr | date:'dd/MM/yyyy'}}\r\n          </div>\r\n        </div>\r\n        <div class=\"row border border-top-0 pdf-border-color\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Nombre: \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{ facturaCabecera.cnom_cliente_v | capitalizar }}\r\n          </div>\r\n          <div style=\"width:47px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Tipo Doc : \r\n          </div>\r\n          <div style=\"width:105px ;\" class=\"px-2\">\r\n            {{ facturaCabecera.tipo_pedido | capitalizar }}\r\n          </div>\r\n        </div>\r\n        <div class=\"row border border-top-0 pdf-border-color\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Direccion: \r\n          </div>\r\n          <div  class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.lugar_entrega | capitalizar}}\r\n          </div>\r\n          <div style=\"width:47px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Doc Ref : \r\n          </div>\r\n          <div style=\"width:105px ;\" class=\"px-2 \">\r\n            {{facturaCabecera.cnum_docref}}\r\n          </div>\r\n          \r\n        </div>\r\n        <div class=\"row border border-top-0 pdf-border-color px-0\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Forma Pago: \r\n          </div>\r\n          <div  class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.nombre_forPago | capitalizar}}\r\n          </div>\r\n          <div style=\"width:50px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Vendedor : \r\n          </div>\r\n          <div class=\"col px-2 border-end pdf-border-color\">\r\n            {{facturaCabecera.nombre_vendedor | capitalizar}}\r\n          </div>\r\n          <div style=\"width:47px ;\" class=\"bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            N° Orden : \r\n          </div>\r\n          <div style=\"width:105px ;\" class=\"px-2 \">\r\n            {{facturaCabecera.n_orden}}\r\n          </div>\r\n        </div>\r\n        <div class=\"row border border-top-0 pdf-border-color\" style=\"height: 15px;\">\r\n          <div style=\"width:58px ;\" class=\" bg-color-pdf pdf-p-left pe-0 border-end pdf-border-color\">\r\n            Glosa : \r\n          </div>\r\n          <div style=\"width:100px ; height: 45px;\" class=\"px-2 \">\r\n            {{facturaCabecera.erp_glosa}}\r\n          </div>\r\n        </div>\r\n    \r\n    \r\n        <div class=\"row  border border-top-0 pdf-border-color \" style=\"height: 15px;\"> \r\n          <div style=\"width:33px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            ITEM\r\n          </div>\r\n          <div style=\"width:48px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            CANTIDAD\r\n          </div>\r\n          <div style=\"width:32px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            UND\r\n          </div>\r\n          <div style=\"width:50px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            CODIGO\r\n          </div>\r\n          <div  class=\"col bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            DESCRIPCION\r\n          </div>\r\n          <div style=\"width:48px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            MODELO\r\n          </div>\r\n          <div style=\"width:53px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0 border-end pdf-border-color\">\r\n            PRECIO\r\n          </div>\r\n          <div style=\"width:53px ;\" class=\" bg-color-pdf text-center pdf-p-left px-0\">\r\n            TOTAL\r\n          </div>\r\n        \r\n        </div>\r\n    \r\n        <div class=\"row  border border-top-0 pdf-border-color\" style=\"height: 395px;\">\r\n          <div class=\"col\">\r\n            <div class=\"row \" *ngFor=\"let factura of facturaDetalle; let ind = index\">\r\n              <div style=\"width:33px ;\" class=\" text-center pdf-p-left px-0\">\r\n              {{ind+1}}\r\n              </div>\r\n              <div style=\"width:48px ;\" class=\" text-center pdf-p-left px-0\">\r\n                {{factura.NCANTIDAD | number : '1.2-2'}}\r\n              </div>\r\n              <div style=\"width:42px ;\" class=\" text-center pdf-p-left px-0\">\r\n                {{factura.CUNIDAD}}\r\n              </div>\r\n              <div style=\"width:50px ;\" class=\"pdf-p-left px-0\">\r\n                {{factura.ccod_articulo}}\r\n              </div>\r\n              <div  class=\"col pdf-p-left px-0\">\r\n                {{factura.CNOM_ARTICULO | capitalizar }}\r\n              </div>\r\n              <div style=\"width:48px ;\" class=\" text-center pdf-p-left px-0\">\r\n                Ninguno\r\n              </div>\r\n              <div style=\"width:53px ;\" class=\" text-center pdf-p-left px-0\">\r\n                {{facturaCabecera.cmoneda}} {{factura.nprecio | number : '1.2-2'}}\r\n              </div>\r\n              <div style=\"width:53px ;\" class=\" text-center pdf-p-left px-0\">\r\n                {{facturaCabecera.cmoneda}} {{factura.NPRECIO_IMPORTE | number : '1.2-2'}}\r\n              </div>\r\n            \r\n            </div>\r\n          </div>\r\n        </div>\r\n    \r\n        <div class=\"row\">\r\n          <div class=\"col-8   me-auto\" >\r\n            <div class=\"row border border-top-0 pdf-border-color\" style=\"height:45px;\">\r\n              <div class=\"col-5 bg-color-pdf\">\r\n                Observaciones :\r\n              </div>\r\n              <div class=\"col\">\r\n                {{facturaCabecera.observacion}}\r\n              </div>\r\n            </div>\r\n          </div>\r\n          <div class=\"col-3  border border-top-0 pdf-border-color\" >\r\n              <div class=\"row border-bottom  pdf-border-color\" style=\"height: 15px;\">\r\n                <div class=\"col-6 ps-2 pe-0 bg-color-pdf border-end pdf-border-color\">\r\n                  Sub Total\r\n                </div>\r\n                <div class=\"col text-center\">\r\n                  {{facturaCabecera.cmoneda}} {{subtotal | number : '1.2-2'}}\r\n                </div>\r\n              </div>\r\n              <div class=\"row border-bottom   pdf-border-color\" style=\"height: 15px;\">\r\n                <div class=\"col-6 ps-2 pe-0 bg-color-pdf border-end pdf-border-color\">\r\n                  IGV(18%)\r\n                </div>\r\n                <div class=\"col text-center\">\r\n                  {{facturaCabecera.cmoneda}} {{totalIgv | number : '1.2-2'}}\r\n                </div>\r\n              </div>\r\n              <div class=\"row border-bottom   pdf-border-color\" style=\"height: 15px;\">\r\n                <div class=\"col-6 ps-2 pe-0 bg-color-pdf border-end pdf-border-color\">\r\n                  Descuento\r\n                </div>\r\n                <div class=\"col text-center\">\r\n                  {{facturaCabecera.cmoneda}} {{descuento | number : '1.2-2'}}\r\n                </div>\r\n              </div>\r\n              <div class=\"row \" style=\"height: 15px;\">\r\n                <div class=\"col-6 ps-2 pe-0  bg-color-pdf border-end  pdf-border-color\">\r\n                  Total\r\n                </div>\r\n                <div class=\"col text-center\">\r\n                  {{facturaCabecera.cmoneda}} {{totalD | number : '1.2-2'}}\r\n                </div>\r\n              </div>\r\n          </div>\r\n        </div>\r\n    \r\n        <div style=\"height: 135px;\"  class=\"row mt-2 d-flex justify-content-evenly align-items-center\">\r\n          <div class=\"col-2 border-top pdf-border-color text-center px-0\">\r\n            {{facturaCabecera.Usuario}}\r\n            <br>\r\n            Solicitante\r\n          </div>\r\n          <div class=\"col-2 border-top pdf-border-color text-center px-0\">\r\n            <span> {{facturaCabecera.nombre_vendedor | capitalizar}}</span>\r\n            <br>\r\n            Vendedor 1\r\n          </div>\r\n          <div class=\"col-2 border-top pdf-border-color text-center px-0\">\r\n              Vendedor\r\n              <br>\r\n              Vendedor 2\r\n          </div>\r\n        </div>\r\n    \r\n        <div class=\"row mt-0 border-top pdf-border-color fw-bold\">\r\n          <div class=\"col ps-1 pe-0\">\r\n            {{loginS.crazonsocial }}\r\n            <!-- {{loginS.crazonsocial | capitalizar}} -->\r\n            <br>\r\n            {{loginS.cdireccion}}\r\n          </div>\r\n          <div class=\"col px-0\">\r\n            {{loginS.ctelefono}}\r\n            <br>\r\n            {{loginS.cpag_web}}\r\n    \r\n          </div>\r\n          <div class=\"col text-end ps-0 pe-1\">\r\n            Pagina 1\r\n          </div>\r\n        </div>\r\n      </div>\r\n      \r\n     </div>\r\n  </div>\r\n  \r\n</div>\r\n\r\n\r\n\r\n\r\n\r\n\r\n";

/***/ }),

/***/ 79100:
/*!*******************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/lista-factura/lista-factura.component.html?ngResource ***!
  \*******************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content scrollX=\"true\">\r\n\r\n  <ion-refresher slot=\"fixed\" (ionRefresh)=\"ionRefrescar($event)\">\r\n    <ion-refresher-content></ion-refresher-content>\r\n  </ion-refresher>\r\n\r\n  <p class=\"titulos-grande text-center my-1\">Facturas</p>\r\n\r\n  <form [formGroup]=\"buscarForm\" class=\"sticky-top\" (ngSubmit)=\"filtrarPedido()\">\r\n    <ion-grid fixed class=\"p-0\">\r\n      <ion-row class=\"\">\r\n        <ion-col size=\"\" class=\"p-0 pe-0 ps-1 col-bg d-flex align-items-center \">\r\n\r\n          <ion-item *ngIf=\"fechasOn\" class=\"input-col w-100 textos-pequeño text-white\"\r\n            style=\"--ion-item-background:transparent; --padding-start:2px;\">\r\n            Del:\r\n            <ion-button type=\"button\" expand=\"block\" (click)=\"mostrarMdDel()\" class=\"btn-fecha\">\r\n              {{fechaDel.value.toString()| date:'dd/MM/yy'}}\r\n            </ion-button>\r\n            Hasta:\r\n            <ion-button type=\"button\" expand=\"block\" (click)=\"mostrarMdHasta()\" class=\"btn-fecha\">\r\n              {{fechaHasta.value.toString()| date:'dd/MM/yy'}}\r\n            </ion-button>\r\n            <ion-button type=\"button\" shape=\"round\" expand=\"block\" class=\"btn-buscar ms-auto p-0\"\r\n              (click)=\"filtrarPedido()\" style=\"--background:white;\">\r\n              <ion-icon slot=\"icon-only\" name=\"search-outline\"></ion-icon>\r\n            </ion-button>\r\n          </ion-item>\r\n\r\n          <ion-item *ngIf=\"!fechasOn\" class=\"input-col w-100\">\r\n            <ion-input placeholder=\"Buscar\" formControlName=\"buscar\" class=\"input-buscar \"></ion-input>\r\n            <ion-button type=\"button\" expand=\"block\" class=\"btn-buscar p-0\" (click)=\"filtrarPedido()\">\r\n              <ion-icon slot=\"icon-only\" name=\"search-outline\"></ion-icon>\r\n            </ion-button>\r\n          </ion-item>\r\n\r\n        </ion-col>\r\n        <ion-col size=\"auto\" class=\"p-0 pe-1 ps-0 col-bg\">\r\n          <ion-button shape=\"round\" class=\"btn-filtrar textos\" (click)=\"cambiarFiltro()\">\r\n            <ion-icon name=\"options-outline\"></ion-icon>\r\n            Filtros\r\n          </ion-button>\r\n          <ion-select #filtroSelect class=\"d-none\" (ionChange)=\"selectCambio()\" formControlName=\"filtro\">\r\n            <ion-select-option value=\"NroPedido\">Nro Pedido</ion-select-option>\r\n            <ion-select-option value=\"Aprobado\">Aprobado</ion-select-option>\r\n            <ion-select-option value=\"Atencion\">Atencion</ion-select-option>\r\n            <ion-select-option value=\"Cliente\">Cliente</ion-select-option>\r\n            <ion-select-option value=\"Fecha\">Fecha Creacion</ion-select-option>\r\n          </ion-select>\r\n        </ion-col>\r\n      </ion-row>\r\n    </ion-grid>\r\n  </form>\r\n\r\n  <ion-card class=\"py-3 px-3 carta mb-3 \" *ngFor=\"let factura of arrFacturaCabecera; let i = index;\" (click)=\"clickRow(i,factura.cnum_doc)\">\r\n    <!-- <ion-card class=\"py-3 px-3 carta mb-3 \" *ngFor=\"let factura of arrGuiaCabecera;let i = index \" [routerLink]=\"factura.cnum_doc\"> -->\r\n\r\n    <div class=\"textos d-flex justify-content-between mb-1\">\r\n      <p class=\"mb-0  \"><span class=\"badge bg-primary textos-pequeño\">{{factura.cnum_serie +' - '+ factura.cnum_doc}}</span> </p>\r\n      <p class=\"mb-0 text-danger fw-bold\">{{factura.cmoneda}} {{factura.erp_Dtotal | number:'1.0-2'}} </p>\r\n    </div>\r\n\r\n    <div class=\"text-dark textos\">\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">F.Creacion</div>\r\n        <div class=\"col \">: {{factura.dfecha_doc | date:'dd/MM/yyyy'}} </div>\r\n      </div>\r\n      <div class=\"row \">\r\n        <div class=\"col-5\">Entregar el </div>\r\n        <div class=\"col\">: {{factura.dfecha_entr | date:'dd/MM/yyyy'}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\">Nro Doc. </div>\r\n        <div class=\"col\">: {{factura.ccod_cliente}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\"> Cliente </div>\r\n        <div class=\"col\">: </div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\"> {{factura.cnom_cliente_v}}</div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-5\"> Direccion </div>\r\n        <div class=\"col\">: </div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col fw-semibold\">{{factura.pto_llegada_02}}</div>\r\n      </div>\r\n      <div class=\"row mt-1\">\r\n        <div class=\"col-5\">Atencion </div>\r\n        <div class=\"col\">:\r\n          <span\r\n            [ngClass]=\"factura.estado == 'Ingresado' ?'bg-success' : factura.estado == 'Modificado' ? 'bg-warning' : 'bg-danger' \"\r\n            class=\"badge textos-pequeño\">{{factura.estado}}</span>\r\n        </div>\r\n      </div>\r\n\r\n    </div>\r\n\r\n  </ion-card>\r\n</ion-content>\r\n\r\n<ion-modal id=\"example-modal\" #modalDel trigger=\"open-custom-dialog\" [keepContentsMounted]=\"true\">\r\n  <ng-template>\r\n    <div class=\"wrapper\">\r\n      <h1 class=\"titulos-medianos\">Escoja Del:</h1>\r\n      <ion-datetime #fechaDel locale=\"es-ES\" presentation=\"date\"></ion-datetime>\r\n    </div>\r\n  </ng-template>\r\n</ion-modal>\r\n\r\n<ion-modal id=\"example-modal\" #modalHasta trigger=\"open-custom-dialog\" [keepContentsMounted]=\"true\">\r\n  <ng-template>\r\n    <div class=\"wrapper\">\r\n      <h1 class=\"titulos-medianos\">Escoja Hasta:</h1>\r\n      <ion-datetime #fechaHasta locale=\"es-ES\" doneText=\"All set\" presentation=\"date\" cancelText=\"Never mind\">\r\n      </ion-datetime>\r\n    </div>\r\n  </ng-template>\r\n</ion-modal>";

/***/ }),

/***/ 99212:
/*!***************************************************************************************!*\
  !*** ./src/app/submenu/facturacion/promociones/promociones.component.html?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header class=\"pt-1\">\r\n  <div class=\"contenedor\">\r\n    <div class=\"item\" *ngFor=\"let promo of arrPromo; let i=index\">\r\n      <ion-chip class=\"chip\" (click)=\"tabPromocion(promo)\" [outline]=\"promo.activo\"> {{promo.descripcion_promocion}} </ion-chip>\r\n    </div>\r\n  </div>\r\n  <div class=\"contenedor\">\r\n    <div class=\"item\" *ngFor=\"let promoD of arrPromoDetalle; let i=index\">\r\n      <ion-chip class=\"sub-chip\" (click)=\"tabPromocionDetalle(promoD)\" [outline]=\"promoD.activo\"> {{promoD.nombre_articulo}} </ion-chip>\r\n    </div>\r\n  </div>\r\n  <form *ngIf=\"arrArticulos.length !=0 \" [formGroup]=\"buscarForm\" (ngSubmit)=\"buscarArticulos(buscarForm)\"  class=\"mt-1\">\r\n    <ion-grid fixed class=\"p-0\">\r\n      <ion-row class=\"\">\r\n        <ion-col size=\"\" class=\"py-1 px-1 col-bg d-flex align-items-center\">\r\n          <ion-item class=\"input-col w-100\">\r\n            <ion-input placeholder=\"Buscar\" formControlName=\"buscar\" class=\"input-buscar \"></ion-input>\r\n            <ion-button type=\"button\" expand=\"block\" (click)=\"buscarArticulos(buscarForm)\" class=\"btn-buscar p-0\" >\r\n              <ion-icon slot=\"icon-only\" name=\"search-outline\"></ion-icon>\r\n            </ion-button>\r\n          </ion-item>\r\n        </ion-col>\r\n      </ion-row>\r\n    </ion-grid>\r\n  </form>\r\n</ion-header>\r\n\r\n<ion-content scroll-y=\"false\">\r\n  <cdk-virtual-scroll-viewport *ngIf=\"arrArticulos.length>0\" itemSize=\"10\"  class=\"ion-content-scroll-host\" infi> \r\n    <ion-list class=\"mb-2\" >\r\n      <ion-card *ngFor=\"let articulo of arrArticulos \" class=\"mb-4 ps-2 pe-4 pt-3 carta\">\r\n        <div class=\"row \">\r\n          <div class=\"col-5\" (click)=\"abrirImagenesModal(articulo)\"  >\r\n            <ion-img [src]=\"articulo.imagen_1 | imagen:'articulos'\" class=\"img-thumbnail rounded \" ></ion-img>\r\n          </div>\r\n          <div class=\"col-7 d-flex flex-column\">\r\n            <div class=\"row mb-auto \">\r\n              <p class=\"mb-0 px-0 fw-bolder text-dark titulos\">{{articulo.nombre}}</p>\r\n            </div>\r\n            <div class=\"row d-flex align-items-center \">\r\n              <div class=\"col p-0 d-flex flex-column\">\r\n                <p class=\"mb-0 text-dark \">Stock:{{articulo.Stock | number: '1.1-2'}} </p>\r\n                <p class=\"my-auto text-dark\">Moneda:{{articulo.moneda}} </p>\r\n                <p class=\"my-auto text-primary  d-flex align-items-center\">     \r\n                   <ion-icon name=\"gift-outline\"></ion-icon>\r\n                   -{{articulo.descuentoPromo}}% \r\n                </p>\r\n              </div>\r\n              <div class=\"col-auto d-flex  border color-border px-2 py-0 ms-auto textos\">\r\n                <ion-button type=\"button\" (click)=\"restarCantidad(articulo.codigo)\" size=\"small\"  class=\"custom-button iconos\" >\r\n                  <ion-icon  name=\"remove-outline\"></ion-icon>                \r\n                </ion-button>\r\n                <ion-input #listaCantidad  type=\"number\" inputmode=\"numeric\" [value]=\"articulo.cantidad\" class=\" custom-input text-dark textos\" [id]=\"articulo.codigo\" (ionChange)=\"valorInput($event,articulo.codigo)\" style=\"width: 30px; \"></ion-input>\r\n                <ion-button type=\"button\" (click)=\"sumarCantidad(articulo.codigo)\" size=\"small\"   class=\"custom-button iconos\">\r\n                  <ion-icon  name=\"add-outline\"></ion-icon>                \r\n                </ion-button>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n\r\n        <div class=\"row mt-2 textos\">\r\n          <div class=\"col-auto me-auto ps-3 pe-0\">\r\n            <table class=\"table table-bordered \">\r\n              <thead>\r\n              </thead>\r\n              <tbody>\r\n                <tr  >\r\n                  <th scope=\"col\" class=\"p-1 text-center \" >U.Med</th>\r\n                  <td class=\"align-middle p-1 text-center \"*ngFor=\"let lista of articulo.listaPrecios; let i = index\">\r\n                    {{lista.unidad}}\r\n                  </td>\r\n                </tr>     \r\n                <tr>\r\n                  <th class=\"p-1 text-center \">Fact</th>\r\n                  <td class=\"align-middle text-center p-0 \"*ngFor=\"let lista of articulo.listaPrecios; let i = index\" >\r\n                    {{lista.factor}}\r\n                  </td>\r\n                </tr>\r\n                <tr>\r\n                  <th class=\"p-1 text-center \">Precio</th>\r\n                  <td class=\"align-middle text-center p-0 \"*ngFor=\"let lista of articulo.listaPrecios; let i = index\" >\r\n                    {{lista.precioOriginal |number:'1.0-2'}}\r\n                  </td>\r\n                </tr>\r\n                <tr>\r\n                  <th class=\"p-1 align-middle text-center \">Precio D.</th>\r\n                  <td class=\"p-1 align-middle text-center \" *ngFor=\"let lista of articulo.listaPrecios; let i = index\"> \r\n                    <ion-button type=\"button\" color=\"success\" (click)=\"agregarCarrito(articulo,i)\" class=\"btnPrecio \">\r\n                      {{lista.monto |number:'1.0-2'}}\r\n                    </ion-button>\r\n                  </td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </div>\r\n        </div>   \r\n      </ion-card>\r\n    </ion-list>\r\n\r\n    <ion-infinite-scroll #recargar *ngIf=\"estadoRecargar\"  (ionInfinite)=\"recargarArticulos($event)\">\r\n      <ion-infinite-scroll-content\r\n        loadingSpinner=\"bubbles\"\r\n        loadingText=\"Cargando\">\r\n      </ion-infinite-scroll-content>\r\n    </ion-infinite-scroll>\r\n  </cdk-virtual-scroll-viewport>\r\n<!-- \r\n  <div class=\"\" *ngIf=\"arrArticulos.length==0\">\r\n    <p>no se encontro articulos</p>\r\n  </div> -->\r\n\r\n  <ion-modal #modalImg  >\r\n    <ng-template>\r\n      <ion-header>\r\n        <ion-toolbar>\r\n          <ion-buttons slot=\"start\">\r\n            <ion-button (click)=\"cerrarModal()\" color=\"danger\" >\r\n              <ion-icon name=\"close-circle-outline\"></ion-icon>\r\n            </ion-button>\r\n          </ion-buttons>\r\n          <ion-title>Imagenes</ion-title>\r\n        </ion-toolbar>\r\n      </ion-header>\r\n      <ion-content class=\"ion-padding\">\r\n\r\n        <div class=\"h-100 d-flex align-items-center\" >\r\n          <swiper [config]=\"config\" >\r\n            <ng-template swiperSlide *ngFor=\"let img of sliederArr\" class=\"w-100 d-flex justify-content-center\" >\r\n              <div class=\"swiper-zoom-container\">\r\n                <img [src]=\"img.src | imagen:'articulos'\" class=\"w-auto\"/>\r\n              </div>\r\n            </ng-template>\r\n          </swiper>\r\n\r\n        </div>\r\n      </ion-content>\r\n    </ng-template>\r\n\r\n\r\n  </ion-modal>\r\n\r\n\r\n</ion-content>\r\n";

/***/ }),

/***/ 21012:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/facturacion/ver-mas/ver-mas.component.html?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n\r\n<ion-header>\r\n  <ion-toolbar>\r\n    <ion-buttons slot=\"start\">\r\n      <ion-back-button defaultHref=\"/tomadorPedidos/pedidos\"></ion-back-button>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n\r\n  <div #map id=\"map\"  class=\"\">\r\n  </div>  \r\n  <div #directionsPanel id=\"directions-panel\"></div>\r\n\r\n</ion-content>\r\n\r\n \r\n\r\n \r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_menu_facturacion_facturacion_module_ts.js.map