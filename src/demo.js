import { createApp } from 'vue'
import plugin from './index'

const app = createApp({
  template: `<div id="demo">
<div>
<strong>Full form</strong>
<vue-rangedate-picker></vue-rangedate-picker>
</div>
<div style="height: 300px">
<strong>Compact (mobile)</strong>
<vue-rangedate-picker compact="true"></vue-rangedate-picker>
</div>
</div>`
})

app.use(plugin)
app.mount('app')
