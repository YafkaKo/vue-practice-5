import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import TaskCard from "@/components/TaskCard.vue";
import type { Item } from "@/assets/types/types";

const mockItem: Item = {
  id: 1,
  title: "Тестовая задача",
};

describe("TaskCard", () => {
  let wrapper: ReturnType<typeof mount>;

  beforeEach(() => {
    wrapper = mount(TaskCard, {
      props: {
        item: mockItem,
      },
    });
  });

  it("отображает заголовок задачи", () => {
    expect(wrapper.find(".item-title").text()).toBe(mockItem.title);
  });

  it("изначально не показывает кнопку удаления", () => {
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("показывает кнопку удаления при наведении и скрывает кнопку когда убираем курсор", async () => {
    await wrapper.trigger("mouseenter");
    expect(wrapper.find("button").exists()).toBe(true);
    await wrapper.trigger("mouseleave");
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("эмитит событие delete-tasks с правильным id при клике на кнопку", async () => {
    await wrapper.trigger("mouseenter");
    await wrapper.find("button").trigger("click");
    expect(wrapper.emitted("delete-tasks")).toBeTruthy();
    expect(wrapper.emitted("delete-tasks")?.[0]).toEqual([1]);
  });
});
