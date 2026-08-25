import { SelectHTMLAttributes } from 'react'

type Props = SelectHTMLAttributes<HTMLSelectElement>

export function FormSelect(props: Props) {
  return <select {...props} className='border border-slate-300 rounded-lg w-full p-2 shadow focus:outline-pink-600'>{props.children}</select>
}
