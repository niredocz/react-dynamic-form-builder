"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { FormField } from "./form-builder"
import { Copy, Check, Download } from "lucide-react"

type FormCodeExportProps = {
  fields: FormField[]
}

export function FormCodeExport({ fields }: FormCodeExportProps) {
  const [copied, setCopied] = useState(false)

  const generateFormJSON = () => {
    const formConfig = {
      formId: `form-${Date.now()}`,
      createdAt: new Date().toISOString(),
      fields: fields.map((field) => ({
        id: field.id,
        label: field.label,
        name: field.name,
        type: field.type,
        placeholder: field.placeholder || "",
        defaultValue: field.defaultValue || "",
        options: field.options || [],
        validations: field.validations.map((v) => ({
          type: v.type,
          value: v.value,
          message: v.message,
        })),
      })),
    }
    return JSON.stringify(formConfig, null, 2)
  }

  const copyToClipboard = async () => {
    const json = generateFormJSON()
    await navigator.clipboard.writeText(json)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadJSON = () => {
    const json = generateFormJSON()
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `form-config-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (fields.length === 0) {
    return (
      <Card className="p-12 text-center border-dashed">
        <div className="max-w-sm mx-auto space-y-4">
          <div className="w-16 h-16 bg-muted rounded-lg mx-auto flex items-center justify-center">
            <Copy className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg">No configuration to export</h3>
          <p className="text-sm text-muted-foreground">Add some fields in the Builder tab to generate JSON</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Form Configuration JSON</h3>
          <p className="text-sm text-muted-foreground">
            Send this JSON to your API or save it to render the form later
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={copyToClipboard} variant="outline">
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy JSON
              </>
            )}
          </Button>
          <Button onClick={downloadJSON} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      <Card className="p-6 bg-muted/50">
        <pre className="text-sm overflow-x-auto">
          <code>{generateFormJSON()}</code>
        </pre>
      </Card>

      <Card className="p-4 bg-accent/10 border-accent">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Usage:</strong> Send this JSON to your API endpoint to save the form
          configuration. You can fetch it later and use the form renderer component to display the form dynamically.
        </p>
      </Card>
    </div>
  )
}
