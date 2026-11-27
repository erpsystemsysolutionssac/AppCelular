(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_menu_tickets_tickets_module_ts"],{

/***/ 93208:
/*!********************************************************!*\
  !*** ./src/app/menu/tickets/tickets-routing.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TicketsRoutingModule: () => (/* binding */ TicketsRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_submenu_tickets_atencionTickets_atencion_tickets_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/submenu/tickets/atencionTickets/atencion-tickets.component */ 779);
/* harmony import */ var _tickets_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tickets.component */ 13830);





const routes = [{
  path: '',
  component: _tickets_component__WEBPACK_IMPORTED_MODULE_1__.TicketsComponent,
  children: [{
    path: '',
    redirectTo: 'lector_qr',
    pathMatch: 'full'
  }, {
    path: 'lector_qr',
    component: src_app_submenu_tickets_atencionTickets_atencion_tickets_component__WEBPACK_IMPORTED_MODULE_0__.AtencionTicketsComponent
  }, {
    path: '**',
    redirectTo: 'lector_qr'
  }]
}];
let TicketsRoutingModule = class TicketsRoutingModule {};
TicketsRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], TicketsRoutingModule);


/***/ }),

/***/ 13830:
/*!***************************************************!*\
  !*** ./src/app/menu/tickets/tickets.component.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TicketsComponent: () => (/* binding */ TicketsComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _tickets_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tickets.component.html?ngResource */ 8002);
/* harmony import */ var _tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tickets.component.scss?ngResource */ 27730);
/* harmony import */ var _tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/login.service */ 70418);






let TicketsComponent = class TicketsComponent {
  constructor(router, loginService) {
    this.router = router;
    this.loginService = loginService;
    this.subscricion = null;
  }
  ngOnInit() {
    console.log('ngOnInit FacturacionComponent: ', this.loginService.getModulo());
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
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }, {
      type: src_app_service_login_service__WEBPACK_IMPORTED_MODULE_2__.LoginService
    }];
  }
};
TicketsComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-tickets',
  template: _tickets_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], TicketsComponent);


/***/ }),

/***/ 11401:
/*!************************************************!*\
  !*** ./src/app/menu/tickets/tickets.module.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TicketsModule: () => (/* binding */ TicketsModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/layout/header/header.module */ 45046);
/* harmony import */ var _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/cdk/scrolling */ 2356);
/* harmony import */ var src_app_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/shared.module */ 44179);
/* harmony import */ var swiper_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! swiper/angular */ 72443);
/* harmony import */ var ngx_image_cropper__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ngx-image-cropper */ 98691);
/* harmony import */ var src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/submenu/components/componentes.module */ 15778);
/* harmony import */ var src_app_submenu_mantenimientos_mantenimientos_modulo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/submenu/mantenimientos/mantenimientos.modulo */ 37667);
/* harmony import */ var src_app_submenu_tickets_atencionTickets_atencion_tickets_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/submenu/tickets/atencionTickets/atencion-tickets.component */ 779);
/* harmony import */ var _tickets_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./tickets-routing.module */ 93208);
/* harmony import */ var _tickets_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./tickets.component */ 13830);















let TicketsModule = class TicketsModule {};
TicketsModule = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonicModule, _tickets_routing_module__WEBPACK_IMPORTED_MODULE_5__.TicketsRoutingModule, src_app_layout_header_header_module__WEBPACK_IMPORTED_MODULE_0__.HeaderModule, _angular_cdk_scrolling__WEBPACK_IMPORTED_MODULE_12__.ScrollingModule, src_app_shared_module__WEBPACK_IMPORTED_MODULE_1__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, swiper_angular__WEBPACK_IMPORTED_MODULE_13__.SwiperModule, ngx_image_cropper__WEBPACK_IMPORTED_MODULE_14__.ImageCropperModule, src_app_submenu_components_componentes_module__WEBPACK_IMPORTED_MODULE_2__.ComponentesModule, src_app_submenu_mantenimientos_mantenimientos_modulo__WEBPACK_IMPORTED_MODULE_3__.MantenimientosModule],
  declarations: [_tickets_component__WEBPACK_IMPORTED_MODULE_6__.TicketsComponent, src_app_submenu_tickets_atencionTickets_atencion_tickets_component__WEBPACK_IMPORTED_MODULE_4__.AtencionTicketsComponent]
})], TicketsModule);


/***/ }),

/***/ 65296:
/*!****************************************************!*\
  !*** ./src/app/service/tickets/tickets.service.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TicketsService: () => (/* binding */ TicketsService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _login_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../login.service */ 70418);
/* harmony import */ var _tools_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../tools.service */ 47560);
/* harmony import */ var _global_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../global.service */ 43686);






let TicketsService = class TicketsService {
  constructor(http, loginService, toolsService, globalService) {
    this.http = http;
    this.loginService = loginService;
    this.toolsService = toolsService;
    this.globalService = globalService;
    this.rutaApi = this.toolsService.obtenerUrl('urlApi');
  }
  registrarTicket(numero_ticket) {
    return this.http.post(this.rutaApi + '/generacion_tickets/consumir_ticket/1', {
      codigo_empresa: this.loginService.codigo_empresa,
      numero_ticket: numero_ticket
    }).toPromise();
  }
  registrarTicketPrueba(numero_ticket) {
    return this.http.post(this.rutaApi + '/generacion_tickets/consumir_ticket/1', {
      codigo_empresa: this.loginService.codigo_empresa,
      numero_ticket: numero_ticket
    }).toPromise();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient
    }, {
      type: _login_service__WEBPACK_IMPORTED_MODULE_0__.LoginService
    }, {
      type: _tools_service__WEBPACK_IMPORTED_MODULE_1__.ToolsService
    }, {
      type: _global_service__WEBPACK_IMPORTED_MODULE_2__.GlobalService
    }];
  }
};
TicketsService = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], TicketsService);


