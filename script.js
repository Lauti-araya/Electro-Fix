"use strict";

// SELECTORES
    //MENU DE NAVEGACION COMPUTADOR 
const homeOptionComputer = document.querySelector('.home__option-computer');
const inventoryOptionComputer = document.querySelector('.inventory__option-computer');
const ticketOptionComputer = document.querySelector('.ticket__option-computer');
    //MENU DE NAVEGACION MOVIL
const homeOption = document.querySelector('.home__option');
const inventoryOption = document.querySelector('.inventory__option');
const ticketOption = document.querySelector('.ticket__option');
const navButton = document.querySelector('.menu__button');
const nav = document.querySelector('.nav');
    //SECCIONES
const home = document.querySelector('.home');
const inventory = document.querySelector('.inventory');
const ticket = document.querySelector('.ticket');
const main = document.querySelector('.main');
    //INVENTARIO
const addIcon = document.querySelector('.add__icon');
const inventorySection = document.querySelector('.inventory__section');
const inventoryForm = document.querySelector('.inventory__form');
const inventoryCloseButton = document.querySelector('.inventory__close__icon');
const inventoryTable = document.querySelector('.inventory__table');
    //TICKET
const openTicket = document.querySelector('.ticket__button');
const ticketSection = document.querySelector('.ticket__section');
const ticketForm = document.querySelector('.ticket__form');
const ticketCloseButton = document.querySelector('.ticket__close__icon');

//ARRAY DE SECCIONES 
const todasLasSecciones = [home,inventory,ticket];

//FUNCIONES
const cambiarSeccion = (abrirSeccion) => { 
    todasLasSecciones.forEach(seccion => {
        seccion.classList.add("hidden");
    });

    abrirSeccion.classList.remove("hidden");
    nav.classList.add("hidden");
    main.classList.remove("main__hidden");
}

const cambiarVentanaModal = (abrirVentana, cerrarVentana) => {
    abrirVentana.classList.remove("hidden");
    cerrarVentana.classList.add("hidden");
}

const marcarVentanaActiva = (ventana)=>{
    homeOptionComputer.classList.remove ("active__filter");
    inventoryOptionComputer.classList.remove ("active__filter");
    ticketOptionComputer.classList.remove ("active__filter");

    ventana.classList.add("active__filter");
} 

// EVENTOS
homeOption.addEventListener("click",() => cambiarSeccion(home))
inventoryOption.addEventListener("click",() => cambiarSeccion(inventory));
ticketOption.addEventListener("click",() => cambiarSeccion(ticket));

homeOptionComputer.addEventListener("click",() =>{
    cambiarSeccion(home);
    marcarVentanaActiva(homeOptionComputer);
});
inventoryOptionComputer.addEventListener("click",() =>{
    cambiarSeccion(inventory);
    marcarVentanaActiva(inventoryOptionComputer);
});
ticketOptionComputer.addEventListener("click",() =>{
    cambiarSeccion(ticket)
    marcarVentanaActiva(ticketOptionComputer);
});

navButton.addEventListener("click", () => {
    nav.classList.toggle("hidden");
    main.classList.toggle("main__hidden");
});

main.addEventListener("click",()=>{
    if(!nav.classList.contains("hidden"))
    {
        nav.classList.add("hidden");
        main.classList.remove("main__hidden");
    }
});

addIcon.addEventListener("click",() => cambiarVentanaModal(inventoryForm,inventorySection));
inventoryCloseButton.addEventListener("click",() => cambiarVentanaModal(inventorySection,inventoryForm));
openTicket.addEventListener("click",() => cambiarVentanaModal(ticketForm,ticketSection));
ticketCloseButton.addEventListener("click",() => cambiarVentanaModal(ticketSection,ticketForm));

