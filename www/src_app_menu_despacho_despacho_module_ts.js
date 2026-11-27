(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_menu_despacho_despacho_module_ts"],{

/***/ 8452:
/*!**********************************************************!*\
  !*** ./src/app/menu/despacho/despacho-routing.module.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DespachoRoutingModule: () => (/* binding */ DespachoRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_submenu_despacho_lista_despachos_lista_despachos_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/submenu/despacho/lista-despachos/lista-despachos.component */ 63638);
/* harmony import */ var _despacho_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./despacho.component */ 40674);





const routes = [{
  path: '',
  component: _despacho_component__WEBPACK_IMPORTED_MODULE_1__.DespachoComponent,
  children: [{
    path: '',
    redirectTo: 'despachos',
    pathMatch: 'full'
  }, {
    path: 'despachos',
    component: src_app_submenu_despacho_lista_despachos_lista_despachos_component__WEBPACK_IMPORTED_MODULE_0__.ListaDespachosComponent
  }, {
    path: '**',
    redirectTo: 'despachos'
  }]
}];
let DespachoRoutingModule = class DespachoRoutingModule {};
DespachoRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], DespachoRoutingModule);


/***/ }),

/***/ 40674:
/*!*****************************************************!*\
  !*** ./src/app/menu/despacho/despacho.component.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DespachoComponent: () => (/* binding */ DespachoComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _despacho_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./despacho.component.html?ngResource */ 53454);
/* harmony import */ var _despacho_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./despacho.component.scss?ngResource */ 96702);
/* harmony import */ var _despacho_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_despacho_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);





let DespachoComponent = class DespachoComponent {
  constructor(router, route) {
    this.router = router;
    this.route = route;
  }
  ngOnInit() {}
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.ActivatedRoute
    }];
  }
};
DespachoComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-despacho',
  template: _despacho_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_despacho_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DespachoComponent);


/***/ }),

/***/ 90053:
/*!**************************************************!*\
  !*** ./src/app/menu/despacho/despacho.module.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DespachoModule: () => (/* binding */ DespachoModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/layout/header/header.module */ 45046);
/* harmony import */ var _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/cdk/scrolling */ 2356);
/* harmony import */ var swiper_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! swiper/angular */ 72443);
/* harmony import */ var ngx_image_cropper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ngx-image-cropper */ 98691);
/* harmony import */ var _despacho_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./despacho-routing.module */ 8452);
/* harmony import */ var _despacho_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./despacho.component */ 40674);
/* harmony import */ var src_app_submenu_despacho_lista_despachos_lista_despachos_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/submenu/despacho/lista-despachos/lista-despachos.component */ 63638);
/* harmony import */ var src_app_submenu_despacho_modal_pedido_modal_pedido_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/submenu/despacho/modal-pedido/modal-pedido.component */ 31378);













let DespachoModule = class DespachoModule {};
DespachoModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule, _despacho_routing_module__WEBPACK_IMPORTED_MODULE_1__.DespachoRoutingModule, src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_0__.HeaderModule, _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_10__.ScrollingModule,
  // SharedModule,
  _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule, swiper_angular__WEBPACK_IMPORTED_MODULE_11__.SwiperModule, ngx_image_cropper__WEBPACK_IMPORTED_MODULE_12__.ImageCropperModule],
  declarations: [_despacho_component__WEBPACK_IMPORTED_MODULE_2__.DespachoComponent, src_app_submenu_despacho_lista_despachos_lista_despachos_component__WEBPACK_IMPORTED_MODULE_3__.ListaDespachosComponent, src_app_submenu_despacho_modal_pedido_modal_pedido_component__WEBPACK_IMPORTED_MODULE_4__.ModalPedidoComponent]
  // exports:[ClientesComponent,ClienteComponent]
})], DespachoModule);


/***/ }),

/***/ 67771:
/*!*************************************************************!*\
  !*** ./src/app/service/despacho/lista-despachos.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListaDespachosService: () => (/* binding */ ListaDespachosService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 75797);
/* harmony import */ var _login_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../login.service */ 70418);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../tools.service */ 47560);






let ListaDespachosService = class ListaDespachosService {
  constructor(http, loginService, toolsService) {
    this.http = http;
    this.loginService = loginService;
    this.toolsService = toolsService;
    this.eventFinalizarEntrega = new rxjs__WEBPACK_IMPORTED_MODULE_2__.BehaviorSubject(false);
    this.ruta = this.toolsService.obtenerUrl('urlApi');
    this.customHeaders = {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }
  listaDespachos(fechaBusqueda, documentosAtendidos) {
    const atendidos = documentosAtendidos ? 'ATENDIDO' : 'TODOS';
    return this.http.post(this.ruta + '/despacho/app/v1/documentos_consolidados', {
      codigo_empresa: this.loginService.codigo_empresa,
      fechaBusqueda: fechaBusqueda,
      atendidos: atendidos
    }, this.customHeaders);
  }
  listaDetalleDocumentoDespachos(documento_desp_punto_venta, documento_desp_motivo, documento_desp_numero, documento_motivo, documento_serie, documento_numero) {
    return this.http.post(this.ruta + '/despacho/app/v1/detalle_documentos_consolidados', {
      codigo_empresa: this.loginService.codigo_empresa,
      desp_punto_venta: documento_desp_punto_venta,
      desp_motivo: documento_desp_motivo,
      desp_numero: documento_desp_numero,
      doc_motivo: documento_motivo,
      doc_serie: documento_serie,
      doc_numero: documento_numero
    }, this.customHeaders);
  }
  entregarPedido(articulos_entregados) {
    return this.http.post(this.ruta + '/despacho/app/v1/entregar_pedido_documento', {
      codigo_empresa: this.loginService.codigo_empresa,
      articulos_entregados: articulos_entregados
    }, this.customHeaders);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient
    }, {
      type: _login_service__WEBPACK_IMPORTED_MODULE_0__.LoginService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_1__.ToolsService
    }];
  }
};
ListaDespachosService = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], ListaDespachosService);


