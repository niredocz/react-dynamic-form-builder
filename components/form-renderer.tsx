"use client"

import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { FormField } from "./form-builder"

type FormConfig = {
  formId: string
  createdAt: string
  fields: FormField[]
}

type FormRendererProps = {
  config: FormConfig
  onSubmit: (data: Record<string, any>) => void
}

export function FormRenderer({ config, onSubmit }: FormRendererProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()

  // Build validation rules from config
  const buildValidationRules = (field: FormField) => {
    const rules: any = {}

    field.validations.forEach((validation) => {
      switch (validation.type) {
        case "required":
          rules.required = validation.message
          break
        case "minLength":
          rules.minLength = {
            value: Number(validation.value),
            message: validation.message,
          }
          break
        case "maxLength":
          rules.maxLength = {
            value: Number(validation.value),
            message: validation.message,
          }
          break
        case "pattern":
          rules.pattern = {
            value: new RegExp(validation.value as string),
            message: validation.message,
          }
          break
        case "email":
          rules.pattern = {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: validation.message,
          }
          break
      }
    })

    return rules
  }

  const renderField = (field: FormField) => {
    const hasRequired = field.validations.some((v) => v.type === "required")
    const validationRules = buildValidationRules(field)
    const error = errors[field.name]

    if (field.type === "textarea") {
      return (
        <div key={field.id} className="space-y-2">
          <Label htmlFor={field.name}>
            {field.label}
            {hasRequired && <span className="text-destructive ml-1">*</span>}
          </Label>
          <Textarea
            id={field.name}
            placeholder={field.placeholder}
            defaultValue={field.defaultValue}
            {...register(field.name, validationRules)}
          />
          {error && <p className="text-sm text-destructive">{error.message as string}</p>}
        </div>
      )
    }

    if (field.type === "select") {
      return (
        <div key={field.id} className="space-y-2">
          <Label htmlFor={field.name}>
            {field.label}
            {hasRequired && <span className="text-destructive ml-1">*</span>}
          </Label>
          <Select onValueChange={(value) => setValue(field.name, value)}>
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || "Select..."} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {error && <p className="text-sm text-destructive">{error.message as string}</p>}
        </div>
      )
    }

    if (field.type === "checkbox") {
      return (
        <div key={field.id} className="flex items-center space-x-2">
          <Checkbox id={field.name} {...register(field.name, validationRules)} />
          <Label htmlFor={field.name}>{field.placeholder || field.label}</Label>
        </div>
      )
    }

    if (field.type === "radio") {
      return (
        <div key={field.id} className="space-y-2">
          <Label>
            {field.label}
            {hasRequired && <span className="text-destructive ml-1">*</span>}
          </Label>
          <RadioGroup onValueChange={(value) => setValue(field.name, value)}>
            {field.options?.map((opt) => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`${field.name}-${opt}`} />
                <Label htmlFor={`${field.name}-${opt}`}>{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {error && <p className="text-sm text-destructive">{error.message as string}</p>}
        </div>
      )
    }

    return (
      <div key={field.id} className="space-y-2">
        <Label htmlFor={field.name}>
          {field.label}
          {hasRequired && <span className="text-destructive ml-1">*</span>}
        </Label>
        <Input
          id={field.name}
          type={field.type}
          placeholder={field.placeholder}
          defaultValue={field.defaultValue}
          {...register(field.name, validationRules)}
        />
        {error && <p className="text-sm text-destructive">{error.message as string}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {config.fields.map((field) => renderField(field))}
      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  )
}