const renderizarTablaTicket = (ticketFiltrado,tablaHTML) =>{
    let filasHTML = "";
    if (ticketFiltrado.length === 0){
        filasHTML="<tr><td colspan = '4' class='text__alert'>No hay tickets</td></tr>"
    }
    ticketFiltrado.forEach(ticket=>{
        filasHTML+=`
            <tr>
                <td>${ticket.nombre}</td>
                <td>${ticket.modelo}</td>
                <td>${ticket.error}</td>
                <td>
                    <select class="menu__status" data-id='${ticket.id}'>
                        <option class="status__option" value="joined" ${ticket.estado === "joined"?'selected':""}>Ingresado</option>
                        <option class="status__option" value="revision"${ticket.estado === "revision"?'selected':""}>En revision</option>
                        <option class="status__option" value="waiting"${ticket.estado === "waiting"?'selected':""}>Esperando repuesto</option>
                        <option class="status__option" value="repaired"${ticket.estado === "repaired"?'selected':""}>Reparado</option>
                    </select>
                </td>
            </tr>
        `
    })

    tablaHTML.innerHTML=filasHTML;
}

const renderizarTablaInventario = (inventarioFiltrado , tablaHTML)=>{
    let filasHtml ="";
    if (inventarioFiltrado.length === 0)
    {
        filasHtml = "<tr><td colspan='5' class = 'text__alert'>No se encontraron repuestos </td></tr>"
    }
    inventarioFiltrado.forEach(repuesto => {
        filasHtml += `
            <tr>
                <td> ${repuesto.codigo} </td> 
                <td>${repuesto.nombre}</td>
                <td>${repuesto.stock}</td>
                <td>${repuesto.precio}</td>
                <td><button class="delete__icon" data-id="${repuesto.id}">
                <span class="material-symbols-outlined">delete</span>
                </button></td>
            </tr>`; 
    });

    tablaHTML.innerHTML= filasHtml;
}

// INVENTARIO 

let inventarioDatos = JSON.parse(localStorage.getItem("Repuestos")) || [];

const guardarInventario = ()=>{
    localStorage.setItem("Repuestos",JSON.stringify(inventarioDatos));
}


const renderizarInventario = (inventarioFiltrado = inventarioDatos)=>{
    renderizarTablaInventario(inventarioFiltrado,inventoryTable);
}

renderizarInventario();

const inputRepCod = document.querySelector('#cod');
const inputRepName = document.querySelector('#name');
const inputRepStock = document.querySelector('#stock');
const inputRepPrice = document.querySelector('#price');

inventoryForm.addEventListener("submit",(evento)=>{
    evento.preventDefault();

    const cod = inputRepCod.value;
    const name = inputRepName.value;
    const stock = parseInt(inputRepStock.value);
    const price = parseFloat(inputRepPrice.value);
    const id = Date.now().toString();

    const newRep = {
        id: id,
        codigo: cod,
        nombre: name,
        stock: stock,
        precio: price
    }

    inventarioDatos.push(newRep);
    guardarInventario();
    renderizarInventario();
    renderizarHomeInventory();
    inventoryForm.reset();
    cambiarVentanaModal(inventorySection,inventoryForm);
})

// ELIMINAR REPUESTO DEL INVENTARIO

inventoryTable.addEventListener("click",(evento)=>{
    const botonEliminar = evento.target.closest(".delete__icon");

    if(!botonEliminar)
        return

    const idRep = botonEliminar.dataset.id;

    inventarioDatos =inventarioDatos.filter(repuesto=>repuesto.id !== idRep);
    guardarInventario();
    renderizarInventario();
    renderizarHomeInventory();
})

//FUNCION DE BUSQUEDA

const inputBusqueda = document.querySelector(".inventory__input");

inputBusqueda.addEventListener("input",()=>{
    let filtro = inputBusqueda.value.toLowerCase();
    let arrayFiltrado = inventarioDatos.filter(repuesto=>repuesto.nombre.toLowerCase().includes(filtro));
    renderizarInventario(arrayFiltrado);
})

// TICKETS

const ticketTable = document.querySelector(".ticket__table");

let ticketsDatos = JSON.parse(localStorage.getItem("Tickets")) || [];

const guardarTickets = ()=>{
    localStorage.setItem("Tickets",JSON.stringify(ticketsDatos));
}

const renderizarTickets = (ticketFiltrado = ticketsDatos) => {
    renderizarTablaTicket(ticketFiltrado,ticketTable);
}
renderizarTickets()



//FORMULARIO    

