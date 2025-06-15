// hooks/useModuleCheckboxes.ts
import { useState, useCallback } from 'react'

type SubPermission = {
  [key: string]: boolean
}

type Permission = {
  module: boolean | '-'
  subPermission: SubPermission
}

export type ModuleData = {
  label: string
  subPermission: Array<{ key: string; label: string }>
}

type UseModuleCheckboxesProps = {
  initialData: Record<string, Permission>
}

export const useModuleCheckboxes = ({ initialData }: UseModuleCheckboxesProps) => {
  const [data, setData] = useState<Record<string, Permission>>(initialData)
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({})

  const toggleModule = useCallback((moduleKey: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleKey]: !prev[moduleKey],
    }))
  }, [])

  const updateModulePermission = useCallback((moduleKey: string, checked: boolean) => {
    setData((prev) => {
      const updatedModule = {
        ...prev[moduleKey],
        module: checked,
        subPermission: Object.keys(prev[moduleKey].subPermission).reduce((acc, key) => {
          acc[key] = checked
          return acc
        }, {} as SubPermission),
      }
      return {
        ...prev,
        [moduleKey]: updatedModule,
      }
    })
  }, [])

  const updateSubPermission = useCallback((moduleKey: string, subKey: string) => {
    setData((prev) => {
      const currentModule = prev[moduleKey]
      const updatedSubPermission = {
        ...currentModule.subPermission,
        [subKey]: !currentModule.subPermission[subKey],
      }

      const allKeys = Object.keys(updatedSubPermission)
      const allChecked = allKeys.every((key) => updatedSubPermission[key])
      const someChecked = allKeys.some((key) => updatedSubPermission[key])

      const newModuleState: boolean | '-' = allChecked ? true : someChecked ? '-' : false

      return {
        ...prev,
        [moduleKey]: {
          ...currentModule,
          module: newModuleState,
          subPermission: updatedSubPermission,
        },
      }
    })
  }, [])

  const handleSelectAll = useCallback((checked: boolean, modules: Record<string, ModuleData>) => {
    setData((prev) => {
      const updated = { ...prev }
      Object.keys(modules).forEach((moduleKey) => {
        // eslint-disable-next-line @next/next/no-assign-module-variable
        const module = updated[moduleKey]
        updated[moduleKey] = {
          ...module,
          module: checked,
          subPermission: Object.keys(module.subPermission).reduce((acc, key) => {
            acc[key] = checked
            return acc
          }, {} as SubPermission),
        }
      })
      return updated
    })
  }, [])

  return {
    data,
    expandedModules,
    toggleModule,
    updateModulePermission,
    updateSubPermission,
    handleSelectAll,
  }
}
