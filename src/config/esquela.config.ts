export type Condolencia = {
  nombre: string;
  mensaje: string;
  fecha?: string;
};

export type EsquelaConfig = {
  nombreCompleto: string;
  fotoUrl: string;
  fraseEncabezado: string;
  mensajeFamiliar: string;
  misa: {
    fechaISO: string; // Inicio de la misa en formato ISO local, ej: "2026-12-20T10:00:00-05:00"
    duracionMinutos: number;
    fechaTexto: string;
    horaTexto: string;
    lugar: string;
    direccion: string;
    ciudad: string;
    googleMapsUrl: string;
  };
  condolenciasIniciales: Condolencia[];
  textoCompartir: string;
};

export const esquelaConfig: EsquelaConfig = {
  nombreCompleto: "Kelly Dayana Vasquez Velasquez",
  fotoUrl: "/kelly.jpeg",
  fraseEncabezado: "Celebrando la vida, la luz y la alegría de",
  mensajeFamiliar:
    "Con el corazón lleno de gratitud por su amor inmenso, su risa contagiosa y su forma única de hacer de cada día una fiesta, invitamos a acompañarnos en una santa misa para honrar y agradecer la vida de nuestra querida Kelly. Su alegría, su fe y su amor por la vida seguirán floreciendo en todos los que la amamos.",
  misa: {
    fechaISO: "2026-12-13T12:00:00+01:00",
    duracionMinutos: 90,
    fechaTexto: "Domingo, 13 de diciembre de 2026",
    horaTexto: "12:00 del mediodía",
    lugar: "Parroquia Nuestra Señora de Nazaret",
    direccion: "Av. Salvador Allende, 58",
    ciudad: "50015 Zaragoza, Aragón",
    googleMapsUrl: "https://maps.app.goo.gl/YyARH3e9bn7SN4e49",
  },
  condolenciasIniciales: [],
  textoCompartir:
    "Con mucho amor te invitamos a acompañarnos en la misa para celebrar la vida de Kelly Dayana Vasquez Velasquez. Aquí encontrarás los detalles: ",
};