const inputTicketName = document.querySelector('#ticket__name');
const inputTicketModel = document.querySelector('#ticket__model');
const inputTicketFail = document.querySelector('#ticket__failure');
const inputTicketStatus = document.querySelector('#ticket__status');

ticketForm.addEventListener("submit",(event)=>{
    event.preventDefault();

    const name = inputTicketName.value;
    const model = inputTicketModel.value;
    const fail = inputTicketFail.value;
    const status = inputTicketStatus.value;
    const id = Date.now().toString();

    const newTicket = {
        id: id,
        nombre: name,
        modelo: model,
        error: fail,
        estado: status
    }

    ticketsDatos.push(newTicket);
    guardarTickets();
    renderizarTickets();
    renderizarHomeTicket();
    ticketForm.reset();
    cambiarVentanaModal(ticketSection,ticketForm);
})


const allFilter = document.querySelector('.all');
const activeFilter = document.querySelector('.active');
const recordFilter = document.querySelector('.record');

const activarFiltro = (filtroActivo)=>{
    activeFilter.classList.remove("active__filter");
    allFilter.classList.remove("active__filter");
    recordFilter.classList.remove("active__filter");

    filtroActivo.classList.add("active__filter");
}

allFilter.addEventListener("click",()=>{
    activarFiltro(allFilter);
    renderizarTickets();
});

activeFilter.addEventListener("click",()=>{
    activarFiltro(activeFilter);

    let ticketFiltrado = ticketsDatos.filter(ticket=> ticket.estado!=="repaired");
    renderizarTickets(ticketFiltrado);
});

recordFilter.addEventListener("click",()=>{
    activarFiltro(recordFilter);

    let ticketFiltrado = ticketsDatos.filter(ticket=> ticket.estado==="repaired");
    renderizarTickets(ticketFiltrado);
});


ticketTable.addEventListener("change",(event)=>{
    if(event.target.classList.contains("menu__status")){
        let newValue= event.target.value;
        let id = event.target.dataset.id;

        let ticketModificado = ticketsDatos.find(ticket=>ticket.id===id);
        ticketModificado.estado=newValue;
        guardarTickets();
    }
    
    actualizarVentanaTickets()
    renderizarHomeTicket();
})

const actualizarVentanaTickets = ()=>{
    if (allFilter.classList.contains("active__filter"))
    {
        renderizarTickets();
    }
    if(activeFilter.classList.contains("active__filter"))
    {
        let ticketFiltrado = ticketsDatos.filter(ticket=> ticket.estado!=="repaired");
        renderizarTickets(ticketFiltrado);
    }
    if(recordFilter.classList.contains("active__filter"))
    {
        let ticketFiltrado = ticketsDatos.filter(ticket=> ticket.estado==="repaired");
        renderizarTickets(ticketFiltrado); 
    }
}

//PRINCIPAL

const hometicketTable= document.querySelector(".home__table-ticket");
const homeInventoryTable= document.querySelector(".home__table-inventory");

const renderizarHomeTicket = ()=>{
    let ticketFiltrado = ticketsDatos.filter(ticket=> ticket.estado!=="repaired");
    renderizarTablaTicket(ticketFiltrado,hometicketTable);
}

renderizarHomeTicket();

hometicketTable.addEventListener("change",(event)=>{
    if(event.target.classList.contains("menu__status")){
        let newValue= event.target.value;
        let id = event.target.dataset.id;

        let ticketModificado = ticketsDatos.find(ticket=>ticket.id===id);
        ticketModificado.estado=newValue;
        
        guardarTickets();
        actualizarVentanaTickets();
        renderizarHomeTicket();
    }
})


const renderizarHomeInventory =()=>{
    let inventarioFiltrado = inventarioDatos.filter(repuesto=>repuesto.stock<=2)
    renderizarTablaInventario(inventarioFiltrado,homeInventoryTable);
}

renderizarHomeInventory();

homeInventoryTable.addEventListener("click",(evento)=>{
    const botonEliminar = evento.target.closest(".delete__icon");

    if(!botonEliminar)
        return

    const idRep = botonEliminar.dataset.id;

    inventarioDatos =inventarioDatos.filter(repuesto=>repuesto.id !== idRep);
    guardarInventario();
    renderizarInventario();
    renderizarHomeInventory();
})
