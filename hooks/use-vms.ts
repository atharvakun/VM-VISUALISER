"use client"

import { useState, useCallback } from "react"

type VMStatus = "Running" | "Idling" | "Terminated" | "Starting" | "Stopping"

interface VM {
  id: string
  name: string
  region: string
  status: VMStatus
  cpu: number
  memory: number
  storage: number
  ipAddress: string
  createdAt?: string
  updatedAt?: string
}

// Initial demo data
const initialVMs: VM[] = [
  {
    id: "vm-001",
    name: "web-server-prod",
    region: "US East (N. Virginia)",
    status: "Running",
    cpu: 75,
    memory: 68,
    storage: 45,
    ipAddress: "54.123.45.67",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "vm-002",
    name: "database-primary",
    region: "EU West (Ireland)",
    status: "Running",
    cpu: 45,
    memory: 82,
    storage: 67,
    ipAddress: "34.245.78.90",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "vm-003",
    name: "api-gateway",
    region: "Asia Pacific (Tokyo)",
    status: "Idling",
    cpu: 12,
    memory: 25,
    storage: 23,
    ipAddress: "13.114.56.78",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "vm-004",
    name: "backup-server",
    region: "US West (Oregon)",
    status: "Terminated",
    cpu: 0,
    memory: 0,
    storage: 89,
    ipAddress: "52.89.123.45",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "vm-005",
    name: "dev-environment",
    region: "EU Central (Frankfurt)",
    status: "Starting",
    cpu: 35,
    memory: 40,
    storage: 15,
    ipAddress: "18.195.67.89",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
]

export function useVMs() {
  const [vms, setVMs] = useState<VM[]>(initialVMs)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchVMs = useCallback(async () => {
    // Simulate loading for consistency
    setLoading(true)
    setError(null)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    setLoading(false)
    // VMs are already in state, no need to fetch
  }, [])

  const updateVMStatus = useCallback(async (id: string, status: VMStatus) => {
    try {
      setError(null)

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300))

      setVMs((prev) =>
        prev.map((vm) =>
          vm.id === id
            ? {
                ...vm,
                status,
                updatedAt: new Date().toISOString(),
                // Reset resource usage if terminated
                cpu: status === "Terminated" ? 0 : vm.cpu,
                memory: status === "Terminated" ? 0 : vm.memory,
              }
            : vm,
        ),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update VM")
      throw err
    }
  }, [])

  const createVM = useCallback(async (vmData: Omit<VM, "id" | "createdAt" | "updatedAt">) => {
    try {
      setError(null)

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      const newVM: VM = {
        ...vmData,
        id: `vm-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      setVMs((prev) => [newVM, ...prev])
      return newVM
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create VM")
      throw err
    }
  }, [])

  const deleteVM = useCallback(async (id: string) => {
    try {
      setError(null)

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      setVMs((prev) => prev.filter((vm) => vm.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete VM")
      throw err
    }
  }, [])

  return {
    vms,
    loading,
    error,
    usingFallback: false, // No longer needed since we don't have database
    fetchVMs,
    updateVMStatus,
    createVM,
    deleteVM,
  }
}
