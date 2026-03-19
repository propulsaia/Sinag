import { useState } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuth } from '@/contexts/AuthContext'
import { v4 as uuidv4 } from 'uuid'

export function useSeccion<T extends { id: string }>(
  clienteId: string,
  campo: string,
  items: T[] = []
) {
  const { user } = useAuth()
  const [guardando, setGuardando] = useState(false)

  const agregar = async (item: Omit<T, 'id' | 'fecha' | 'autor'>) => {
    setGuardando(true)
    const nuevo = {
      ...item,
      id: uuidv4(),
      fecha: new Date().toISOString(),
      autor: user?.email || 'Equipo Sinag',
    } as unknown as T
    await updateDoc(doc(db, 'clientes', clienteId), {
      [campo]: [...items, nuevo],
    })
    setGuardando(false)
    return nuevo
  }

  const eliminar = async (id: string) => {
    setGuardando(true)
    await updateDoc(doc(db, 'clientes', clienteId), {
      [campo]: items.filter((i) => i.id !== id),
    })
    setGuardando(false)
  }

  const actualizar = async (id: string, cambios: Partial<T>) => {
    setGuardando(true)
    await updateDoc(doc(db, 'clientes', clienteId), {
      [campo]: items.map((i) => (i.id === id ? { ...i, ...cambios } : i)),
    })
    setGuardando(false)
  }

  return { agregar, eliminar, actualizar, guardando }
}
