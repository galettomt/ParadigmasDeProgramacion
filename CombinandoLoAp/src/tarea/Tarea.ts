import { Dificultad, Estado } from "./modeloTarea";

/*
 * Define los atributos que se pueden modificar de una tarea.
 * Todos los campos son opcionales.
 */
export type CambiosTarea = {
  titulo?: string;
  descripcion?: string | null;
  estado?: Estado;
  dificultad?: Dificultad;
  vencimiento?: string | null;
};

/**
 * Representa una tarea y permite modificar su información y estado.
 * @export
 * @class Tarea
 */
export class Tarea {
  private readonly _id: number;
  private _titulo: string;
  private _descripcion: string | null;
  private _estado: Estado;
  private _dificultad: Dificultad;
  private readonly _creacion: string;
  private _ultimaEdicion: string | null;
  private _vencimiento: string | null;
  private _eliminada: boolean;

  // ==================== FUNCIONES PURAS ====================
  constructor(
    id: number,
    titulo: string,
    descripcion: string | null,
    estado: Estado,
    dificultad: Dificultad,
    creacion: string,
    ultimaEdicion: string | null,
    vencimiento: string | null,
    eliminada: boolean,
  ) {
    this._id = id;
    this._titulo = titulo;
    this._descripcion = descripcion;
    this._estado = estado;
    this._dificultad = dificultad;
    this._creacion = creacion;
    this._ultimaEdicion = ultimaEdicion;
    this._vencimiento = vencimiento;
    this._eliminada = eliminada;
  }

  //Getters
  public get id(): number {
    return this._id;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public get descripcion(): string | null {
    return this._descripcion;
  }

  public get estado(): Estado {
    return this._estado;
  }

  public get dificultad(): Dificultad {
    return this._dificultad;
  }

  public get creacion(): string {
    return this._creacion;
  }

  public get ultimaEdicion(): string | null {
    return this._ultimaEdicion;
  }

  public get vencimiento(): string | null {
    return this._vencimiento;
  }

  public get eliminada(): boolean {
    return this._eliminada;
  }

  // ==================== FUNCIONES IMPURAS ====================
  //Setters

  public set titulo(nuevoTitulo: string) {
    const limpio = nuevoTitulo.trim();

    if (limpio === "" || limpio.length > 100) {
      throw new Error("Titulo invalido");
    }

    this._titulo = limpio;
  }

  public set descripcion(nuevaDescripcion: string | null) {
    this._descripcion = nuevaDescripcion;
  }

  public set estado(nuevoEstado: Estado) {
    this._estado = nuevoEstado;
  }

  public set dificultad(nuevaDificultad: Dificultad) {
    this._dificultad = nuevaDificultad;
  }

  public set vencimiento(nuevoVencimiento: string | null) {
    this._vencimiento = nuevoVencimiento;
  }

  //Metodos

  /**
   * Actualiza los atributos modificables de una tarea
   * @param {CambiosTarea} cambios
   * @param {string} fecha
   * @memberof Tarea
   */
  public actualizar(cambios: CambiosTarea, fecha: string): void {
    if (cambios.titulo !== undefined) {
      this.titulo = cambios.titulo;
    }

    if (cambios.descripcion !== undefined) {
      this.descripcion = cambios.descripcion;
    }

    if (cambios.estado !== undefined) {
      this.estado = cambios.estado;
    }

    if (cambios.dificultad !== undefined) {
      this.dificultad = cambios.dificultad;
    }

    if (cambios.vencimiento !== undefined) {
      this.vencimiento = cambios.vencimiento;
    }

    this._ultimaEdicion = fecha;
  }

  /**
   * Marca la tarea como eliminada y actualiza la fecha de última edición.
   * @param fecha Fecha y hora en que se elimina la tarea.
   * @memberof Tarea
   */
  public marcarEliminada(fecha: string): void {
    this._eliminada = true;
    this._ultimaEdicion = fecha;
  }

  /**
   * Funcion pura
   * Indica si la tarea continua activa.
   * @return true  si la tarea no fue eliminada; false en caso contrario.
   * @memberof Tarea
   */
  public estaActiva(): boolean {
    return !this._eliminada;
  }
}
