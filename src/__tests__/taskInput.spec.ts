import { describe, it, expect } from 'vitest'

import { mount, shallowMount } from '@vue/test-utils'
import App from '../App.vue'
import TaskInput from '@/components/TaskInput.vue'

describe('taskInput', () => {
  it('Выполняется функция handleInput значение передается в emit и очищается input', async () => {
    const wrapper = mount(TaskInput)
    await wrapper.find("input").setValue("Задача N");
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('add-task')).toBeTruthy()
    expect(wrapper.emitted('add-task')?.[0]).toEqual(['Задача N'])
    expect(wrapper.find('input').element.value).toBe('')
  })
})
