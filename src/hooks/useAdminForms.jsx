import { weekdays } from '../data/weekdays'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { request } from '../utils/api'
import { SelectionList } from '../components/SelectionList'
import { useResource } from './useResource'
import { useFormAction } from './useFormAction'
import { useAdminSession } from './useAdminSession'

const groomerFields = [
  'first_name',
  'last_name',
  'email',
  'phone_number',
  'specialization',
  'hire_date',
]
const serviceFields = ['service_name', 'category', 'description', 'price', 'duration_minutes']
const packageFields = ['package_name', 'description', 'package_price']
const text = (children) => ({ children })

function useEditor(page, type, fields) {
  const [params] = useSearchParams()
  const editing = page.endsWith('-edit')
  const id = editing ? params.get('id') : null
  const [values, setValues] = useState({})
  const resource = useResource(
    id ? type + '/' + encodeURIComponent(id) : null,
    type.includes('/admin/'),
  )
  const bindings = Object.fromEntries(
    fields.map((field) => [
      field,
      {
        value:
          values[field] ??
          (field === 'hire_date' ? resource.data?.[field]?.slice(0, 10) : resource.data?.[field]) ??
          '',
        onChange: (event) =>
          setValues((previous) => ({ ...previous, [field]: event.target.value })),
      },
    ]),
  )
  const save = async (body) => {
    if (editing && !resource.data)
      throw new Error(resource.error?.message || 'The record has not loaded.')
    return request(type + (id ? '/' + encodeURIComponent(id) : ''), {
      authenticated: true,
      method: editing ? 'PUT' : 'POST',
      body,
    })
  }
  return { id, editing, resource, bindings, save }
}

export function useServiceForm(page) {
  const navigate = useNavigate()
  const session = useAdminSession()
  const editor = useEditor(page, '/api/services', serviceFields)
  const onSubmit = useFormAction(async (fields) => {
    const data = await editor.save({
      ...fields,
      price: Number(fields.price),
      duration_minutes: Number(fields.duration_minutes),
    })
    window.alert(data.message || 'Service saved.')
    navigate('/admin/admin-services.html')
  })
  return { ...session, ...editor.bindings, serviceForm: { onSubmit } }
}

export function usePackageForm(page) {
  const navigate = useNavigate()
  const session = useAdminSession()
  const editor = useEditor(page, '/api/packages', packageFields)
  const resource = useResource('/api/services')
  const [selection, setSelection] = useState(null)
  const [search, setSearch] = useState('')
  const selected =
    selection ?? editor.resource.data?.services?.map((item) => String(item.service_id)) ?? []
  const items = (resource.data ?? []).map((item) => ({
    key: String(item.service_id),
    label: item.service_name,
    price: item.price,
    duration: item.duration_minutes,
    category: item.category,
  }))
  const included = items.filter((item) => selected.includes(item.key))
  const duration = included.reduce((sum, item) => sum + Number(item.duration), 0)
  const total = included.reduce((sum, item) => sum + Number(item.price), 0)
  const onSubmit = useFormAction(async (fields) => {
    if (!selected.length) throw new Error('Please select at least one service.')
    const data = await editor.save({
      package_name: fields.package_name.trim(),
      description: fields.description.trim(),
      package_price: Number(fields.package_price),
      service_ids: selected.map(Number),
    })
    window.alert(data.message || 'Package saved.')
    navigate('/admin/admin-services.html')
  })
  return {
    ...session,
    ...editor.bindings,
    packageForm: { onSubmit },
    serviceSearch: { value: search, onChange: (event) => setSearch(event.target.value) },
    serviceList: text(
      resource.error ? (
        resource.error.message
      ) : (
        <SelectionList
          variant="service"
          items={items}
          selected={selected}
          search={search}
          toggle={(key) =>
            setSelection(
              selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key],
            )
          }
        />
      ),
    ),
    packageDuration: text(duration + ' mins'),
    summaryDuration: text(duration + ' mins'),
    selectedCount: text(selected.length),
    serviceTotal: text('₱' + total.toFixed(2)),
    packageSavings: text('₱' + (total - Number(editor.bindings.package_price.value)).toFixed(2)),
    savePackageBtn: { disabled: !selected.length },
  }
}

export function useGroomerForm(page) {
  const navigate = useNavigate()
  const session = useAdminSession()
  const editor = useEditor(page, '/api/admin/groomers', groomerFields)
  const { data } = useResource(
    editor.id ? '/api/admin/groomers/' + encodeURIComponent(editor.id) + '/availability' : null,
    true,
  )
  const [schedule, setSchedule] = useState({})
  const scheduleProps = {}
  for (const [index, day] of weekdays.entries()) {
    const key = day.toLowerCase()
    const stored = data?.find((item) => item.day_of_week === day)
    const update = (field, value) => setSchedule((previous) => ({ ...previous, [field]: value }))
    scheduleProps[key] = {
      defaultChecked: undefined,
      checked: schedule[key] ?? (editor.editing ? Boolean(stored) : index < 5),
      onChange: (event) => update(key, event.target.checked),
    }
    for (const [end, column, fallback] of [
      ['Start', 'start_time', '09:00'],
      ['End', 'end_time', '17:00'],
    ]) {
      const field = key + end
      scheduleProps[field] = {
        defaultValue: undefined,
        value: schedule[field] ?? stored?.[column]?.slice(0, 5) ?? fallback,
        onChange: (event) => update(field, event.target.value),
      }
    }
  }
  const onSubmit = useFormAction(async (fields) => {
    const availability = weekdays
      .filter((day) => fields[day.toLowerCase()])
      .map((day) => ({
        day_of_week: day,
        start_time: fields[day.toLowerCase() + 'Start'],
        end_time: fields[day.toLowerCase() + 'End'],
      }))
    if (
      !availability.length ||
      availability.some((slot) => !slot.start_time || slot.start_time >= slot.end_time)
    ) {
      throw new Error('Set at least one valid working day, with a start time before the end time.')
    }
    const groomer = Object.fromEntries(groomerFields.map((field) => [field, fields[field].trim()]))
    const result = await editor.save({ ...groomer, availability })
    window.alert(result.message || 'Groomer saved.')
    navigate('/admin/admin-staff.html')
  })
  return {
    ...session,
    ...editor.bindings,
    ...scheduleProps,
    [editor.editing ? 'staffEditForm' : 'staffForm']: { onSubmit },
  }
}