/***/ }),

/***/ 779:
/*!*******************************************************************************!*\
  !*** ./src/app/submenu/tickets/atencionTickets/atencion-tickets.component.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AtencionTicketsComponent: () => (/* binding */ AtencionTicketsComponent)
/* harmony export */ });
/* harmony import */ var F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _atencion_tickets_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./atencion-tickets.component.html?ngResource */ 90721);
/* harmony import */ var _atencion_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./atencion-tickets.component.scss?ngResource */ 63173);
/* harmony import */ var _atencion_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_atencion_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var _capacitor_mlkit_barcode_scanning__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor-mlkit/barcode-scanning */ 89265);
/* harmony import */ var src_app_service_tickets_tickets_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/tickets/tickets.service */ 65296);
/* harmony import */ var src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/tools.service */ 47560);









let AtencionTicketsComponent = class AtencionTicketsComponent {
  constructor(platform, toolsService, ticketsService) {
    this.platform = platform;
    this.toolsService = toolsService;
    this.ticketsService = ticketsService;
    this.scannedResult = 'true';
    this.isScanning = false;
    this.ticketNumero = '';
    this.ticketsAtendidos = 0; // Ejemplo, puedes traerlos del backend
    this.ticketsPendientes = 0;
    this.fechaTicketConsumido = '';
    this.horaTicketConsumido = '';
  }
  ngOnInit() {}
  ionViewDidEnter() {
    // Se ejecuta cuando la vista ya está activa
    setTimeout(() => {
      this.ticketInput.setFocus(); // Da focus automático al input
      console.log('Focus establecido en el input');
    }, 400);
  }
  startScan() {
    var _this = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.platform.is('capacitor')) {
        alert('El escáner solo está disponible en el dispositivo.');
        return;
      }
      const supported = yield _capacitor_mlkit_barcode_scanning__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.isSupported();
      if (!supported.supported) {
        alert('El escáner no es compatible en este dispositivo.');
        return;
      }
      const permission = yield _capacitor_mlkit_barcode_scanning__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.requestPermissions();
      if (permission.camera !== 'granted') {
        alert('Permiso de cámara denegado.');
        return;
      }
      _this.isScanning = true;
      try {
        const {
          barcodes
        } = yield _capacitor_mlkit_barcode_scanning__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.scan();
        // if (barcodes.length > 0) {
        //     const numero_ticket = barcodes[0].rawValue ?? '';
        //     this.scannedResult = numero_ticket;
        //     // 🟢 Llamar al servicio para registrar el ticket
        //     await this.registrarTicket(numero_ticket);
        // } else {
        //     alert('No se detectó ningún código QR.');
        // }
        if (barcodes.length > 0) {
          // 📏 Definir un área central reducida (coordenadas estimadas)
          const captureArea = {
            x: 200,
            y: 400,
            width: 400,
            height: 400
          };
          // 📦 Filtrar los códigos dentro del área de captura
          const filtered = barcodes.filter(b => b.boundingBox && b.boundingBox.x >= captureArea.x && b.boundingBox.y >= captureArea.y && b.boundingBox.x + b.boundingBox.width <= captureArea.x + captureArea.width && b.boundingBox.y + b.boundingBox.height <= captureArea.y + captureArea.height);
          const detected = filtered.length > 0 ? filtered[0] : barcodes[0];
          const numero_ticket = detected.rawValue ?? '';
          _this.scannedResult = numero_ticket;
          // 🟢 Llamar al servicio para registrar el ticket
          yield _this.registrarTicket(numero_ticket);
        } else {
          alert('No se detectó ningún código QR.');
        }
      } catch (error) {
        console.error(error);
        alert('Error al escanear el código.');
      } finally {
        _this.isScanning = false;
      }
    })();
  }
  stopScan() {
    // this.registrarTicket('9999999903B0010000038536-0010');
    // this.toolsService.mostrarAlerta02('No se pudo registrar el ticket.', 'success', 4000);
    _capacitor_mlkit_barcode_scanning__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.stopScan();
    this.isScanning = false;
  }
  registrarTicket(numero_ticket) {
    var _this2 = this;
    return (0,F_Erpsoft_DesarrolloWeb2020_Celular_AppCelular_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.fechaTicketConsumido = '';
        const response = yield _this2.ticketsService.registrarTicket(numero_ticket);
        console.log('Respuesta del backend:', response);
        if (response.estado && response.ticketsConsumidos) {
          _this2.procesarTickets(response.ticketsConsumidos);
        }
        if (!response.estado && response.data) {
          _this2.fechaTicketConsumido = response.data[0].fecha || '';
          _this2.horaTicketConsumido = response.data[0].hora || '';
        }
        _this2.toolsService.mostrarAlerta02(response.mensaje, response.estado == true ? 'success' : 'error', 10000, response.datosDocumento);
      } catch (error) {
        console.error('Error al registrar ticket:', error);
        _this2.toolsService.mostrarAlerta02('No se pudo registrar el ticket.', 'error', 4000);
      }
    })();
  }
  procesarTicket() {
    this.registrarTicket(this.ticketNumero);
    this.ticketNumero = '';
    this.ticketInput.setFocus(); // Volver a enfocar el input
  }

  procesarTickets(datosTickets) {
    const atendido = datosTickets.find(t => t.consumido === 'S');
    const pendiente = datosTickets.find(t => t.consumido === 'N');
    this.ticketsAtendidos = atendido ? atendido.tickets : 0;
    this.ticketsPendientes = pendiente ? pendiente.tickets : 0;
    console.log('Atendidos:', this.ticketsAtendidos);
    console.log('Pendientes:', this.ticketsPendientes);
  }
  static {
    this.ctorParameters = () => [{
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.Platform
    }, {
      type: src_app_service_tools_service__WEBPACK_IMPORTED_MODULE_5__.ToolsService
    }, {
      type: src_app_service_tickets_tickets_service__WEBPACK_IMPORTED_MODULE_4__.TicketsService
    }];
  }
  static {
    this.propDecorators = {
      ticketInput: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild,
        args: ['ticketInput', {
          static: false
        }]
      }]
    };
  }
};
AtencionTicketsComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-atencion-tickets',
  template: _atencion_tickets_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_atencion_tickets_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], AtencionTicketsComponent);