/***/ }),

/***/ 63638:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/despacho/lista-despachos/lista-despachos.component.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListaDespachosComponent: () => (/* binding */ ListaDespachosComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _lista_despachos_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lista-despachos.component.html?ngResource */ 4562);
/* harmony import */ var _lista_despachos_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./lista-despachos.component.scss?ngResource */ 54090);
/* harmony import */ var _lista_despachos_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_lista_despachos_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_service_despacho_lista_despachos_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/despacho/lista-despachos.service */ 67771);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);
/* harmony import */ var _modal_pedido_modal_pedido_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../modal-pedido/modal-pedido.component */ 31378);









let ListaDespachosComponent = class ListaDespachosComponent {
  constructor(toolsService, modalCtrl, listaDespachosService) {
    this.toolsService = toolsService;
    this.modalCtrl = modalCtrl;
    this.listaDespachosService = listaDespachosService;
    this.fechaBusqueda = this.toolsService.fechaHoy();
    this.arrDespachos = [];
    this.idLoading = '';
    this.isAtendidos = false;
  }
  ngOnInit() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.listaDespachos();
      _this.listaDespachosService.eventFinalizarEntrega.subscribe( /*#__PURE__*/function () {
        var _ref = (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
          if (data) {
            yield _this.listaDespachos();
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    })();
  }
  listaDespachos() {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.idLoading = yield _this2.toolsService.mostrarCargando('Cargando Despachos');
      _this2.arrDespachos = [];
      return new Promise(resolve => {
        _this2.listaDespachosService.listaDespachos(_this2.fechaBusqueda, _this2.isAtendidos).subscribe(resp => {
          _this2.arrDespachos.push(...resp);
          resolve('acabo');
          _this2.toolsService.ocultarCargando(_this2.idLoading);
        }, err => {
          console.log(err);
        });
      });
    })();
  }
  setDate() {
    this.fechaBusqueda = this.toolsService.parsearFechaIso(this.fecha);
  }
  eventoAbrirModal(documento) {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this3.modalCtrl.create({
        component: _modal_pedido_modal_pedido_component__WEBPACK_IMPORTED_MODULE_5__.ModalPedidoComponent,
        componentProps: {
          documento: documento
        }
      });
      yield modal.present();
    })();
  }
  ocultarAtendidos(event) {
    var _this4 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.isAtendidos = event.target.checked;
      yield _this4.listaDespachos();
    })();
  }
  finalizarDespacho(despacho) {
    var _this5 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (despacho.despacho_atencion == 'Atendido') {} else {
        yield _this5.toolsService.confirmarAlerta('Hay despachos pendientes', 'warning').then(conf => {
          console.log(conf);
        });
      }
    })();
  }
  static {
    this.ctorParameters = () => [{
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__.ToolsService
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
    }, {
      type: src_app_service_despacho_lista_despachos_service__WEBPACK_IMPORTED_MODULE_3__.ListaDespachosService
    }];
  }
};
ListaDespachosComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-lista-despachos',
  template: _lista_despachos_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_lista_despachos_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ListaDespachosComponent);


/***/ }),

/***/ 31378:
/*!*************************************************************************!*\
  !*** ./src/app/submenu/despacho/modal-pedido/modal-pedido.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ModalPedidoComponent: () => (/* binding */ ModalPedidoComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _modal_pedido_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modal-pedido.component.html?ngResource */ 13390);
/* harmony import */ var _modal_pedido_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modal-pedido.component.scss?ngResource */ 1434);
/* harmony import */ var _modal_pedido_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_modal_pedido_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_service_despacho_lista_despachos_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/despacho/lista-despachos.service */ 67771);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);









