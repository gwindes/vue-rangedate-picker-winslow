import plugin from '@/RangedatePicker.vue'

export default {
  install: function (Vue) {
    Vue.component(plugin.name, plugin)
  }
}
