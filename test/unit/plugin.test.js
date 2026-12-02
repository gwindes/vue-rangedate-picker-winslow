import plugin from '../../src/index'
import picker from '../../src/RangedatePicker.vue'
import { createApp, h } from 'vue'
import assert from 'power-assert'

describe('plugin', () => {
  it('registers the date picker component', () => {
    const app = createApp({ render: () => h('div') })
    const otherApp = createApp({ render: () => h('div') })
    app.use(plugin)

    assert.strictEqual(picker.name, 'vue-rangedate-picker')
    assert.strictEqual(app.component('vue-rangedate-picker'), picker)
    assert.strictEqual(otherApp.component('vue-rangedate-picker'), undefined)
  })
})
