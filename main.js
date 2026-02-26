import { facturas } from './arrayDeObjts.js';
/**
 * @description Arreglo de objetos con información de facturas con los siguientes campos:
 * id: número de identificación de la factura
 * numeroFactura: número de la factura
 * descripcion: descripcion de la factura
 * estado: estado de la factura - pendiente o pagada
 * fecha: fecha en la se igresó la factura
 */

///////////////////////////////////////////////////////////////////
// Conteneder pr Insersión d contenido d la Tabla
///////////////////////////////////////////////////////////////////
let cntndr = document.getElementById('dvBody');

///////////////////////////////////////////////////////////////////
// Evento d Btn Listar Todos
///////////////////////////////////////////////////////////////////
const btnTodos = document.getElementById('idBtnTodos');
  btnTodos.addEventListener('click', function(event) {
  cntndr.innerHTML = '';
  console.log(facturas);

  for (const i in facturas) {
    let colorEstado = facturas[i].estado === 'pagada' ? '#02cd03' : (facturas[i].estado === 'pendiente' ? 'red' : 'black');
    cntndr.innerHTML += `
      <tr>
        <td>${facturas[i].id}</td>
        <td>${facturas[i].codigoFactura}</td>
        <td>${facturas[i].descripcion}</td>
        <td style="color: ${colorEstado}; font-weight: bold;">${facturas[i].estado}</td>
          
        <td>${facturas[i].fecha}</td>
        <td>${facturas[i].accion}</td>
      </tr>  
    `  
  }
});
///////////////////////////////////////////////////////////////////
// Evento d Btn Listar Pendientes
///////////////////////////////////////////////////////////////////
const pendientes =  facturas.filter( factura => factura.estado === "pendiente" );
console.log(pendientes);

const btnPendientes = document.getElementById('idBtnPendientes');
btnPendientes.addEventListener('click', function(event) {
  cntndr.innerHTML = '';
  //location.reload();
  for (const i in pendientes) {
    let colorEstado = pendientes[i].estado === 'pagada' ? '#02cd03' : (pendientes[i].estado === 'pendiente' ? 'red' : 'black');
    cntndr.innerHTML += `
      <tr>
        <td>${pendientes[i].id}</td>
        <td>${pendientes[i].codigoFactura}</td>
        <td>${pendientes[i].descripcion}</td>
        <td style="color: ${colorEstado}; font-weight: bold;">${pendientes[i].estado}</td>
          
        <td>${pendientes[i].fecha}</td>
        <td>${pendientes[i].accion}</td>
      </tr>  
    `  
  }
});
///////////////////////////////////////////////////////////////////
// Evento d Btn Listar Pagadas
///////////////////////////////////////////////////////////////////
const pagadas =  facturas.filter( factura => factura.estado === "pagada" );
console.log(pagadas);

const btnPagadas = document.getElementById('idBtnPagadas');
btnPagadas.addEventListener('click', function(event) {
  cntndr.innerHTML = '';
  //location.reload();
  for (const i in pagadas) {
    let colorEstado = pagadas[i].estado === 'pagada' ? '#02cd03' : (pagadas[i].estado === 'pendiente' ? 'red' : 'black');
    cntndr.innerHTML += `
      <tr>
        <td>${pagadas[i].id}</td>
        <td>${pagadas[i].codigoFactura}</td>
        <td>${pagadas[i].descripcion}</td>
        <td style="color: ${colorEstado}; font-weight: bold;">${pagadas[i].estado}</td>
          
        <td>${pagadas[i].fecha}</td>
        <td>${pagadas[i].accion}</td>
      </tr>  
    `  
  }
});

///////////////////////////////////////////////////////////////////
// Formato d Tabla
///////////////////////////////////////////////////////////////////
const tabla = document.getElementById('idTabla');
const cabeceras = tabla.querySelectorAll('th');

// Asignar Estls diferentes a ls < th >
cabeceras[0].style.width = '35px'; 
cabeceras[0].style.textAlign = 'left';
cabeceras[0].style.background = '#f3f4f6';

cabeceras[1].style.width = '120px'; 
cabeceras[1].style.textAlign = 'left';
cabeceras[1].style.fontSize = '13px'; 
cabeceras[1].style.background = '#f3f4f6';

cabeceras[2].style.width = '700px';  
cabeceras[2].style.background = '#f3f4f6';

cabeceras[3].style.width = '140px'; 
cabeceras[3].style.textAlign = 'left'; 
cabeceras[3].style.background = '#f3f4f6';

cabeceras[4].style.width = '140px'; 
cabeceras[4].style.textAlign = 'left'; 
cabeceras[4].style.background = '#f3f4f6';

cabeceras[5].style.width = '100px'; 
cabeceras[5].style.textAlign = 'center';
cabeceras[5].style.background = '#f3f4f6';

///////////////////////////////////////////////////////////////////
// Esccdhr pr el Btn Agregar Rgstr pr Vslzr el Modal
///////////////////////////////////////////////////////////////////

// Obtnr Elmnts dl DOM
const modal = document.getElementById('vntnModal');
const btnAbrir = document.getElementById('abrirModal'); 
const btnCerrar = document.getElementById('cerrar');

console.log(btnAbrir)

// Abrir modal
btnAbrir.addEventListener('click', () => {
  modal.classList.remove('hidden');
  console.log("Entro al boton")
});

// Cerrar modal
btnCerrar.addEventListener('click', () => {
  modal.classList.add('hidden');
});

