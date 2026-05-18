const STORAGE_KEY = 'iot_threshold_config'

const DEFAULT_THRESHOLD = {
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
}

export function getThresholdConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return JSON.parse(JSON.stringify(DEFAULT_THRESHOLD))
    }
    const saved = JSON.parse(raw)
    return {
      temperature: { ...DEFAULT_THRESHOLD.temperature, ...saved.temperature },
      humidity: { ...DEFAULT_THRESHOLD.humidity, ...saved.humidity }
    }
  } catch (e) {
    console.error('读取阈值配置失败:', e)
    return JSON.parse(JSON.stringify(DEFAULT_THRESHOLD))
  }
}

export function saveThresholdConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    return true
  } catch (e) {
    console.error('保存阈值配置失败:', e)
    return false
  }
}

export function resetThresholdConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (e) {
    console.error('重置阈值配置失败:', e)
    return false
  }
}

export function isTemperatureAlert(value, config) {
  const t = config.temperature
  if (!t.enabled) return false
  return value < t.min || value > t.max
}

export function isHumidityAlert(value, config) {
  const h = config.humidity
  if (!h.enabled) return false
  return value < h.min || value > h.max
}
