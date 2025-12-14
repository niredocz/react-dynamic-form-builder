"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { FormField } from "./form-builder"
import { CheckCircle2 } from "lucide-react"

type FormPreviewProps = {
  fields: FormField[]
}

export function FormPreview({ fields }: FormPreviewProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateField = (field: FormField, value: string): string | null => {
    for (const validation of field.validations) {
      switch (validation.type) {
        case "required":
          if (!value || value.trim() === "") {
            return validation.message
          }
          break
        case "minLength":
          if (value.length < Number(validation.value) && validation.value !== undefined) {
            return validation.message
          }
          break
        case "maxLength":
          if (value.length > Number(validation.value) && validation.value !== undefined) {
            return validation.message
          }
          break
        case "pattern":
          if (validation.value) {
            const regex = new RegExp(validation.value as string)
            if (!regex.test(value)) {
              return validation.message
            }
          }
          break
        case "email":
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          if (!emailRegex.test(value)) {
            return validation.message
          }
          break
      }
    }
    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(false)

    const newErrors: Record<string, string> = {}

    fields.forEach((field) => {
      const value = formData[field.name] || ""
      const error = validateField(field, value)
      if (error) {
        newErrors[field.name] = error
      }
    })

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      console.log("Form submitted:", formData)
    }
  }

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  if (fields.length === 0) {
    return (
      <Card className="p-12 text-center border-dashed">
        <div className="max-w-sm mx-auto space-y-4">
          <div className="w-16 h-16 bg-muted rounded-lg mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg">No fields to preview</h3>
          <p className="text-sm text-muted-foreground">Add some fields in the Builder tab to see the preview</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-8 max-w-2xl mx-auto">
      {submitted && (
        <div className="mb-6 p-4 bg-accent/10 border border-accent rounded-lg flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
          <div>
            <p className="font-semibold text-accent-foreground">Form submitted successfully!</p>
            <p className="text-sm text-muted-foreground">Check the console to see the submitted data</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.name}>
              {field.label}
              {field.validations.some((v) => v.type === "required") && <span className="text-destructive ml-1">*</span>}
            </Label>

            {field.type === "textarea" ? (
              <Textarea
                id={field.name}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={errors[field.name] ? "border-destructive" : ""}
              />
            ) : field.type === "select" ? (
              <Select value={formData[field.name] || ""} onValueChange={(value) => handleChange(field.name, value)}>
                <SelectTrigger id={field.name} className={errors[field.name] ? "border-destructive" : ""}>
                  <SelectValue placeholder={field.placeholder || "Select..."} />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : field.type === "checkbox" ? (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={field.name}
                  checked={formData[field.name] === "true"}
                  onCheckedChange={(checked) => handleChange(field.name, String(checked))}
                />
                <label
                  htmlFor={field.name}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {field.placeholder || "Check this box"}
                </label>
              </div>
            ) : field.type === "radio" ? (
              <RadioGroup value={formData[field.name] || ""} onValueChange={(value) => handleChange(field.name, value)}>
                {field.options?.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`${field.name}-${option}`} />
                    <Label htmlFor={`${field.name}-${option}`}>{option}</Label>
                  </div>
                ))}
              </RadioGroup>
            ) : (
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={errors[field.name] ? "border-destructive" : ""}
              />
            )}

            {errors[field.name] && <p className="text-sm text-destructive">{errors[field.name]}</p>}
          </div>
        ))}

        <Button type="submit" className="w-full" size="lg">
          Submit Form
        </Button>
      </form>
    </Card>
  )
}
