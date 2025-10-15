const futbolistas = [
    {
        nombre: "Lionel Messi",
        equipo: "Inter Miami",
        posicion: "Delantero",
        partidosJugados: [
            { rival: "Orlando City", goles: 1, asistencias: 2, tarjetaAmarilla: false, tarjetaRoja: false },
            { rival: "LA Galaxy", goles: 2, asistencias: 1, tarjetaAmarilla: true, tarjetaRoja: false },
            { rival: "New York Red Bulls", goles: 0, asistencias: 0, tarjetaAmarilla: false, tarjetaRoja: false }
        ]
    },
    {
        nombre: "Cristiano Ronaldo",
        equipo: "Al Nassr",
        posicion: "Delantero",
        partidosJugados: [
            { rival: "Al Hilal", goles: 1, asistencias: 0, tarjetaAmarilla: true, tarjetaRoja: false },
            { rival: "Al Shabab", goles: 2, asistencias: 1, tarjetaAmarilla: false, tarjetaRoja: false },
            { rival: "Al Ahli", goles: 0, asistencias: 1, tarjetaAmarilla: false, tarjetaRoja: true }
        ]
    },
    {
        nombre: "Kevin De Bruyne",
        equipo: "Manchester City",
        posicion: "Mediocampista",
        partidosJugados: [
            { rival: "Liverpool", goles: 1, asistencias: 2, tarjetaAmarilla: false, tarjetaRoja: false },
            { rival: "Chelsea", goles: 0, asistencias: 1, tarjetaAmarilla: true, tarjetaRoja: false },
            { rival: "Manchester United", goles: 0, asistencias: 3, tarjetaAmarilla: false, tarjetaRoja: false }
        ]
    }
];


function totalGolesAsistenciasPorJugador(){
    let futbolistaInfo=futbolistas.map(futbolista => {
        let contadorGoles=futbolista.partidosJugados.reduce((contador, partido) => contador + partido.goles, 0);
        let contadorAsistencias=futbolista.partidosJugados.reduce((contador, partido) => contador + partido.asistencias, 0);

        return futbolista.nombre+":\nGoles Totales: "+contadorGoles+"\nAsistencias Totales: "+contadorAsistencias+"\n";
    });

    futbolistaInfo.forEach(info => {console.log(info)});
}

function filtrarPorJugadoresConRoja(){
    futbolistas.forEach(futbolista => {
        let contadorTarjetaRoja=futbolista.partidosJugados.filter(partido => partido.tarjetaRoja==true).length;

        if(contadorTarjetaRoja>=1){
            console.log(futbolista.nombre+" tiene "+contadorTarjetaRoja+" tarjetas rojas\n")
        }
    });
}

function buscarJugadoresVisualizarGolesContraQuienesMarcaron(){
    let jugadorBuscar="Cristiano Ronaldo";

    let sw=futbolistas.some(futbolista => futbolista.nombre==jugadorBuscar);

    let gol=0;
    if(sw==false){
        console.log("Futbolista No Encontrado\n");
    }else{
        futbolistas.forEach(futbolista => {
            futbolista.partidosJugados.forEach(partido => {
                if(partido.goles>0 && futbolista.nombre==jugadorBuscar){
                    gol=1;
                    console.log("Marcó contra "+partido.rival);
                }
            });
        });

        if(gol==0){
            console.log("No Marcó Contra Nadie");
        }
    }
}

function promedioTarjetasAmarillasPorJugador(){
    futbolistas.forEach(futbolista => {
        let contadorTarjetaAmarilla=futbolista.partidosJugados.filter(partido => partido.tarjetaAmarilla==true).length;
        let contadorPartidos=futbolista.partidosJugados.length;

        let promedio=contadorTarjetaAmarilla/contadorPartidos;

        console.log("Promedio de "+futbolista.nombre+" de Tarjetas Amarillas: "+promedio.toFixed(2));
    });
}

function filtrarJugadoresQueMarcaronGolEnUnoDeSusPartidos(){
    futbolistas.forEach(futbolista => {
        let contadorGoles=futbolista.partidosJugados.some(partido => partido.goles>0);

        if(contadorGoles==true){
            console.log(futbolista.nombre+" marcó gol en uno de sus partidos");
        }
    });
}


/*totalGolesAsistenciasPorJugador();
filtrarPorJugadoresConRoja();
buscarJugadoresVisualizarGolesContraQuienesMarcaron();
promedioTarjetasAmarillasPorJugador();
filtrarJugadoresQueMarcaronGolEnUnoDeSusPartidos();*/