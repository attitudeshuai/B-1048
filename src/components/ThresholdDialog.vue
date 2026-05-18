<template>
  <el-dialog
    v-model="visible"
    title="阈值配置"
    width="500px"
    :close-on-click-modal="false"
    class="threshold-dialog"
  >
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="100px"
      label-position="left"
    >
      <div class="section-title">
        <span class="section-icon temp">🌡</span>
        <span>温度阈值</span>
      </div>
      <el-form-item label="启用报警" class="switch-row">
        <el-switch v-model="formData.temperature.enabled" />
      </el-form-item>
      <el-form-item
        label="下限"
        prop="temperature.min"
        :disabled="!formData.temperature.enabled"
      >
        <el-input-number
          v-model="formData.temperature.min"
          :disabled="!formData.temperature.enabled"
          :controls="false"
          :step="1"
          :precision="1"
        />
        <span class="unit">°C</span>
      </el-form-item>
      <el-form-item
        label="上限"
        prop="temperature.max"
        :disabled="!formData.temperature.enabled"
      >
        <el-input-number
          v-model="formData.temperature.max"
          :disabled="!formData.temperature.enabled"
          :controls="false"
          :step="1"
          :precision="1"
        />
        <span class="unit">°C</span>
      </el-form-item>

      <el-divider />

      <div class="section-title">
        <span class="section-icon hum">💧</span>
        <span>湿度阈值</span>
      </div>
      <el-form-item label="启用报警" class="switch-row">
        <el-switch v-model="formData.humidity.enabled" />
      </el-form-item>
      <el-form-item
        label="下限"
        prop="humidity.min"
        :disabled="!formData.humidity.enabled"
      >
        <el-input-number
          v-model="formData.humidity.min"
          :disabled="!formData.humidity.enabled"
          :controls="false"
          :step="1"
          :precision="1"
        />
        <span class="unit">%</span>
      </el-form-item>
      <el-form-item
        label="上限"
        prop="humidity.max"
        :disabled="!formData.humidity.enabled"
      >
        <el-input-number
          v-model="formData.humidity.max"
          :disabled="!formData.humidity.enabled"
          :controls="false"
          :step="1"
          :precision="1"
        />
        <span class="unit">%</span>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button class="reset-btn" @click="handleReset">重置默认</el-button>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" class="save-btn" @click="handleSave">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  modelValue: Boolean,
  config: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'save'])

const visible = ref(false)
const formRef = ref(null)

const formData = reactive({
  temperature: {
    enabled: true,
    min: 10,
    max: 35
  },
  humidity: {
    enabled: true,
    min: 30,
    max: 70
  }
})

const rules = {
  'temperature.min': [
    { required: true, message: '请输入温度下限', trigger: 'blur' },
    { type: 'number', message: '必须为数字', trigger: 'blur' }
  ],
  'temperature.max': [
    { required: true, message: '请输入温度上限', trigger: 'blur' },
    { type: 'number', message: '必须为数字', trigger: 'blur' }
  ],
  'humidity.min': [
    { required: true, message: '请输入湿度下限', trigger: 'blur' },
    { type: 'number', message: '必须为数字', trigger: 'blur' }
  ],
  'humidity.max': [
    { required: true, message: '请输入湿度上限', trigger: 'blur' },
    { type: 'number', message: '必须为数字', trigger: 'blur' }
  ]
}

const syncFromProps = () => {
  formData.temperature.enabled = props.config.temperature.enabled
  formData.temperature.min = props.config.temperature.min
  formData.temperature.max = props.config.temperature.max
  formData.humidity.enabled = props.config.humidity.enabled
  formData.humidity.min = props.config.humidity.min
  formData.humidity.max = props.config.humidity.max
}

watch(
  () => props.modelValue,
  (val) => {
    visible.value = val
    if (val) {
      syncFromProps()
    }
  }
)

watch(visible, (val) => {
  emit('update:modelValue', val)
})

const handleSave = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
    if (formData.temperature.min >= formData.temperature.max) {
      ElMessage.warning('温度下限必须小于上限')
      return
    }
    if (formData.humidity.min >= formData.humidity.max) {
      ElMessage.warning('湿度下限必须小于上限')
      return
    }
    emit('save', JSON.parse(JSON.stringify(formData)))
    visible.value = false
  })
}

const handleReset = () => {
  formData.temperature.enabled = true
  formData.temperature.min = 10
  formData.temperature.max = 35
  formData.humidity.enabled = true
  formData.humidity.min = 30
  formData.humidity.max = 70
  formRef.value?.clearValidate()
}
</script>

<style scoped>
.threshold-dialog :deep(.el-dialog) {
  background: rgba(30, 30, 30, 0.98);
  border: 1px solid #409EFF;
  border-radius: 8px;
}

.threshold-dialog :deep(.el-dialog__header) {
  background: rgba(45, 45, 45, 0.9);
  border-bottom: 1px solid rgba(64, 158, 255, 0.3);
  padding: 15px 20px;
  margin-right: 0;
}

.threshold-dialog :deep(.el-dialog__title) {
  color: #E4E7ED;
  font-size: 18px;
  font-weight: 600;
}

.threshold-dialog :deep(.el-dialog__headerbtn .el-dialog__close) {
  color: #909399;
}

.threshold-dialog :deep(.el-dialog__body) {
  color: #E4E7ED;
  padding: 20px 24px;
}

.threshold-dialog :deep(.el-form-item__label) {
  color: #E4E7ED;
  font-size: 14px;
}

.threshold-dialog :deep(.el-input-number) {
  width: 150px;
}

.threshold-dialog :deep(.el-input-number .el-input__wrapper) {
  background: rgba(45, 45, 45, 0.9);
  border: 1px solid rgba(64, 158, 255, 0.3);
  box-shadow: none;
}

.threshold-dialog :deep(.el-input-number .el-input__wrapper.is-disabled) {
  background: rgba(30, 30, 30, 0.6);
  border-color: rgba(144, 147, 153, 0.3);
}

.threshold-dialog :deep(.el-input-number .el-input__inner) {
  color: #E4E7ED;
}

.threshold-dialog :deep(.el-input-number .el-input__inner.is-disabled) {
  color: rgba(144, 147, 153, 0.6);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #E4E7ED;
  margin-bottom: 8px;
  padding: 8px 12px;
  background: rgba(64, 158, 255, 0.1);
  border-left: 3px solid #409EFF;
  border-radius: 4px;
}

.section-icon {
  font-size: 16px;
}

.unit {
  margin-left: 8px;
  color: #909399;
  font-size: 13px;
}

.switch-row :deep(.el-switch__core) {
  background: rgba(144, 147, 153, 0.5);
}

.switch-row :deep(.el-switch.is-checked .el-switch__core) {
  background: #67C23A;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.reset-btn {
  background: rgba(230, 162, 60, 0.2);
  border: 1px solid #E6A23C;
  color: #E6A23C;
}

.reset-btn:hover {
  background: rgba(230, 162, 60, 0.3) !important;
  color: #E6A23C !important;
}

.save-btn {
  background: linear-gradient(135deg, #409EFF 0%, #667eea 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(64, 158, 255, 0.4);
}

.save-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(64, 158, 255, 0.6);
}

.threshold-dialog :deep(.el-button) {
  background: rgba(45, 45, 45, 0.9);
  border: 1px solid rgba(64, 158, 255, 0.3);
  color: #E4E7ED;
}

.threshold-dialog :deep(.el-button:hover) {
  background: rgba(64, 158, 255, 0.2);
  border-color: #409EFF;
  color: #E4E7ED;
}
</style>