/***/ }),

/***/ 41407:
/*!********************************************************************************!*\
  !*** ./node_modules/@capacitor-mlkit/barcode-scanning/dist/esm/definitions.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BarcodeFormat: () => (/* binding */ BarcodeFormat),
/* harmony export */   BarcodeValueType: () => (/* binding */ BarcodeValueType),
/* harmony export */   GoogleBarcodeScannerModuleInstallState: () => (/* binding */ GoogleBarcodeScannerModuleInstallState),
/* harmony export */   LensFacing: () => (/* binding */ LensFacing)
/* harmony export */ });
/**
 * @since 0.0.1
 */
var BarcodeFormat;
(function (BarcodeFormat) {
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Aztec"] = "AZTEC";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Codabar"] = "CODABAR";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Code39"] = "CODE_39";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Code93"] = "CODE_93";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Code128"] = "CODE_128";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["DataMatrix"] = "DATA_MATRIX";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Ean8"] = "EAN_8";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Ean13"] = "EAN_13";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Itf"] = "ITF";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["Pdf417"] = "PDF_417";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["QrCode"] = "QR_CODE";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["UpcA"] = "UPC_A";
  /**
   * Only available on Android and iOS.
   *
   * @since 0.0.1
   */
  BarcodeFormat["UpcE"] = "UPC_E";
})(BarcodeFormat || (BarcodeFormat = {}));
/**
 * @since 0.0.1
 */
var BarcodeValueType;
(function (BarcodeValueType) {
  /**
   * @since 0.0.1
   */
  BarcodeValueType["CalendarEvent"] = "CALENDAR_EVENT";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["ContactInfo"] = "CONTACT_INFO";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["DriversLicense"] = "DRIVERS_LICENSE";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Email"] = "EMAIL";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Geo"] = "GEO";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Isbn"] = "ISBN";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Phone"] = "PHONE";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Product"] = "PRODUCT";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Sms"] = "SMS";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Text"] = "TEXT";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Url"] = "URL";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Wifi"] = "WIFI";
  /**
   * @since 0.0.1
   */
  BarcodeValueType["Unknown"] = "UNKNOWN";
})(BarcodeValueType || (BarcodeValueType = {}));
/**
 * @since 0.0.1
 */
var LensFacing;
(function (LensFacing) {
  /**
   * @since 0.0.1
   */
  LensFacing["Front"] = "FRONT";
  /**
   * @since 0.0.1
   */
  LensFacing["Back"] = "BACK";
})(LensFacing || (LensFacing = {}));
/**
 * @since 5.1.0
 */
var GoogleBarcodeScannerModuleInstallState;
(function (GoogleBarcodeScannerModuleInstallState) {
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["UNKNOWN"] = 0] = "UNKNOWN";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["PENDING"] = 1] = "PENDING";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["DOWNLOADING"] = 2] = "DOWNLOADING";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["CANCELED"] = 3] = "CANCELED";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["COMPLETED"] = 4] = "COMPLETED";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["FAILED"] = 5] = "FAILED";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["INSTALLING"] = 6] = "INSTALLING";
  /**
   * @since 5.1.0
   */
  GoogleBarcodeScannerModuleInstallState[GoogleBarcodeScannerModuleInstallState["DOWNLOAD_PAUSED"] = 7] = "DOWNLOAD_PAUSED";
})(GoogleBarcodeScannerModuleInstallState || (GoogleBarcodeScannerModuleInstallState = {}));

/***/ }),

/***/ 89265:
/*!**************************************************************************!*\
  !*** ./node_modules/@capacitor-mlkit/barcode-scanning/dist/esm/index.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BarcodeFormat: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.BarcodeFormat),
/* harmony export */   BarcodeScanner: () => (/* binding */ BarcodeScanner),
/* harmony export */   BarcodeValueType: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.BarcodeValueType),
/* harmony export */   GoogleBarcodeScannerModuleInstallState: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.GoogleBarcodeScannerModuleInstallState),
/* harmony export */   LensFacing: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.LensFacing)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 41407);

const BarcodeScanner = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('BarcodeScanner', {
  web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor-mlkit_barcode-scanning_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 92691)).then(m => new m.BarcodeScannerWeb())
});



/***/ }),

