import { describe, it, expect } from "vitest";

import { mount } from "@vue/test-utils";
import App from "../App.vue";
import TaskFooter from "@/components/TaskFooter.vue";

describe("taskFooter", () => {
  describe("когда есть задачи", () => {
    it('отображает количество задачи и кнопку очистки',()=>{
      const wrapper = mount(TaskFooter,{
        props:{
          length: 5
        }
      })
      expect(wrapper.text()).toContain('You have 5 pending tasks')
      expect(wrapper.find('button').exists()).toBe(true)
      expect(wrapper.find('button').text()).toBe('Clear All')
    })
    it("Срабатыват клик по кнопке, вызывается эмит", async () => {
      const wrapper = mount(TaskFooter,{
        props:{
          length: 3
        }
      });
      await wrapper.find("button").trigger("click");
      expect(wrapper.emitted("clear-tasks")).toBeTruthy();
    });
  });
  describe('когда нет задач',()=>{
    it('отображает сообщение о завершении всех задач и не отображает кнопку очистки',()=>{
      const wrapper = mount(TaskFooter,{
        props:{
          length:0
        }
      })

      expect(wrapper.text()).toContain('All tasks is completed!')
      expect(wrapper.find('button').exists()).toBe(false)
    })

  })

});
