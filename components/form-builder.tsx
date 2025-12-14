"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, Eye, Code2 } from "lucide-react"
import { FormPreview } from "@/components/form-preview"
import { FormCodeExport } from "@/components/form-code-export"
import { cn } from "@/lib/utils"

export type ValidationRule = {
  type: "required" | "minLength" | "maxLength" | "pattern" | "email"
  value?: string | number
  message: string
}

export type FormField = {
  id: string
  label: string
  name: string
  type: "text" | "email" | "password" | "number" | "tel" | "url" | "date" | "textarea" | "select" | "checkbox" | "radio"
  placeholder?: string
  defaultValue?: string
  options?: string[] // For select and radio
  validations: ValidationRule[]
}

export default function FormBuilder() {
  const [fields, setFields] = useState<FormField[]>([])
  const [activeTab, setActiveTab] = useState<"builder" | "preview" | "code">("builder")

  const addField = () => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      label: "New Field",
      name: `field_${fields.length + 1}`,
      type: "text",
      placeholder: "",
      validations: [],
    }
    setFields([...fields, newField])
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, ...updates } : field)))
  }

  const deleteField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id))
  }

  const addValidation = (fieldId: string) => {
    setFields(
      fields.map((field) => {
        if (field.id === fieldId) {
          return {
            ...field,
            validations: [...field.validations, { type: "required", message: "This field is required" }],
          }
        }
        return field
      }),
    )
  }

  const updateValidation = (fieldId: string, validationIndex: number, updates: Partial<ValidationRule>) => {
    setFields(
      fields.map((field) => {
        if (field.id === fieldId) {
          const newValidations = [...field.validations]
          newValidations[validationIndex] = {
            ...newValidations[validationIndex],
            ...updates,
          }
          return { ...field, validations: newValidations }
        }
        return field
      }),
    )
  }

  const removeValidation = (fieldId: string, validationIndex: number) => {
    setFields(
      fields.map((field) => {
        if (field.id === fieldId) {
          return {
            ...field,
            validations: field.validations.filter((_, i) => i !== validationIndex),
          }
        }
        return field
      }),
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-balance">Dynamic Form Builder</h1>
        <p className="text-muted-foreground text-lg">Create custom forms with validation rules and export the code</p>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-border">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab("builder")}
            className={cn(
              "px-4 py-2.5 text-sm font-medium transition-colors relative",
              activeTab === "builder" ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Builder
            </span>
            {activeTab === "builder" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={cn(
              "px-4 py-2.5 text-sm font-medium transition-colors relative",
              activeTab === "preview" ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </span>
            {activeTab === "preview" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={cn(
              "px-4 py-2.5 text-sm font-medium transition-colors relative",
              activeTab === "code" ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="flex items-center gap-2">
              <Code2 className="h-4 w-4" />
              Code
            </span>
            {activeTab === "code" && <div className="absolute bottom-0 left-0 right-0 h-0.5bg-accent" />}
          </button>
        </div>
      </div>

      {/* Builder Tab */}
      {activeTab === "builder" && (
        <div className="space-y-4">
          {fields.length === 0 ? (
            <Card className="p-12 text-center border-dashed">
              <div className="max-w-sm mx-auto space-y-4">
                <div className="w-16 h-16 bg-muted rounded-lg mx-auto flex items-center justify-center">
                  <Plus className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg">No fields yet</h3>
                <p className="text-sm text-muted-foreground">Start building your form by adding your first field</p>
                <Button onClick={addField} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Field
                </Button>
              </div>
            </Card>
          ) : (
            <>
              {fields.map((field, index) => (
                <Card key={field.id} className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center text-sm font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold">{field.label}</h3>
                          <p className="text-sm text-muted-foreground">{field.type}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => deleteField(field.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`${field.id}-label`}>Label</Label>
                        <Input
                          id={`${field.id}-label`}
                          value={field.label}
                          onChange={(e) => updateField(field.id, { label: e.target.value })}
                          placeholder="Field Label"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`${field.id}-name`}>Name</Label>
                        <Input
                          id={`${field.id}-name`}
                          value={field.name}
                          onChange={(e) => updateField(field.id, { name: e.target.value })}
                          placeholder="field_name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`${field.id}-type`}>Field Type</Label>
                        <Select
                          value={field.type}
                          onValueChange={(value: FormField["type"]) => updateField(field.id, { type: value })}
                        >
                          <SelectTrigger id={`${field.id}-type`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Text</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="password">Password</SelectItem>
                            <SelectItem value="number">Number</SelectItem>
                            <SelectItem value="tel">Phone</SelectItem>
                            <SelectItem value="url">URL</SelectItem>
                            <SelectItem value="date">Date</SelectItem>
                            <SelectItem value="textarea">Textarea</SelectItem>
                            <SelectItem value="select">Select</SelectItem>
                            <SelectItem value="checkbox">Checkbox</SelectItem>
                            <SelectItem value="radio">Radio</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`${field.id}-placeholder`}>Placeholder</Label>
                        <Input
                          id={`${field.id}-placeholder`}
                          value={field.placeholder || ""}
                          onChange={(e) =>
                            updateField(field.id, {
                              placeholder: e.target.value,
                            })
                          }
                          placeholder="Enter placeholder text"
                        />
                      </div>
                    </div>

                    {(field.type === "select" || field.type === "radio") && (
                      <div className="space-y-2">
                        <Label htmlFor={`${field.id}-options`}>Options (comma-separated)</Label>
                        <Input
                          id={`${field.id}-options`}
                          value={field.options?.join(", ") || ""}
                          onChange={(e) =>
                            updateField(field.id, {
                              options: e.target.value.split(",").map((o) => o.trim()),
                            })
                          }
                          placeholder="Option 1, Option 2, Option 3"
                        />
                      </div>
                    )}

                    {/* Validations */}
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <Label className="text-base">Validation Rules</Label>
                        <Button variant="outline" size="sm" onClick={() => addValidation(field.id)}>
                          <Plus className="h-3 w-3 mr-1" />
                          Add Rule
                        </Button>
                      </div>

                      {field.validations.map((validation, vIndex) => (
                        <div key={vIndex} className="flex gap-2 p-3 bg-muted rounded-lg">
                          <Select
                            value={validation.type}
                            onValueChange={(value: ValidationRule["type"]) =>
                              updateValidation(field.id, vIndex, {
                                type: value,
                              })
                            }
                          >
                            <SelectTrigger className="w-[180px] bg-background">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="required">Required</SelectItem>
                              <SelectItem value="minLength">Min Length</SelectItem>
                              <SelectItem value="maxLength">Max Length</SelectItem>
                              <SelectItem value="pattern">Pattern</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                            </SelectContent>
                          </Select>

                          {(validation.type === "minLength" ||
                            validation.type === "maxLength" ||
                            validation.type === "pattern") && (
                            <Input
                              value={validation.value || ""}
                              onChange={(e) =>
                                updateValidation(field.id, vIndex, {
                                  value: e.target.value,
                                })
                              }
                              placeholder={validation.type === "pattern" ? "Regex pattern" : "Value"}
                              className="flex-1 bg-background"
                            />
                          )}

                          <Input
                            value={validation.message}
                            onChange={(e) =>
                              updateValidation(field.id, vIndex, {
                                message: e.target.value,
                              })
                            }
                            placeholder="Error message"
                            className="flex-1 bg-background"
                          />

                          <Button variant="ghost" size="icon" onClick={() => removeValidation(field.id, vIndex)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}

              <Button onClick={addField} className="w-full" size="lg">
                <Plus className="h-4 w-4 mr-2" />
                Add Field
              </Button>
            </>
          )}
        </div>
      )}

      {/* Preview Tab */}
      {activeTab === "preview" && <FormPreview fields={fields} />}

      {/* Code Tab */}
      {activeTab === "code" && <FormCodeExport fields={fields} />}
    </div>
  )
}