/***/ 27730:
/*!****************************************************************!*\
  !*** ./src/app/menu/tickets/tickets.component.scss?ngResource ***!
  \****************************************************************/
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
  --box-shadow: none;
  --ion-color-base: transparent !important;
  --border-style: none;
  --box-shadow: none;
  margin: 0px;
  --padding-start: 0px;
  --padding-end: 0px;
}

.bg-tertiary {
  background-color: #6a64ff;
}

.bg-1 {
  --color: rgb(255, 255, 255);
  --background: #6a64ff;
  --color-selected: rgb(45, 23, 23);
}

.bg-1.tab-selected {
  --background: #7d78fb;
}

.bg-2 {
  --color: rgb(255, 255, 255);
  --background: #0dcaf0;
  --color-selected: rgb(45, 23, 23);
}

.bg-2.tab-selected {
  --background: #50dcf8;
}

.bg-3 {
  --color: rgb(255, 255, 255);
  --background: #198754;
  --color-selected: rgb(45, 23, 23);
}

.bg-3.tab-selected {
  --background: #439770;
}

.bg-4 {
  --color: rgb(255, 255, 255);
  --background: #0d6efd;
}

.bg-4.tab-selected {
  --background: #408cff;
}

.menu {
  --padding-start: 1px;
  --padding-end: 1px;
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
  --box-shadow: none;
  --color-selected: #fd821a;
}

.icon-color-erp2 {
  --color: rgb(0, 0, 128);
  --background: #fff;
  --box-shadow: none;
  --color-selected: rgb(0, 0, 128);
}

.erp-color {
  --ion-color-base: rgb(0, 0, 128);
  color: rgb(0, 0, 128);
}