let ModalPedidoComponent = class ModalPedidoComponent {
  constructor(fb, toolsService, modalCtrl, listaDespachosService) {
    this.fb = fb;
    this.toolsService = toolsService;
    this.modalCtrl = modalCtrl;
    this.listaDespachosService = listaDespachosService;
    // @ViewChild('filtroPuntoV') filtroPuntoV: IonSelect;
    // @ViewChild('filtroAlmacen') filtroAlmacen: IonSelect;
    // @ViewChild('filtroMoneda') filtroMoneda: IonSelect;
    this.idLoading = '';
    this.arrDetalleDocumentos = [];
  }
  ngOnInit() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.listaDetalleDespachos(_this.documento);
    })();
  }
  listaDetalleDespachos(documento) {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.idLoading = yield _this2.toolsService.mostrarCargando('Cargando Documento');
      _this2.arrDetalleDocumentos = [];
      return new Promise(resolve => {
        _this2.listaDespachosService.listaDetalleDocumentoDespachos(documento.documento_desp_punto_venta, documento.documento_desp_motivo, documento.documento_desp_numero, documento.documento_motivo, documento.documento_serie, documento.documento_numero).subscribe(resp => {
          _this2.arrDetalleDocumentos.push(...resp);
          resolve('acabo');
          _this2.toolsService.ocultarCargando(_this2.idLoading);
        }, err => {
          console.log(err);
        });
      });
    })();
  }
  seleccionarCard(arrayDetalleDocumento, index) {
    for (let i = 0; i < arrayDetalleDocumento.length; i++) {
      const element = arrayDetalleDocumento[i];
      if (index === i) {
        if (this.arrDetalleDocumentos[i].detalle_selected) {
          this.arrDetalleDocumentos[i].detalle_selected = false;
        } else {
          this.arrDetalleDocumentos[i].detalle_selected = true;
        }
      }
    }
  }
  entregarPedido() {
    var _this3 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.idLoading = yield _this3.toolsService.mostrarCargando('Entregando Pedido');
      return new Promise(resolve => {
        _this3.listaDespachosService.entregarPedido(_this3.arrDetalleDocumentos).subscribe(resp => {
          resolve('acabo');
          _this3.toolsService.ocultarCargando(_this3.idLoading);
          _this3.modalCtrl.dismiss(null, 'cancel');
          _this3.listaDespachosService.eventFinalizarEntrega.next(true);
        }, err => {
          console.log(err);
        });
      });
    })();
  }
  close() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_4__.ToolsService
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
    }, {
      type: src_app_service_despacho_lista_despachos_service__WEBPACK_IMPORTED_MODULE_3__.ListaDespachosService
    }];
  }
  static {
    this.propDecorators = {
      documento: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input
      }]
    };
  }
};
ModalPedidoComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-modal-pedido',
  template: _modal_pedido_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_modal_pedido_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ModalPedidoComponent);


/***/ }),

