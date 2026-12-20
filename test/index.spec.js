import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import IndexPage from '../app/pages/index.vue'

const stored = () => JSON.parse(localStorage.getItem('tasks'))

async function mountPage () {
  const wrapper = mount(IndexPage)
  vi.advanceTimersByTime(2000)
  await nextTick()
  return wrapper
}

async function addTask (wrapper, name) {
  const input = wrapper.get('input[type="text"]')
  await input.setValue(name)
  await input.trigger('keyup.enter')
}

const names = wrapper => wrapper.findAll('label.clickable').map(label => label.text())
const tab = (wrapper, title) => wrapper.findAll('.nav-link').find(link => link.text() === title)

describe('Todo list', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })
  afterEach(() => vi.useRealTimers())

  test('shows the spinner first and then the empty list', async () => {
    const wrapper = mount(IndexPage)
    expect(wrapper.find('.spinner-grow').exists()).toBe(true)
    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(wrapper.find('.spinner-grow').exists()).toBe(false)
    expect(wrapper.get('.alert').text()).toBe('Please add task in your list')
  })

  test('adds and saves tasks, and ignores blank ones', async () => {
    const wrapper = await mountPage()
    await addTask(wrapper, 'Buy milk')
    await addTask(wrapper, '   ')
    expect(names(wrapper)).toEqual(['Buy milk'])
    expect(stored()).toEqual([{ completed: false, name: 'Buy milk' }])
  })

  test('loads tasks saved by an earlier version', async () => {
    localStorage.setItem('tasks', '[{"completed":true,"name":"Buy milk"},{"completed":false,"name":"Walk dog"}]')
    const wrapper = await mountPage()
    expect(names(wrapper)).toEqual(['Buy milk', 'Walk dog'])
    expect(wrapper.get('.progress-bar').text()).toBe('50')
  })

  test('filters tasks and reports when all are completed', async () => {
    const wrapper = await mountPage()
    await addTask(wrapper, 'Buy milk')
    await addTask(wrapper, 'Walk dog')
    await wrapper.get('#task_0').setValue(true)
    expect(stored()[0].completed).toBe(true)

    await tab(wrapper, 'Completed').trigger('click')
    expect(names(wrapper)).toEqual(['Buy milk'])
    await tab(wrapper, 'In progress').trigger('click')
    expect(names(wrapper)).toEqual(['Walk dog'])

    await wrapper.get('#task_0').setValue(true)
    expect(wrapper.get('.toast-body').text()).toBe('Completed all tasks!')
    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(wrapper.find('.toast-body').exists()).toBe(false)
  })

  test('deletes the right task while a filter is on', async () => {
    const wrapper = await mountPage()
    await addTask(wrapper, 'Buy milk')
    await addTask(wrapper, 'Walk dog')
    await wrapper.get('#task_0').setValue(true)
    await tab(wrapper, 'In progress').trigger('click')
    await wrapper.get('svg.text-danger').trigger('click')
    expect(stored()).toEqual([{ completed: true, name: 'Buy milk' }])

    const messages = () => wrapper.findAll('.toast-body').map(body => body.text())
    expect(messages()).toEqual(['Completed all tasks!', 'Deleted task!'])
    await wrapper.get('.toast .close').trigger('click')
    expect(messages()).toEqual(['Deleted task!'])
  })
})