.border-color {
  border-color: rgb(0, 0, 128) !important;
}`, "",{"version":3,"sources":["webpack://./src/app/menu/tickets/tickets.component.scss"],"names":[],"mappings":"AAAA;EACI,+BAAA;AACJ;;AAEA;EACI,kBAAA;EACA,kBAAA;EACA,OAAA;EACA,QAAA;EACA,QAAA;EACA,2BAAA;AACJ;;AAEA;EACI,eAAA;EACA,iBAAA;AACJ;;AAEA;EACI,eAAA;EACA,iBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAEA;EACI,qBAAA;AACJ;;AAEA;EACI,yBAAA;AACJ;;AAIA;EACI,eAAA;AADJ;;AAKA;EACI,YAAA;EACA,kBAAA;EACA,8HAAA;AAFJ;;AAMA;EAEI,kBAAA;EACA,wCAAA;EACA,oBAAA;EACA,kBAAA;EACA,WAAA;EACA,oBAAA;EACA,kBAAA;AAJJ;;AAQA;EACI,yBAAA;AALJ;;AAQA;EACI,2BAAA;EACA,qBAAA;EACA,iCAAA;AALJ;;AAQA;EACI,qBAAA;AALJ;;AAQA;EACI,2BAAA;EACA,qBAAA;EACA,iCAAA;AALJ;;AASA;EACI,qBAAA;AANJ;;AASA;EACI,2BAAA;EACA,qBAAA;EACA,iCAAA;AANJ;;AASA;EACI,qBAAA;AANJ;;AASA;EACI,2BAAA;EACA,qBAAA;AANJ;;AASA;EACI,qBAAA;AANJ;;AASA;EACI,oBAAA;EACA,kBAAA;AANJ;;AAUA;EACI,eAAA;AAPJ;;AAUA;EACI,uBAAA;EACA,oCAAA;EACA,yBAAA;AAPJ;;AAUA;EACI,uBAAA;EACA,kBAAA;EACA,kBAAA;EACA,yBAAA;AAPJ;;AAUA;EACI,uBAAA;EACA,kBAAA;EACA,kBAAA;EACA,gCAAA;AAPJ;;AAUA;EACI,gCAAA;EACA,qBAAA;AAPJ;;AAUA;EACI,uCAAA;AAPJ","sourcesContent":["ion-menu-button {\r\n    color: var(--ion-color-primary);\r\n}\r\n\r\n#container {\r\n    text-align: center;\r\n    position: absolute;\r\n    left: 0;\r\n    right: 0;\r\n    top: 50%;\r\n    transform: translateY(-50%);\r\n}\r\n\r\n#container strong {\r\n    font-size: 20px;\r\n    line-height: 26px;\r\n}\r\n\r\n#container p {\r\n    font-size: 16px;\r\n    line-height: 22px;\r\n    color: #8c8c8c;\r\n    margin: 0;\r\n}\r\n\r\n#container a {\r\n    text-decoration: none;\r\n}\r\n\r\n.custom-bg-primary {\r\n    background-color: #5260ff;\r\n}\r\n\r\n\r\n\r\n.fs-badge {\r\n    font-size: 13px;\r\n}\r\n\r\n\r\n.tab-bar-custom {\r\n    height: 45px;\r\n    margin-bottom: 0px;\r\n    --border: 2.5px solid var(--ion-tab-bar-border-color, var(--ion-border-color, var(--ion-color-step-150, rgba(0, 0, 0, 0.07))));\r\n    ;\r\n}\r\n\r\n.button-erp {\r\n    // --background : #6c757d;\r\n    --box-shadow: none;\r\n    --ion-color-base: transparent !important;\r\n    --border-style: none;\r\n    --box-shadow: none;\r\n    margin: 0px;\r\n    --padding-start: 0px;\r\n    --padding-end: 0px;\r\n}\r\n\r\n\r\n.bg-tertiary {\r\n    background-color: #6a64ff;\r\n}\r\n\r\n.bg-1 {\r\n    --color: rgb(255, 255, 255);\r\n    --background: #6a64ff;\r\n    --color-selected: rgb(45, 23, 23);\r\n}\r\n\r\n.bg-1.tab-selected {\r\n    --background: #7d78fb;\r\n}\r\n\r\n.bg-2 {\r\n    --color: rgb(255, 255, 255);\r\n    --background: #0dcaf0;\r\n    --color-selected: rgb(45, 23, 23);\r\n\r\n}\r\n\r\n.bg-2.tab-selected {\r\n    --background: #50dcf8;\r\n}\r\n\r\n.bg-3 {\r\n    --color: rgb(255, 255, 255);\r\n    --background: #198754;\r\n    --color-selected: rgb(45, 23, 23);\r\n}\r\n\r\n.bg-3.tab-selected {\r\n    --background: #439770;\r\n}\r\n\r\n.bg-4 {\r\n    --color: rgb(255, 255, 255);\r\n    --background: #0d6efd;\r\n}\r\n\r\n.bg-4.tab-selected {\r\n    --background: #408cff;\r\n}\r\n\r\n.menu {\r\n    --padding-start: 1px;\r\n    --padding-end: 1px;\r\n}\r\n\r\n\r\n.icon-custom {\r\n    font-size: 25px;\r\n}\r\n\r\n.text-custom {\r\n    --color: rgb(0, 0, 128);\r\n    --ion-text-color-rgb: rgb(0, 0, 128);\r\n    --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp {\r\n    --color: rgb(0, 0, 128);\r\n    --background: #fff;\r\n    --box-shadow: none;\r\n    --color-selected: #fd821a;\r\n}\r\n\r\n.icon-color-erp2 {\r\n    --color: rgb(0, 0, 128);\r\n    --background: #fff;\r\n    --box-shadow: none;\r\n    --color-selected: rgb(0, 0, 128);\r\n}\r\n\r\n.erp-color {\r\n    --ion-color-base: rgb(0, 0, 128);\r\n    color: rgb(0, 0, 128);\r\n}\r\n\r\n.border-color {\r\n    border-color: rgb(0, 0, 128) !important;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 63173:
/*!********************************************************************************************!*\
  !*** ./src/app/submenu/tickets/atencionTickets/atencion-tickets.component.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
:host {
  --ion-background-color: transparent;
}

/* =========================
   FONDO Y CONTENEDOR GENERAL
   ========================= */
.scanner-bg {
  position: relative;
  height: 100%;
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 20px;
}

/* =========================
   CARDS DE ESTADÍSTICAS
   ========================= */
.stats-container {
  display: flex;
  justify-content: center;
  gap: 15px;
  width: 100%;
  max-width: 450px;
  margin-bottom: 10px;
}

.stats-card {
  flex: 1;
  text-align: center;
  border-radius: 18px;
  color: #fff;
  padding: 10px 0;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

/* --- CARD ATENDIDOS --- */
.stats-card.attended {
  background: linear-gradient(135deg, rgba(67, 251, 110, 0.8), rgba(72, 255, 132, 0.35));
  border: 1px solid rgba(72, 255, 132, 0.6);
}

/* --- CARD PENDIENTES --- */
.stats-card.pending {
  background: linear-gradient(135deg, rgba(255, 247, 7, 0.961), rgba(255, 230, 150, 0.4));
  border: 1px solid rgba(255, 230, 150, 0.6);
}

/* --- TEXTO DE LAS TARJETAS --- */
.stats-card ion-card-subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.stats-card ion-card-title {
  font-size: 2rem;
  font-weight: 700;
  margin-top: 5px;
}

/* =========================
   TARJETA DEL ESCÁNER
   ========================= */
.scanner-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
  padding: 25px;
  width: 95%;
  max-width: 400px;
  text-align: center;
  color: #fff;
}

/* =========================
   INPUT DEL CÓDIGO DE BARRAS
   ========================= */
.barcode-input {
  margin-bottom: 15px;
  --background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  --padding-start: 10px;
  --padding-end: 10px;
}

.barcode-input ion-label {
  color: #d6e4f0;
  font-weight: 500;
}

.barcode-input ion-input {
  color: #fff;
  font-size: 1.1rem;
}

/* BOTÓN DE ENVÍO MANUAL */
.send-btn {
  margin-bottom: 20px;
  --background: linear-gradient(90deg, #007bff, #33b5e5);
  --box-shadow: 0 4px 15px rgba(0, 123, 255, 0.4);
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* =========================
   MARCO DE ESCÁNER ANIMADO
   ========================= */
.scanner-frame {
  position: relative;
  width: 240px;
  height: 240px;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 20px;
  margin: 0 auto 25px;
  overflow: hidden;
}

.scanner-line {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #00c6ff, #0072ff);
  animation: scan 2s infinite;
}

@keyframes scan {
  0% {
    top: 0;
    opacity: 0.8;
  }
  50% {
    top: calc(100% - 4px);
    opacity: 1;
  }
  100% {
    top: 0;
    opacity: 0.8;
  }
}
/* =========================
   INFORMACIÓN DEL ESCÁNER
   ========================= */
.scanner-info h2 {
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 5px;
}

.scanner-info p {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 25px;
}

.scanner-icon {
  font-size: 50px;
  margin-bottom: 10px;
  color: #00d4ff;
}

/* =========================
   ANIMACIONES GENERALES
   ========================= */
.animate-fade-in {
  animation: fadeIn 0.8s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
/* =========================
   TOAST PERSONALIZADOS
   ========================= */
.custom-toast {
  --border-radius: 14px;
  --box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  font-weight: 500;
  text-align: center;
  padding: 10px;
  --color: #fff;
}

ion-toast[color=success] {
  --background: linear-gradient(90deg, #28a745, #34ce57);
}

ion-toast[color=danger] {
  --background: linear-gradient(90deg, #dc3545, #ff4d4d);
}

ion-toast[color=primary] {
  --background: linear-gradient(90deg, #007bff, #33b5e5);
}

.ticket-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0px 15px;
}

.ticket-item:last-child {
  margin-bottom: 0;
}

.icon {
  font-size: 18px;
}

.label {
  font-size: 0.75rem;
  opacity: 0.7;
  color: #fff;
}

.value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #fff;
}`, "",{"version":3,"sources":["webpack://./src/app/submenu/tickets/atencionTickets/atencion-tickets.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,mCAAA;AAEF;;AACA;;8BAAA;AAGA;EACE,kBAAA;EACA,YAAA;EACA,8DAAA;EACA,aAAA;EACA,sBAAA;EACA,mBAAA;EACA,2BAAA;EACA,aAAA;AAEF;;AACA;;8BAAA;AAGA;EACE,aAAA;EACA,uBAAA;EACA,SAAA;EACA,WAAA;EACA,gBAAA;EACA,mBAAA;AAEF;;AACA;EACE,OAAA;EACA,kBAAA;EACA,mBAAA;EACA,WAAA;EACA,eAAA;EACA,0CAAA;EACA,mCAAA;UAAA,2BAAA;EACA,0CAAA;EACA,yBAAA;AAEF;;AACA;EACE,2BAAA;EACA,0CAAA;AAEF;;AACA,2BAAA;AACA;EACE,sFAAA;EACA,yCAAA;AAEF;;AACA,4BAAA;AACA;EACE,uFAAA;EACA,0CAAA;AAEF;;AACA,kCAAA;AACA;EACE,gCAAA;EACA,gBAAA;EACA,qBAAA;AAEF;;AACA;EACE,eAAA;EACA,gBAAA;EACA,eAAA;AAEF;;AACA;;8BAAA;AAGA;EACE,qCAAA;EACA,mBAAA;EACA,yCAAA;EACA,mCAAA;UAAA,2BAAA;EACA,aAAA;EACA,UAAA;EACA,gBAAA;EACA,kBAAA;EACA,WAAA;AAEF;;AACA;;8BAAA;AAGA;EACE,mBAAA;EACA,sCAAA;EACA,mBAAA;EACA,qBAAA;EACA,mBAAA;AAEF;;AACA;EACE,cAAA;EACA,gBAAA;AAEF;;AACA;EACE,WAAA;EACA,iBAAA;AAEF;;AACA,0BAAA;AACA;EACE,mBAAA;EACA,sDAAA;EACA,+CAAA;EACA,gBAAA;EACA,qBAAA;AAEF;;AACA;;8BAAA;AAGA;EACE,kBAAA;EACA,YAAA;EACA,aAAA;EACA,0CAAA;EACA,mBAAA;EACA,mBAAA;EACA,gBAAA;AAEF;;AACA;EACE,kBAAA;EACA,MAAA;EACA,OAAA;EACA,WAAA;EACA,WAAA;EACA,oDAAA;EACA,2BAAA;AAEF;;AACA;EACE;IAAK,MAAA;IAAQ,YAAA;EAIb;EAHA;IAAM,qBAAA;IAAuB,UAAA;EAO7B;EANA;IAAO,MAAA;IAAQ,YAAA;EAUf;AACF;AARA;;8BAAA;AAGA;EACE,gBAAA;EACA,iBAAA;EACA,kBAAA;AAUF;;AAPA;EACE,iBAAA;EACA,YAAA;EACA,mBAAA;AAUF;;AAPA;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAUF;;AAPA;;8BAAA;AAGA;EACE,kCAAA;AAUF;;AAPA;EACE;IACE,UAAA;IACA,2BAAA;EAUF;EARA;IACE,UAAA;IACA,wBAAA;EAUF;AACF;AAPA;;8BAAA;AAGA;EACE,qBAAA;EACA,2CAAA;EACA,gBAAA;EACA,kBAAA;EACA,aAAA;EACA,aAAA;AASF;;AANA;EACE,sDAAA;AASF;;AANA;EACE,sDAAA;AASF;;AANA;EACE,sDAAA;AASF;;AAEA;EAEE,oBAAA;EACA,mBAAA;EACA,SAAA;EAEA,iBAAA;AADF;;AAIA;EACE,gBAAA;AADF;;AAIA;EACE,eAAA;AADF;;AAIA;EACE,kBAAA;EACA,YAAA;EACA,WAAA;AADF;;AAIA;EACE,kBAAA;EACA,gBAAA;EACA,WAAA;AADF","sourcesContent":[":host {\r\n  --ion-background-color: transparent;\r\n}\r\n\r\n/* =========================\r\n   FONDO Y CONTENEDOR GENERAL\r\n   ========================= */\r\n.scanner-bg {\r\n  position: relative;\r\n  height: 100%;\r\n  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  padding: 20px;\r\n}\r\n\r\n/* =========================\r\n   CARDS DE ESTADÍSTICAS\r\n   ========================= */\r\n.stats-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: 15px;\r\n  width: 100%;\r\n  max-width: 450px;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.stats-card {\r\n  flex: 1;\r\n  text-align: center;\r\n  border-radius: 18px;\r\n  color: #fff;\r\n  padding: 10px 0;\r\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\r\n  backdrop-filter: blur(10px);\r\n  border: 1px solid rgba(255, 255, 255, 0.2);\r\n  transition: all 0.3s ease;\r\n}\r\n\r\n.stats-card:hover {\r\n  transform: translateY(-3px);\r\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);\r\n}\r\n\r\n/* --- CARD ATENDIDOS --- */\r\n.stats-card.attended {\r\n  background: linear-gradient(135deg, rgba(67, 251, 110, 0.8), rgba(72, 255, 132, 0.35));\r\n  border: 1px solid rgba(72, 255, 132, 0.6);\r\n}\r\n\r\n/* --- CARD PENDIENTES --- */\r\n.stats-card.pending {\r\n  background: linear-gradient(135deg, rgba(255, 247, 7, 0.961), rgba(255, 230, 150, 0.4));\r\n  border: 1px solid rgba(255, 230, 150, 0.6);\r\n}\r\n\r\n/* --- TEXTO DE LAS TARJETAS --- */\r\n.stats-card ion-card-subtitle {\r\n  color: rgba(255, 255, 255, 0.85);\r\n  font-weight: 500;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.stats-card ion-card-title {\r\n  font-size: 2rem;\r\n  font-weight: 700;\r\n  margin-top: 5px;\r\n}\r\n\r\n/* =========================\r\n   TARJETA DEL ESCÁNER\r\n   ========================= */\r\n.scanner-card {\r\n  background: rgba(255, 255, 255, 0.08);\r\n  border-radius: 20px;\r\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);\r\n  backdrop-filter: blur(10px);\r\n  padding: 25px;\r\n  width: 95%;\r\n  max-width: 400px;\r\n  text-align: center;\r\n  color: #fff;\r\n}\r\n\r\n/* =========================\r\n   INPUT DEL CÓDIGO DE BARRAS\r\n   ========================= */\r\n.barcode-input {\r\n  margin-bottom: 15px;\r\n  --background: rgba(255, 255, 255, 0.1);\r\n  border-radius: 10px;\r\n  --padding-start: 10px;\r\n  --padding-end: 10px;\r\n}\r\n\r\n.barcode-input ion-label {\r\n  color: #d6e4f0;\r\n  font-weight: 500;\r\n}\r\n\r\n.barcode-input ion-input {\r\n  color: #fff;\r\n  font-size: 1.1rem;\r\n}\r\n\r\n/* BOTÓN DE ENVÍO MANUAL */\r\n.send-btn {\r\n  margin-bottom: 20px;\r\n  --background: linear-gradient(90deg, #007bff, #33b5e5);\r\n  --box-shadow: 0 4px 15px rgba(0, 123, 255, 0.4);\r\n  font-weight: 600;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n/* =========================\r\n   MARCO DE ESCÁNER ANIMADO\r\n   ========================= */\r\n.scanner-frame {\r\n  position: relative;\r\n  width: 240px;\r\n  height: 240px;\r\n  border: 2px solid rgba(255, 255, 255, 0.6);\r\n  border-radius: 20px;\r\n  margin: 0 auto 25px;\r\n  overflow: hidden;\r\n}\r\n\r\n.scanner-line {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 4px;\r\n  background: linear-gradient(90deg, #00c6ff, #0072ff);\r\n  animation: scan 2s infinite;\r\n}\r\n\r\n@keyframes scan {\r\n  0% { top: 0; opacity: 0.8; }\r\n  50% { top: calc(100% - 4px); opacity: 1; }\r\n  100% { top: 0; opacity: 0.8; }\r\n}\r\n\r\n/* =========================\r\n   INFORMACIÓN DEL ESCÁNER\r\n   ========================= */\r\n.scanner-info h2 {\r\n  font-weight: 600;\r\n  font-size: 1.1rem;\r\n  margin-bottom: 5px;\r\n}\r\n\r\n.scanner-info p {\r\n  font-size: 0.9rem;\r\n  opacity: 0.8;\r\n  margin-bottom: 25px;\r\n}\r\n\r\n.scanner-icon {\r\n  font-size: 50px;\r\n  margin-bottom: 10px;\r\n  color: #00d4ff;\r\n}\r\n\r\n/* =========================\r\n   ANIMACIONES GENERALES\r\n   ========================= */\r\n.animate-fade-in {\r\n  animation: fadeIn 0.8s ease-in-out;\r\n}\r\n\r\n@keyframes fadeIn {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(15px);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n/* =========================\r\n   TOAST PERSONALIZADOS\r\n   ========================= */\r\n.custom-toast {\r\n  --border-radius: 14px;\r\n  --box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);\r\n  font-weight: 500;\r\n  text-align: center;\r\n  padding: 10px;\r\n  --color: #fff;\r\n}\r\n\r\nion-toast[color=\"success\"] {\r\n  --background: linear-gradient(90deg, #28a745, #34ce57);\r\n}\r\n\r\nion-toast[color=\"danger\"] {\r\n  --background: linear-gradient(90deg, #dc3545, #ff4d4d);\r\n}\r\n\r\nion-toast[color=\"primary\"] {\r\n  --background: linear-gradient(90deg, #007bff, #33b5e5);\r\n}\r\n\r\n\r\n.ticket-card {\r\n  // background: rgba(255, 255, 255, 0.08);\r\n  // border-radius: 12px;\r\n  // padding: 12px 16px;\r\n  // backdrop-filter: blur(6px);\r\n}\r\n\r\n.ticket-item {\r\n  // display: flex;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  // margin-bottom: 10px;\r\n  padding: 0px 15px;\r\n}\r\n\r\n.ticket-item:last-child {\r\n  margin-bottom: 0;\r\n}\r\n\r\n.icon {\r\n  font-size: 18px;\r\n}\r\n\r\n.label {\r\n  font-size: 0.75rem;\r\n  opacity: 0.7;\r\n  color: #fff;\r\n}\r\n\r\n.value {\r\n  font-size: 0.95rem;\r\n  font-weight: 600;\r\n  color: #fff;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 8002:
/*!****************************************************************!*\
  !*** ./src/app/menu/tickets/tickets.component.html?ngResource ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<app-menu ></app-menu>\r\n\r\n<ion-content>\r\n</ion-content>\r\n\r\n<ion-tabs id=\"main-content\">\r\n  <ion-tab-bar slot=\"top\" class=\"tab-bar-custom d-flex justify-content-between align-items-center\">\r\n    <ion-tab-button style=\"max-width: 30px;\" class=\"erp-sidebar \">\r\n      <ion-menu-toggle>\r\n        <ion-button class=\"button-erp \" class=\"icon-color-erp2\">\r\n          <ion-icon slot=\"\" name=\"menu\" class=\"icon-custom \"></ion-icon>\r\n        </ion-button>\r\n      </ion-menu-toggle>\r\n    </ion-tab-button>\r\n    \r\n  </ion-tab-bar>\r\n</ion-tabs>";

/***/ }),

/***/ 90721:
/*!********************************************************************************************!*\
  !*** ./src/app/submenu/tickets/atencionTickets/atencion-tickets.component.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<p class=\"titulos-grande text-center my-1\">Atención de Tickets</p>\r\n\r\n<ion-content fullscreen>\r\n  <div class=\"scanner-bg\">\r\n\r\n    <!-- ====== CARDS DE ESTADÍSTICAS ====== -->\r\n    <div class=\"stats-container\">\r\n      <ion-card class=\"stats-card attended animate-fade-in\">\r\n        <ion-card-header>\r\n          <ion-card-subtitle>Tickets Atendidos</ion-card-subtitle>\r\n          <ion-card-title>{{ ticketsAtendidos }}</ion-card-title>\r\n        </ion-card-header>\r\n      </ion-card>\r\n\r\n      <ion-card class=\"stats-card pending animate-fade-in\">\r\n        <ion-card-header>\r\n          <ion-card-subtitle>Tickets Pendientes</ion-card-subtitle>\r\n          <ion-card-title>{{ ticketsPendientes }}</ion-card-title>\r\n        </ion-card-header>\r\n      </ion-card>\r\n    </div>\r\n\r\n    <div class=\"scanner-card mb-2 p-2\" *ngIf=\"fechaTicketConsumido\">\r\n      <div class=\"col-12\">\r\n        <div class=\"ticket-card\">\r\n          <div class=\"ticket-item\">\r\n            <span class=\"icon\">📅</span>\r\n            <div>\r\n              <div class=\"label\">Fecha de consumo</div>\r\n              <div class=\"value\">{{ fechaTicketConsumido }}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"ticket-item\">\r\n            <span class=\"icon\">⏰</span>\r\n            <div>\r\n              <div class=\"label\">Hora de consumo</div>\r\n              <div class=\"value\">{{ horaTicketConsumido }}</div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- ====== CARD PRINCIPAL DEL ESCÁNER ====== -->\r\n    <div class=\"scanner-card animate-fade-in\">\r\n\r\n      <!-- INPUT DE CÓDIGO DE BARRAS -->\r\n      <ion-item lines=\"none\" class=\"barcode-input\">\r\n        <ion-label position=\"stacked\" color=\"light\">Escanea o ingresa el número de ticket</ion-label>\r\n        <ion-input type=\"text\" placeholder=\"Escanea aquí...\"\r\n          [(ngModel)]=\"ticketNumero\"\r\n          (keyup.enter)=\"procesarTicket()\"\r\n          #ticketInput\r\n        ></ion-input>\r\n      </ion-item>\r\n\r\n      <!-- BOTÓN PARA ENVIAR MANUALMENTE -->\r\n      <ion-button expand=\"block\" color=\"primary\" shape=\"round\" class=\"send-btn\" (click)=\"procesarTicket()\">\r\n        <ion-icon slot=\"start\" name=\"send-outline\"></ion-icon>\r\n        Enviar Código\r\n      </ion-button>\r\n\r\n\r\n      <div class=\"scanner-info\">\r\n        <ion-icon name=\"qr-code-outline\" class=\"scanner-icon\"></ion-icon>\r\n        <h2>Apunta tu cámara al código QR</h2>\r\n        <p>El sistema detectará automáticamente el código.</p>\r\n      </div>\r\n\r\n      <ion-button expand=\"block\" color=\"success\" shape=\"round\" (click)=\"startScan()\">\r\n        <ion-icon slot=\"start\" name=\"camera-outline\"></ion-icon>\r\n        Iniciar Escaneo\r\n      </ion-button>\r\n\r\n      <ion-button expand=\"block\" color=\"medium\" fill=\"outline\" shape=\"round\" (click)=\"stopScan()\">\r\n        <ion-icon slot=\"start\" name=\"stop-outline\"></ion-icon>\r\n        Detener\r\n      </ion-button>\r\n\r\n    </div>\r\n  </div>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_menu_tickets_tickets_module_ts.js.map