/***/ 96702:
/*!******************************************************************!*\
  !*** ./src/app/menu/despacho/despacho.component.scss?ngResource ***!
  \******************************************************************/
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
}`, "",{"version":3,"sources":["webpack://./src/app/menu/despacho/despacho.component.scss"],"names":[],"mappings":"AAAA;EACI,+BAAA;AACJ;;AAEA;EACE,kBAAA;EACA,kBAAA;EACA,OAAA;EACA,QAAA;EACA,QAAA;EACA,2BAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;EACA,cAAA;EACA,SAAA;AACF;;AAEA;EACE,qBAAA;AACF;;AAEA;EACE,yBAAA;AACF;;AAIA;EACE,eAAA;AADF;;AAKA;EACE,YAAA;EACA,kBAAA;EACA,8HAAA;AAFF;;AAKA;EAEE,iBAAA;EACA,uCAAA;EACA,mBAAA;EACA,iBAAA;EACA,WAAA;EACA,oBAAA;EACA,kBAAA;AAHF;;AAOA;EACE,yBAAA;AAJF;;AAOA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAJF;;AAOA;EACE,oBAAA;AAJF;;AAMA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAHF;;AAMA;EACE,oBAAA;AAHF;;AAKA;EACE,2BAAA;EACA,oBAAA;EACA,iCAAA;AAFF;;AAIA;EACE,oBAAA;AADF;;AAIA;EACE,2BAAA;EACA,oBAAA;AADF;;AAGA;EACE,oBAAA;AAAF;;AAGA;EACE,mBAAA;EACA,iBAAA;AAAF;;AAIA;EACE,eAAA;AADF;;AAIA;EACE,uBAAA;EACA,oCAAA;EACA,yBAAA;AADF;;AAIA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,yBAAA;AADF;;AAIA;EACE,uBAAA;EACA,kBAAA;EACA,iBAAA;EACA,gCAAA;AADF;;AAIA;EACE,iCAAA;EACA,qBAAA;AADF;;AAGA;EACE,uCAAA;AAAF","sourcesContent":["ion-menu-button {\r\n    color: var(--ion-color-primary);\r\n  }\r\n\r\n#container {\r\n  text-align: center;\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n}\r\n\r\n#container strong {\r\n  font-size: 20px;\r\n  line-height: 26px;\r\n}\r\n\r\n#container p {\r\n  font-size: 16px;\r\n  line-height: 22px;\r\n  color: #8c8c8c;\r\n  margin: 0;\r\n}\r\n\r\n#container a {\r\n  text-decoration: none;\r\n}\r\n\r\n.custom-bg-primary{\r\n  background-color:#5260ff;\r\n}\r\n\r\n\r\n\r\n.fs-badge{\r\n  font-size: 13px;\r\n}\r\n\r\n\r\n.tab-bar-custom{\r\n  height: 45px;\r\n  margin-bottom: 0px;  \r\n  --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));;\r\n}\r\n\r\n.button-erp{\r\n  // --background : #6c757d;\r\n  --box-shadow:none;\r\n  --ion-color-base:transparent !important;\r\n  --border-style:none;\r\n  --box-shadow:none;\r\n  margin: 0px;\r\n  --padding-start: 0px;\r\n  --padding-end: 0px;\r\n}\r\n\r\n\r\n.bg-tertiary{\r\n  background-color: #6a64ff;\r\n}\r\n\r\n.bg-1{\r\n  --color: rgb(255, 255, 255);\r\n  --background :#6a64ff;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n\r\n.bg-1.tab-selected{\r\n  --background :#7d78fb;\r\n}\r\n.bg-2{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0dcaf0;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n\r\n}\r\n.bg-2.tab-selected{\r\n  --background :#50dcf8;\r\n}\r\n.bg-3{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#198754;\r\n  --color-selected:rgb(45, 23, 23) ;\r\n}\r\n.bg-3.tab-selected{\r\n  --background :#439770;\r\n}\r\n\r\n.bg-4{\r\n  --color: rgb(255, 255, 255);\r\n  --background:#0d6efd;\r\n}\r\n.bg-4.tab-selected{\r\n  --background :#408cff;\r\n}\r\n\r\n.menu{\r\n  --padding-start:1px;\r\n  --padding-end:1px;\r\n}\r\n\r\n\r\n.icon-custom{\r\n  font-size: 25px;\r\n}\r\n\r\n.text-custom{\r\n  --color: rgb(0, 0, 128);\r\n  --ion-text-color-rgb: rgb(0, 0, 128);\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp2{\r\n  --color: rgb(0, 0, 128);\r\n  --background : #fff;\r\n  --box-shadow:none;\r\n  --color-selected: rgb(0, 0, 128);\r\n}\r\n\r\n.erp-color{\r\n  --ion-color-base: rgb(0, 0, 128) ;\r\n  color: rgb(0, 0, 128) ;\r\n}\r\n.border-color{\r\n  border-color: rgb(0, 0, 128)!important;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 54090:
/*!********************************************************************************************!*\
  !*** ./src/app/submenu/despacho/lista-despachos/lista-despachos.component.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.title {
  font-size: 15px !important;
  font-weight: bolder;
}

.title-card {
  font-weight: 500;
}

.txt-fecha-card {
  color: var(--ion-color-primary, #3880ff);
}

.txt-monto-card {
  color: var(--ion-color-danger, #eb445a) !important;
}

.row-busqueda {
  font-size: 13px;
  height: 35px;
}

.btn-ver-despachos {
  font-size: 11px !important;
}

ion-card-content {
  line-height: initial;
  font-size: 12px;
}

ion-col.content-despacho {
  height: 18px;
  padding-top: 0px;
  padding-bottom: 0px;
}

.content-despacho.red {
  color: red;
}

.content-despacho.blue {
  color: blue;
}

.content-despacho.gren {
  color: green;
}

ion-col.content-despacho.text-left {
  font-weight: bold;
}

.btn-footer {
  font-size: 10px;
  height: 28px;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/despacho/lista-despachos/lista-despachos.component.scss"],"names":[],"mappings":"AAAA;EACI,0BAAA;EACA,mBAAA;AACJ;;AAEA;EACI,gBAAA;AACJ;;AAEA;EACI,wCAAA;AACJ;;AAEA;EACI,kDAAA;AACJ;;AAEA;EACI,eAAA;EACA,YAAA;AACJ;;AAEA;EACI,0BAAA;AACJ;;AAEA;EACI,oBAAA;EACA,eAAA;AACJ;;AAEA;EACI,YAAA;EACA,gBAAA;EACA,mBAAA;AACJ;;AAEA;EACI,UAAA;AACJ;;AAEA;EACI,WAAA;AACJ;;AAEA;EACI,YAAA;AACJ;;AAEA;EACI,iBAAA;AACJ;;AAEA;EACI,eAAA;EACA,YAAA;AACJ","sourcesContent":[".title{\r\n    font-size: 15px !important;\r\n    font-weight: bolder;\r\n}\r\n\r\n.title-card{\r\n    font-weight: 500;\r\n}\r\n\r\n.txt-fecha-card{\r\n    color: var(--ion-color-primary, #3880ff);\r\n}\r\n\r\n.txt-monto-card{\r\n    color: var(--ion-color-danger, #eb445a)!important;\r\n}\r\n\r\n.row-busqueda{\r\n    font-size: 13px;\r\n    height: 35px;\r\n}\r\n\r\n.btn-ver-despachos{\r\n    font-size: 11px!important;\r\n}\r\n\r\nion-card-content {\r\n    line-height: initial;\r\n    font-size: 12px;\r\n}\r\n\r\nion-col.content-despacho {\r\n    height: 18px;\r\n    padding-top: 0px;\r\n    padding-bottom: 0px;\r\n}\r\n\r\n.content-despacho.red{\r\n    color: red;\r\n}\r\n\r\n.content-despacho.blue{\r\n    color: blue;\r\n}\r\n\r\n.content-despacho.gren{\r\n    color: green;\r\n}\r\n\r\nion-col.content-despacho.text-left {\r\n    font-weight: bold;\r\n}\r\n\r\n.btn-footer{\r\n    font-size: 10px;\r\n    height: 28px;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 1434:
/*!**************************************************************************************!*\
  !*** ./src/app/submenu/despacho/modal-pedido/modal-pedido.component.scss?ngResource ***!
  \**************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-modal.modal-default {
  --width: fit-content;
  --min-width: 350px;
  --height: fit-content;
  --border-radius: 6px;
  --box-shadow: 0 28px 48px rgba(0, 0, 0, 0.4);
}

ion-modal#example-modal h1 {
  margin: 20px 20px 10px 20px;
}

ion-modal#example-modal .wrapper {
  margin-bottom: 0px;
}

.title-documento {
  font-weight: 500;
}

.numero-documento {
  background: cornflowerblue;
  padding: 1px 4px;
  border-radius: 4px;
  color: white;
}

.header-documento {
  font-size: 12px;
  line-height: initial;
}

ion-col.content-documento {
  height: 20px;
  padding-top: 0px;
  padding-bottom: 0px;
}

.content-detalle_documento {
  font-size: 12px;
}

.font-weight-bold {
  font-weight: 600;
}

.table-font-size {
  font-size: 12px;
}

tbody tr th {
  font-weight: normal;
}

.btn-footer {
  font-size: 10px;
  height: 28px;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/despacho/modal-pedido/modal-pedido.component.scss"],"names":[],"mappings":"AAAA;EACI,oBAAA;EACA,kBAAA;EACA,qBAAA;EACA,oBAAA;EACA,4CAAA;AACJ;;AAEA;EACI,2BAAA;AACJ;;AAEA;EACI,kBAAA;AACJ;;AAEA;EACI,gBAAA;AACJ;;AAEA;EACI,0BAAA;EACA,gBAAA;EACA,kBAAA;EACA,YAAA;AACJ;;AAEA;EACI,eAAA;EACA,oBAAA;AACJ;;AAEA;EACI,YAAA;EACA,gBAAA;EACA,mBAAA;AACJ;;AAEA;EACI,eAAA;AACJ;;AAEA;EACI,gBAAA;AACJ;;AAEA;EACI,eAAA;AACJ;;AAEA;EACI,mBAAA;AACJ;;AAEA;EACI,eAAA;EACA,YAAA;AACJ","sourcesContent":["ion-modal.modal-default {\r\n    --width: fit-content;\r\n    --min-width: 350px;\r\n    --height: fit-content;\r\n    --border-radius: 6px;\r\n    --box-shadow: 0 28px 48px rgba(0, 0, 0, 0.4);\r\n}\r\n\r\nion-modal#example-modal h1 {\r\n    margin: 20px 20px 10px 20px;\r\n}\r\n\r\nion-modal#example-modal .wrapper {\r\n    margin-bottom: 0px;\r\n}\r\n\r\n.title-documento {\r\n    font-weight: 500;\r\n}\r\n\r\n.numero-documento{\r\n    background: cornflowerblue;\r\n    padding: 1px 4px;\r\n    border-radius: 4px;\r\n    color: white;\r\n}\r\n\r\n.header-documento{\r\n    font-size: 12px;\r\n    line-height: initial;\r\n}\r\n\r\nion-col.content-documento {\r\n    height: 20px;\r\n    padding-top: 0px;\r\n    padding-bottom: 0px;\r\n}\r\n\r\n.content-detalle_documento{\r\n    font-size: 12px;\r\n}\r\n\r\n.font-weight-bold{\r\n    font-weight: 600;\r\n}\r\n\r\n.table-font-size{\r\n    font-size: 12px;\r\n}\r\n\r\ntbody tr th{\r\n    font-weight: normal;\r\n}\r\n\r\n.btn-footer{\r\n    font-size: 10px;\r\n    height: 28px;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 53454:
/*!******************************************************************!*\
  !*** ./src/app/menu/despacho/despacho.component.html?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<!-- <ion-menu side=\"start\" menuId=\"tomadorPedidos\" contentId=\"tomadorPedidos\">\r\n    <ion-header>\r\n      <ion-toolbar class=\"border-bottom border-color\">\r\n        <ion-title class=\"erp-color titulos-medianos \">Tomador de Pedidos</ion-title>\r\n      </ion-toolbar>\r\n    </ion-header>\r\n    <ion-content>\r\n      <ion-list>\r\n        <ion-menu-toggle >\r\n          <ion-item  routerLink=\"/tomadorPedidos/vendedor\" class=\"textos\"  >\r\n            <ion-label>Vendedor</ion-label>\r\n            <ion-icon slot=\"start\" name=\"cash\" class=\"erp-color\" ></ion-icon>\r\n          </ion-item>\r\n        </ion-menu-toggle>\r\n        <ion-menu-toggle>\r\n          <ion-item  routerLink=\"/tomadorPedidos/pedidos\" class=\"textos \" >\r\n            Pedidos\r\n            <ion-icon slot=\"start\" name=\"receipt\"  class=\"erp-color\"></ion-icon>\r\n          </ion-item>\r\n        </ion-menu-toggle>\r\n        <ion-menu-toggle>\r\n          <ion-item   class=\"textos\" >\r\n            Ruta\r\n            <ion-icon slot=\"start\" src=\"../../../assets/iconos/truck-solid.svg\" class=\"erp-color\"></ion-icon>\r\n          </ion-item>\r\n        </ion-menu-toggle>\r\n      </ion-list>\r\n    </ion-content>\r\n  </ion-menu>\r\n   -->\r\n  \r\n  \r\n  <ion-content >\r\n  </ion-content>\r\n  \r\n  <ion-tabs id=\"tomadorPedidos\">\r\n    <ion-tab-bar slot=\"top\" class=\"tab-bar-custom d-flex justify-content-between align-items-center\" >\r\n      <ion-tab-button style=\"max-width: 30px;\"  class=\"erp-sidebar \" >\r\n        <ion-menu-toggle  menu=\"tomadorPedidos\">\r\n          <ion-button class=\"button-erp \"  class=\"icon-color-erp2\">\r\n            <ion-icon slot=\"\" name=\"menu\" class=\"icon-custom \"></ion-icon>\r\n          </ion-button>\r\n        </ion-menu-toggle>\r\n      </ion-tab-button>\r\n  \r\n      <ion-tab-button tab=\"despachos\" class=\"menu text-custom col-auto\" >\r\n        <ion-label class=\"textos\" >Despachos</ion-label>\r\n        <!-- <ion-icon name=\"clipboard\" ></ion-icon> -->\r\n      </ion-tab-button>\r\n  \r\n      <ion-tab-button tab=\"caja\" class=\"menu text-custom col-auto\" >\r\n        <ion-label class=\"textos\" >Caja</ion-label>\r\n        <!-- <ion-icon name=\"gift-outline\"></ion-icon> -->\r\n      </ion-tab-button>\r\n  \r\n      <ion-tab-button tab=\"clientes\"  class=\"menu text-custom col-auto\"  >\r\n        <ion-label class=\"textos\" >Clientes</ion-label>\r\n        <!-- <ion-icon name=\"people\"></ion-icon> -->\r\n      </ion-tab-button>\r\n\r\n      <ion-tab-button style=\"max-width: 30px;\"  class=\"erp-sidebar \" >\r\n      </ion-tab-button>\r\n      \r\n      <!-- <ion-tab-button tab=\"carrito\" class=\"menu icon-color-erp pe-1\" style=\"max-width: 45px;\"  >\r\n       \r\n        <ion-badge class=\"fs-badge\" color=\"tertiary\"></ion-badge>\r\n        <ion-icon name=\"cart\" class=\"icon-custom\"></ion-icon>\r\n        \r\n      </ion-tab-button> -->\r\n    </ion-tab-bar>\r\n  </ion-tabs>\r\n  \r\n  \r\n  ";

/***/ }),

/***/ 4562:
/*!********************************************************************************************!*\
  !*** ./src/app/submenu/despacho/lista-despachos/lista-despachos.component.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-grid> -->\r\n<ion-row class=\"ion-justify-content-center\">\r\n    <ion-col class=\"title text-center\">MIS ORDENES DE DESPACHOS</ion-col>\r\n</ion-row>\r\n<ion-row class=\"ion-justify-content-center row-busqueda\">\r\n    <ion-col>\r\n        <ion-datetime-button datetime=\"date\" class=\"mx-auto\" size=\"small\" ></ion-datetime-button>\r\n    </ion-col>\r\n    <ion-col>\r\n        <ion-button fill=\"solid\" class=\"mx-auto btn-ver-despachos\" size=\"small\" (click)=\"listaDespachos()\">\r\n            <ion-icon slot=\"start\" name=\"search\"></ion-icon>\r\n            Ver Despachos\r\n        </ion-button>\r\n    </ion-col>\r\n</ion-row>\r\n<!-- </ion-grid> -->\r\n\r\n<ion-row class=\"ion-justify-content-center row-busqueda\">\r\n    <ion-col size=\"2\" class=\"py-0\">\r\n        <ion-toggle [enableOnOffLabels]=\"true\" (ionChange)=\"ocultarAtendidos($event)\"></ion-toggle>\r\n    </ion-col>\r\n    <ion-col size=\"10\" class=\"py-0\" style=\"display: flex; align-items: center;\">\r\n        Ocultar Atendidos\r\n    </ion-col>\r\n</ion-row>\r\n\r\n<ion-modal [keepContentsMounted]=\"true\">\r\n    <ng-template>\r\n        <ion-datetime id=\"date\" presentation=\"date\" [(ngModel)]=\"fecha\" (ionChange)=\"setDate()\"></ion-datetime>\r\n    </ng-template>\r\n</ion-modal>\r\n\r\n<ion-content>\r\n    <ion-card *ngFor=\"let despacho of arrDespachos\">\r\n        <ion-card-header class=\"pt-0\">\r\n            <ion-card-title class=\"mt-1 text-center title\">-- DESPACHO {{despacho.despacho_numero}} --</ion-card-title>\r\n        </ion-card-header>\r\n        \r\n        <ion-card-content class=\"py-0\">\r\n            <ion-row class=\"ion-justify-content-center\">\r\n                <ion-col size=\"5\" class=\"py-0 text-center\">\r\n                    <ion-button fill=\"solid\" expand=\"block\" color=\"danger\" class=\"mx-auto btn-footer\" (click)=\"finalizarDespacho(despacho)\">\r\n                        <ion-icon slot=\"start\" name=\"search\"></ion-icon>\r\n                        Finalizar Despacho\r\n                    </ion-button>\r\n                </ion-col>\r\n                <ion-col size=\"2\" class=\"py-0 text-center\">\r\n                </ion-col>\r\n                <ion-col size=\"5\" class=\" py-0 text-center\">\r\n                    <ion-button fill=\"solid\" expand=\"block\" color=\"warning\" class=\"mx-auto btn-footer\">\r\n                        <ion-icon slot=\"start\" name=\"globe-outline\"></ion-icon>\r\n                        Ruta sugerida\r\n                    </ion-button>\r\n                </ion-col>\r\n            </ion-row>\r\n        </ion-card-content>\r\n        \r\n        <ion-card-content class=\"pt-0\">\r\n            <ion-card *ngFor=\"let documento of despacho.documentos_despacho; let i = index\" color=\"light\" class=\"mx-0\">\r\n                <ion-card-header class=\"pt-0 px-1 pb-1 title-card\">\r\n                    <ion-row class=\"ion-justify-content-between\">\r\n                        <ion-col class=\"text-left txt-fecha-card\">{{documento.documento_fecha_doc | date: 'dd/MM/yyyy'}}</ion-col>\r\n                        <ion-col class=\"text-end txt-monto-card\">{{documento.documento_moneda}} {{documento.documento_importe | number: '1.2'}}</ion-col>\r\n                    </ion-row>\r\n                </ion-card-header>\r\n\r\n                <ion-card-content class=\"px-1 pb-0\">\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"4\" class=\"content-despacho text-left\">{{documento.documento_nombre}}</ion-col>\r\n                        <ion-col size=\"8\" class=\"content-despacho\">: {{documento.documento_numero}}</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"4\" class=\"content-despacho text-left\">Nro. Doc.</ion-col>\r\n                        <ion-col size=\"8\" class=\"content-despacho\">: {{documento.documento_cod_cliente}}</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"4\" class=\"content-despacho text-left\">Vendedor</ion-col>\r\n                        <ion-col size=\"8\" class=\"content-despacho\">: {{documento.documento_codigo_vendedor}}</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"12\" class=\"content-despacho\">{{documento.documento_nom_cliente}}</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"12\" class=\"py-0\">{{documento.documento_punto_llegada}}</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"4\" class=\"content-despacho text-left\">Estado</ion-col>\r\n                        <ion-col size=\"8\" class=\"content-despacho\">: ACTIVO</ion-col>\r\n                    </ion-row>\r\n                    <ion-row class=\"ion-justify-content-start\">\r\n                        <ion-col size=\"4\" class=\"content-despacho text-left\">Despacho</ion-col>\r\n                        <ion-col size=\"8\" class=\"content-despacho\"\r\n                        [ngClass]=\"{\r\n                            'red': documento.documento_despacho == 'PENDIENTE',\r\n                            'blue': documento.documento_despacho == 'PROCESO',\r\n                            'gren': documento.documento_despacho == 'ATENDIDO'\r\n                        }\"\r\n                        >: {{documento.documento_despacho}}</ion-col>\r\n                    </ion-row>\r\n\r\n                </ion-card-content>\r\n                    \r\n                <ion-card-content class=\"pt-1 px-1 pb-0\">\r\n                    <ion-row class=\"ion-justify-content-center\">\r\n                        <ion-col size=\"4\" class=\"text-center\">\r\n                            <ion-button fill=\"solid\" expand=\"block\" class=\"mx-auto btn-footer btn-ver-pedido\" (click)=\"eventoAbrirModal(documento)\">\r\n                                <ion-icon slot=\"start\" name=\"search\"></ion-icon>\r\n                                Ver Pedido\r\n                            </ion-button>\r\n                        </ion-col>\r\n                        <ion-col size=\"4\" class=\"text-center\">\r\n                            <ion-button fill=\"solid\" expand=\"block\" color=\"success\" class=\"mx-auto btn-footer btn-numero\">\r\n                                <ion-icon slot=\"start\" name=\"call-outline\"></ion-icon>\r\n                                946245518\r\n                            </ion-button>\r\n                        </ion-col>\r\n                        <ion-col size=\"4\" class=\"text-center\">\r\n                            <ion-button fill=\"solid\" expand=\"block\" color=\"warning\" class=\"mx-auto btn-footer btn-ruta\">\r\n                                <ion-icon slot=\"start\" name=\"map-outline\"></ion-icon>\r\n                                Ruta\r\n                            </ion-button>\r\n                        </ion-col>\r\n                    </ion-row>\r\n                </ion-card-content>\r\n            </ion-card>\r\n        </ion-card-content>\r\n\r\n    </ion-card>\r\n</ion-content>\r\n\r\n<!-- <app-modal-pedido [isModalOpen]=\"_isOpen\" ></app-modal-pedido> -->\r\n<!-- <app-modal-pedido ></app-modal-pedido> -->";

/***/ }),

/***/ 13390:
/*!**************************************************************************************!*\
  !*** ./src/app/submenu/despacho/modal-pedido/modal-pedido.component.html?ngResource ***!
  \**************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-modal  [isOpen]=\"isModalOpen\" [canDismiss]=\"canDismiss\" id=\"example-modal\" #modal trigger=\"open-custom-dialog\"> -->\r\n    <!-- <ion-modal  id=\"example-modal\" #modal trigger=\"open-custom-dialog\"> -->\r\n    <!-- <ng-template> -->\r\n      <div class=\"wrapper\">\r\n        <ion-row class=\"ion-justify-content-between px-2 py-2 border-bottom title-documento\">\r\n            <ion-col>{{documento.documento_nombre | uppercase}} <span class=\"numero-documento\" >{{documento.documento_numero}}</span></ion-col>\r\n            <ion-col class=\"text-end\" (click)=\"close()\"><ion-icon name=\"close-outline\"></ion-icon></ion-col>\r\n        </ion-row>\r\n\r\n        <div class=\"pt-2 header-documento\">\r\n            <ion-row class=\"ion-justify-content-start px-2\">\r\n                <ion-col size=\"4\" class=\"content-documento text-left\">FECHA</ion-col>\r\n                <ion-col size=\"8\" class=\"content-documento font-weight-bold\">: {{documento.documento_fecha_doc | date: 'dd/MM/yyyy'}}</ion-col>\r\n            </ion-row>\r\n            <ion-row class=\"ion-justify-content-start px-2\">\r\n                <ion-col size=\"4\" class=\"content-documento text-left\">RUC/DNI/Otros</ion-col>\r\n                <ion-col size=\"8\" class=\"content-documento\">: {{documento.documento_cod_cliente}}</ion-col>\r\n            </ion-row>\r\n            <ion-row class=\"ion-justify-content-start px-2\">\r\n                <ion-col size=\"12\" class=\"content-documento font-weight-bold\">{{documento.documento_nom_cliente}}</ion-col>\r\n            </ion-row>\r\n            <ion-row class=\"ion-justify-content-start px-2\">\r\n                <ion-col size=\"12\" class=\"py-0\">{{documento.documento_punto_llegada}}</ion-col>\r\n            </ion-row>\r\n        </div>\r\n        <!-- [disabled]=\"true\" -->\r\n        <ion-card *ngFor=\"let dato of arrDetalleDocumentos; let i = index\" color=\"light\" class=\"\" [disabled]=\"(dato.detalle_cantidad_atendida == dato.detalle_cantidad_articulo? true : false)\" >\r\n            <ion-card-content class=\"px-1 py-1 content-detalle_documento\" (click)=\"seleccionarCard(arrDetalleDocumentos ,i)\" >\r\n                <ion-row class=\"ion-justify-content-between\">\r\n                    <ion-col class=\"text-left font-weight-bold\" style=\"height: 25px;\">Articulo</ion-col>\r\n                    <ion-col class=\"text-end\" style=\"height: 25px;\"><ion-checkbox [(ngModel)]=\"dato.detalle_selected\"></ion-checkbox></ion-col>\r\n                </ion-row>\r\n                <ion-row class=\"ion-justify-content-start\">\r\n                    <ion-col size=\"12\" class=\"text-left py-0\">{{dato.detalle_nombre_articulo}}</ion-col>\r\n                </ion-row>\r\n                <ion-row class=\"ion-justify-content-start\">\r\n                    <ion-col size=\"2\" class=\"text-left font-weight-bold pe-1\">Cantidad:</ion-col>\r\n                    <ion-col size=\"2\" class=\"\">{{dato.detalle_cantidad_articulo}}</ion-col>\r\n                    <ion-col size=\"2\" class=\"font-weight-bold\">Precio:</ion-col>\r\n                    <ion-col size=\"2\" class=\"\">{{dato.detalle_importe | number: '1.2'}}</ion-col>\r\n                    <ion-col size=\"2\" class=\"font-weight-bold\">S. Total:</ion-col>\r\n                    <ion-col size=\"2\" class=\"\">{{dato.detalle_importe | number: '1.2'}}</ion-col>\r\n                </ion-row>\r\n\r\n            </ion-card-content>\r\n                \r\n        </ion-card>\r\n\r\n        <div class=\"header-documento\">\r\n            <ion-row class=\"ion-justify-content-start px-2\">\r\n                <ion-col size=\"10\" class=\"content-documento text-end font-weight-bold\">Total a cobrar {{documento.documento_moneda}}:</ion-col>\r\n                <ion-col size=\"2\" class=\"content-documento text-end\">{{documento.documento_importe | number: '1.2'}}</ion-col>\r\n            </ion-row>\r\n        </div>\r\n\r\n        <ion-row class=\"px-2 pt-0 border-top ion-justify-content-between\">\r\n            <ion-col *ngIf=\"documento.documento_despacho != 'ATENDIDO'\">\r\n                <ion-button fill=\"solid\" color=\"primary\" class=\"mx-auto btn-footer\" (click)=\"entregarPedido()\">\r\n                    <ion-icon slot=\"start\" name=\"checkmark-outline\"></ion-icon>\r\n                    Entregar\r\n                </ion-button>\r\n            </ion-col>\r\n            <ion-col *ngIf=\"documento.documento_despacho == 'ATENDIDO'\">\r\n                <ion-button fill=\"solid\" color=\"success\" class=\"mx-auto btn-footer\">\r\n                    <ion-icon slot=\"start\" name=\"checkmark-outline\"></ion-icon>\r\n                    DESPACHADO\r\n                </ion-button>\r\n            </ion-col>\r\n            <!-- <ion-col></ion-col> -->\r\n            <ion-col class=\"text-end\">\r\n                <ion-button fill=\"solid\" color=\"danger\" class=\"mx-auto btn-footer\" (click)=\"close()\">\r\n                    <ion-icon slot=\"start\" name=\"close-circle-outline\"></ion-icon>\r\n                    Cerrar\r\n                </ion-button>\r\n            </ion-col>\r\n        </ion-row>\r\n\r\n      </div>\r\n    <!-- </ng-template> -->\r\n  <!-- </ion-modal> -->";

/***/ })

}]);
//# sourceMappingURL=src_app_menu_despacho_despacho_module_ts.js.map