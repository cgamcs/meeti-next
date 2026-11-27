"use client"

import { Form, FormSubmit } from '@/src/shared/components/forms'
import MeetiForm from './MeetiForm'
import { useForm, FormProvider } from 'react-hook-form'
import { MeetiInput, MeetiSchema } from '../schemas/meetiSchema'
import { editMeetiAction } from "../actions/meeti-actions"
import { zodResolver } from '@hookform/resolvers/zod'
import { SelectMeeti } from '../types/meeti.types'

type Props = {
  meeti: SelectMeeti
}

export default function EditMeeti({ meeti }: Props) {
  const methods = useForm<MeetiInput>({
    resolver: zodResolver(MeetiSchema),
    mode: 'all',
    defaultValues: meeti.virtual ? { ...meeti, virtual: true, } : { ...meeti, location: meeti.location! }
  })

  const onSubmit = async (data: MeetiInput) => {
    await editMeetiAction(data, meeti.id)
  }

  return (
    <FormProvider {...methods}>
      <Form onSubmit={methods.handleSubmit(onSubmit)}>
        <MeetiForm />

        <FormSubmit value={'Actualizar'} />
      </Form>
    </FormProvider>
  )
}
