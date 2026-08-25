import { FormLabel } from "@/src/shared/components/forms"
import { FormSelect } from "@/src/shared/components/forms/FormSelect"

function communityOptions() {
  return (
    <>
      <FormLabel>Comunidad Meeti</FormLabel>

      <FormSelect>
        <option value="">Selecciona Comunidad</option>

      </FormSelect>
    </>
  )
}

export default function CommunityFormField() {
  return (
    <div>CommunityFormField</div>
  )
}
