// ============================================================================
// 腳踏車智慧車燈系統 v2.6.6-BLE (BLE MTU 128 / 配對碼驗證 / 防盜不斷開 BLE 與手機即時警報 / 多星系 GNSS)
// 功能：方向燈回正自動關 / 雙黃燈 / 光敏+手動尾燈&照地燈 / 雙霍爾煞車+ESS急煞爆閃
//       MPU6050熱插拔重連 / 深度休眠防盜 / 5分鐘忘關機深睡秒醒 / 開機自檢 / 摔車摩斯SOS
// ============================================================================
#include <Wire.h>
#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <math.h>
#include "esp_sleep.h"
#include "driver/rtc_io.h"
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>
#include <sys/time.h>

// ================= 1. 腳位定義 =================
const int PIN_SDA         = 21; // MPU6050 SDA
const int PIN_SCL         = 22; // MPU6050 SCL
const int PIN_MPU_INT     = 34; // MPU6050 INT 喚醒腳 (防盜 ＋ 牽車秒醒共用)
const int PIN_LIGHT_AO    = 35; // 4 針光敏模組 AO (DO 空接)
const int PIN_BTN_LEFT    = 32; // 左按鈕 (單獨長按 2 秒：啟動防盜深度休眠)
const int PIN_BTN_RIGHT   = 33; // 右按鈕 (單獨長按 1.2 秒：切換尾燈 自動/開/關)
const int PIN_BUZZER_MOS  = 25; // MOS #4：5V 蜂鳴器（DC+ 共用 +5V 匯流排）
const int PIN_LED_LEFT    = 26; // MOS #1：左方向燈
const int PIN_LED_RIGHT   = 27; // MOS #2：右方向燈
const int PIN_BTN_BRAKE_L = 14; // 左煞車 3144 霍爾 DO
const int PIN_BTN_BRAKE_R = 19; // 右煞車 3144 霍爾 DO
const int PIN_LED_BRAKE   = 18; // MOS #3：車尾紅燈＋白光照地燈 (尾燈30% / 煞車100% / 急煞爆閃)

// ================= 2. 參數微調區 =================
const bool  BUZZER_ACTIVE_LOW        = false;
const float GYRO_Z_SIGN              = 1.0;

// ================= 2B. BLE Android 伴侶、配對碼驗證與防盜不斷線設定 =================
#define BLE_DEVICE_NAME       "ESP32_BikeLight_v26"
#define BLE_SERVICE_UUID      "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define BLE_CHAR_TELEMETRY    "beb5483e-36e1-4688-b7f5-ea07361b26a8"
#define BLE_CHAR_PHONE_SYNC   "cba1d466-344c-4be3-ab3f-189f80dd7518"
#define BLE_CHAR_COMMAND      "d3e60001-36e1-4688-b7f5-ea07361b26a8"

const char* BLE_PAIRING_PIN = "1145"; // 4~8 碼配對碼：對不上僅維持連線、不傳輸任何資料

BLEServer*         pBleServer    = nullptr;
BLECharacteristic* pTelemetryChr = nullptr;
volatile bool bleConnected         = false;
volatile bool blePinVerified       = false; // 配對碼通過才傳送遙測與接受指令
volatile bool pendingCancelSos     = false;
volatile bool pendingRemoteArm     = false;
volatile bool pendingRemoteDisarm  = false;
float  phoneGpsSpeedKmh  = 0.0f;   // 來自 Android 多星系 GNSS 融合的即時時速 (km/h)
int    phoneGnssSats     = 0;      // 多星系 GNSS 參與定位之衛星顆數 (GPS/GLO/GAL/BDS/QZSS)
float  phoneGnssAccM     = 99.0f;  // 多星系 GNSS 水平定位精度 (±m)
bool   phoneTimeSynced   = false;  // 是否已同步手機 Unix 時間到 ESP32 RTC
unsigned long lastBleNotifyMs = 0;

// --- 【v2.5.1 更新】摔車倒地摩斯密碼 SOS (... --- ...) 設定 ---
const float         CRASH_TILT_DEG   = 65.0;   // 車身傾倒超過 65 度視為倒地
const float         UPRIGHT_TILT_DEG = 35.0;   // 車身扶正小於 35 度自動解除 SOS
const unsigned long CRASH_HOLD_MS    = 5000;   // 倒地持續 5 秒觸發 SOS 求救
// 摩斯密碼 SOS (... --- ...) 18 步時間表 (偶數步=亮燈+響，奇數步=滅燈+靜音)
const uint16_t SOS_PATTERN_MS[18] = {
  120, 120, 120, 120, 120, 280, // S (...) 三短音
  360, 120, 360, 120, 360, 280, // O (---) 三長音
  120, 120, 120, 120, 120, 700  // S (...) 三短音 ＋ 循環停頓
};

// --- 忘關機自動深睡 ＋ 牽車秒醒設定 ---
const unsigned long IDLE_SLEEP_MS    = 300000; // 靜止 5 分鐘自動進省電深睡
const float IDLE_MOTION_GYRO_TH      = 4.0;

// --- 深度休眠防盜設定 (MPU6050 INT -> GPIO 34) ---
const unsigned long ARM_HOLD_MS            = 2000;   // 長按左鍵 2 秒進入防盜警戒
const uint8_t       ALARM_MOTION_THR       = 2;      // 喚醒晃動靈敏度 (1最敏，建議 2~4)
const uint8_t       ALARM_MOTION_DUR       = 2;
const unsigned long ALARM_GRACE_MS         = 3000;   // 動車喚醒後 3 秒緩衝 (雙鍵或手機解除)
const unsigned long ALARM_SIREN_MS         = 15000;  // 未解除則狂叫爆閃 15 秒後再回警戒
const unsigned long THEFT_BEACON_PERIOD_MS = 5000;   // 防盜警戒時每 5 秒閃一下尾燈
const unsigned long THEFT_BEACON_ON_MS     = 200;    // 防盜尾燈提示單次亮燈 200ms
const uint8_t       PWM_THEFT_BEACON       = 26;     // 防盜 5 秒尾燈提示亮度 10% (255 × 10%)

// --- 尾燈與照地燈設定 (手動長按右鍵 ＋ 光敏 AO 數值雙門檻) ---
const bool          LIGHT_DARK_IS_HIGH = true;
const int           DARK_ENTER_TH      = 2400;
const int           DARK_EXIT_TH       = 1800;
const unsigned long LIGHT_HOLD_MS      = 5000;
const uint8_t       PWM_TAIL           = 75;   // 尾燈與照地燈約 30% 亮度
const unsigned long TAIL_HOLD_MS       = 1200; // 長按右鍵 1.2 秒切換尾燈模式

// --- 雙邊 3144 霍爾煞車 ＋ ESS 急煞爆閃設定 ---
const bool  BRAKE_SWITCH_ACTIVE_LOW    = true; // 平常離開、捏靠近亮燈 = true
const bool  BRAKE_USE_X_AXIS           = true;
const float BRAKE_AXIS_SIGN            = 1.0;
const float HARD_BRAKE_THRESHOLD       = 3.5;  // 急煞門檻 (m/s²)
const unsigned long HARD_BRAKE_HOLD_MS = 100;
const unsigned long ESS_MIN_FLASH_MS   = 1500;
const unsigned long ESS_BLINK_MS       = 80;

// --- 方向燈與雙黃燈設定 ---
const unsigned long HAZARD_HOLD_MS     = 400;
const bool          HAZARD_BUZZER      = false;
const float GYRO_DEADZONE              = 2.0;
const float START_TURN_ANGLE           = 40.0;
const float FINISH_TURN_ANGLE          = 55.0;
const float STRAIGHT_RATE              = 10.0;
const unsigned long STRAIGHT_HOLD_MS   = 800;
const unsigned long MAX_SIGNAL_MS      = 120000; // 120 秒保底關閉
const unsigned long BLINK_INTERVAL_MS  = 400;
const unsigned long BUZZER_BEEP_MS     = 45; // 方向燈同步短音提示 (5V 有源蜂鳴器清脆「滴」聲)

// ================= 3. 系統變數 (RTC 記憶區深度休眠不遺失) =================
enum SleepType { SLEEP_NONE, SLEEP_THEFT, SLEEP_IDLE };
RTC_DATA_ATTR SleepType lastSleepType = SLEEP_NONE;
RTC_DATA_ATTR bool  hasSavedOffset    = false;
RTC_DATA_ATTR float savedGxOffset     = 0.0;
RTC_DATA_ATTR float savedGzOffset     = 0.0;
RTC_DATA_ATTR float savedUpAx         = 0.0;
RTC_DATA_ATTR float savedUpAy         = 0.0;
RTC_DATA_ATTR float savedUpAz         = 9.8;

Adafruit_MPU6050 mpu;
bool mpuOnline = false;

enum TurnState { OFF, LEFT_WAIT, LEFT_TURNING, RIGHT_WAIT, RIGHT_TURNING, HAZARD };
TurnState currentState = OFF;

enum TailMode { TAIL_AUTO, TAIL_FORCE_ON, TAIL_FORCE_OFF };
TailMode tailMode = TAIL_AUTO;

enum TheftBleState { THEFT_OFF, THEFT_ARMED, THEFT_GRACE, THEFT_ALARM };
TheftBleState theftBleState = THEFT_OFF;
bool          theftFlashOn  = false;
bool          theftBeaconOn = false;
unsigned long theftStateTimer = 0;
unsigned long lastTheftFlash  = 0;

float gx_offset = 0, gz_offset = 0, turnAngle = 0;
float upAx = 0, upAy = 0, upAz = 9.8; // 立車時的 3D 重力基準向量
float fAx = 0, fAy = 0, fAz = 9.8;    // 低通濾波後的三軸加速度

// 摔車倒地摩斯密碼 SOS 狀態
bool    crashSosActive = false;
bool    crashFlashOn   = false;
uint8_t sosStep        = 0;
unsigned long crashTiltTimer = 0;
unsigned long lastCrashBlink = 0;

bool isDark = false;
int currentDarkness = 0;
unsigned long lastLightRead = 0, lightChangeTimer = 0;

float accelBaseline = 0, filteredAccel = 0;
bool isBraking = false, essActive = false, essLedOn = false;
unsigned long hardBrakeTimer = 0, essEndTime = 0, lastEssBlink = 0;

unsigned long lastActivityTime = 0;
unsigned long lastSensorTime = 0, lastHealthCheck = 0, straightTimer = 0;
unsigned long signalStartTime = 0, lastBlinkTime = 0, buzzerStartTime = 0;
unsigned long lastPrintTime = 0, bothHoldTimer = 0, leftHoldTimer = 0, rightHoldTimer = 0;
unsigned long ignorePressUntil = 0;

bool ledOn = false, buzzerActive = false;
bool bothTriggered = false, leftLongTriggered = false, rightLongTriggered = false;

struct Button {
  int pin;
  bool lastReading;
  bool stableState;
  unsigned long lastDebounceTime;
};
Button btnLeft   = {PIN_BTN_LEFT,    HIGH, HIGH, 0};
Button btnRight  = {PIN_BTN_RIGHT,   HIGH, HIGH, 0};
Button btnBrakeL = {PIN_BTN_BRAKE_L, HIGH, HIGH, 0};
Button btnBrakeR = {PIN_BTN_BRAKE_R, HIGH, HIGH, 0};

// ================= 輔助函式 =================
void setBuzzer(bool on) { digitalWrite(PIN_BUZZER_MOS, BUZZER_ACTIVE_LOW ? !on : on); }

void triggerShortBeep() {
  setBuzzer(true); buzzerActive = true; buzzerStartTime = millis();
}

void beepCount(int n, int onMs = 35, int offMs = 70) {
  buzzerActive = false;
  for (int i = 0; i < n; i++) {
    setBuzzer(true); delay(onMs); setBuzzer(false);
    if (i < n - 1) delay(offMs);
  }
}

int readDarkness() {
  int raw = analogRead(PIN_LIGHT_AO);
  return LIGHT_DARK_IS_HIGH ? raw : (4095 - raw);
}

bool isTailLightOn() {
  if (tailMode == TAIL_FORCE_ON)  return true;
  if (tailMode == TAIL_FORCE_OFF) return false;
  return isDark;
}

void updateBrakeTailLed() {
  if (crashSosActive) {
    analogWrite(PIN_LED_BRAKE, crashFlashOn ? 255 : 0);
  } else if (isBraking) {
    analogWrite(PIN_LED_BRAKE, (essActive && mpuOnline) ? (essLedOn ? 255 : 0) : 255);
  } else {
    analogWrite(PIN_LED_BRAKE, isTailLightOn() ? PWM_TAIL : 0);
  }
}

// 開機三燈迎賓掃描自檢 (左 ➔ 中紅白 ➔ 右 ➔ 全閃)
void welcomeSweep() {
  Serial.println("✨ 執行開機三燈迎賓自檢掃描...");
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  analogWrite(PIN_LED_BRAKE,  0);
  delay(80);

  digitalWrite(PIN_LED_LEFT, HIGH);
  setBuzzer(true); delay(25); setBuzzer(false);
  delay(100);
  digitalWrite(PIN_LED_LEFT, LOW);

  analogWrite(PIN_LED_BRAKE, 255);
  delay(125);
  analogWrite(PIN_LED_BRAKE, 0);

  digitalWrite(PIN_LED_RIGHT, HIGH);
  setBuzzer(true); delay(25); setBuzzer(false);
  delay(100);
  digitalWrite(PIN_LED_RIGHT, LOW);
  delay(70);

  digitalWrite(PIN_LED_LEFT,  HIGH);
  digitalWrite(PIN_LED_RIGHT, HIGH);
  analogWrite(PIN_LED_BRAKE,  255);
  setBuzzer(true); delay(40); setBuzzer(false);
  delay(80);

  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  updateBrakeTailLed();
}

void startCrashSos() {
  crashSosActive = true;
  sosStep        = 0;
  crashFlashOn   = true; // 第 0 步為亮燈＋響蜂鳴器
  lastCrashBlink = millis();
  digitalWrite(PIN_LED_LEFT,  HIGH);
  digitalWrite(PIN_LED_RIGHT, HIGH);
  updateBrakeTailLed();
  setBuzzer(true);
  Serial.println("🆘 偵測到車輛倒地超過 5 秒！啟動摩斯密碼 SOS (... --- ...) 求救！");
}

void stopCrashSos() {
  if (!crashSosActive) return;
  crashSosActive = false;
  crashTiltTimer = 0;
  sosStep        = 0;
  setBuzzer(false);
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  updateBrakeTailLed();
  Serial.println("✅ 車身已扶正或手動取消，解除 SOS 求救！");
}

void cycleTailMode() {
  if (tailMode == TAIL_AUTO) {
    tailMode = TAIL_FORCE_ON; Serial.println("🔴 尾燈 -> 【手動開】");
    updateBrakeTailLed(); beepCount(2);
  } else if (tailMode == TAIL_FORCE_ON) {
    tailMode = TAIL_FORCE_OFF; Serial.println("⚫ 尾燈 -> 【手動關】");
    updateBrakeTailLed(); beepCount(3);
  } else {
    tailMode = TAIL_AUTO; Serial.println("🌙 尾燈 -> 【光敏自動】");
    updateBrakeTailLed(); beepCount(1);
  }
}

float getForwardAccel(sensors_event_t &a) {
  return BRAKE_USE_X_AXIS ? a.acceleration.x : a.acceleration.y;
}

void turnOffSignal() {
  currentState = OFF; turnAngle = 0; straightTimer = 0;
  ledOn = false; buzzerActive = false;
  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
  setBuzzer(false);
  Serial.println(">>> 方向燈關閉");
}

// ================= v2.6.6 BLE 防盜不斷線 (可從手機遠端開啟/關閉與推播警報) ＆ 配對碼驗證閘門 =================
float getTiltAngleDeg();

void pushBleTelemetryNow() {
  if (!bleConnected || !blePinVerified || pTelemetryChr == nullptr) return;
  char pkt[96];
  if (theftBleState != THEFT_OFF) {
    const char* almStr = (theftBleState == THEFT_ALARM) ? "ALARM"
      : (theftBleState == THEFT_GRACE) ? "GRACE" : "ARMED";
    snprintf(pkt, sizeof(pkt), "T=OFF;ALM=%s;B=0;S=0;M=OFF;A=%.0f;L=%d;P=86;AUTH=1",
      almStr, getTiltAngleDeg(), currentDarkness);
  } else {
    const char* tStr = (currentState == HAZARD) ? "HAZ"
      : (currentState == LEFT_WAIT || currentState == LEFT_TURNING) ? "L"
      : (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) ? "R" : "OFF";
    int bLvl = (isBraking && essActive) ? 2 : (isBraking ? 1 : 0);
    const char* mStr = (tailMode == TAIL_FORCE_ON) ? "ON" : (tailMode == TAIL_FORCE_OFF ? "OFF" : "AUTO");
    snprintf(pkt, sizeof(pkt), "T=%s;ALM=OFF;B=%d;S=%d;M=%s;A=%.0f;L=%d;P=86;AUTH=1",
      tStr, bLvl, crashSosActive ? 1 : 0, mStr, getTiltAngleDeg(), currentDarkness);
  }
  pTelemetryChr->setValue((uint8_t*)pkt, strlen(pkt));
  pTelemetryChr->notify();
  lastBleNotifyMs = millis();
}

void armBleTheftMode(bool withExitDelay) {
  stopCrashSos();
  turnOffSignal();
  analogWrite(PIN_LED_BRAKE, 0);
  setBuzzer(false);

  if (withExitDelay) {
    Serial.println("🔒 3 秒後進入【BLE 防盜警戒】（不斷開藍牙，可隨時由手機關閉或雙鍵解除）...");
    for (int i = 0; i < 3; i++) {
      if (pendingRemoteDisarm) {
        pendingRemoteDisarm = false;
        digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
        setBuzzer(false);
        updateBrakeTailLed();
        Serial.println("🔓 倒數期間收到手機關閉防盜指令，已取消上鎖");
        pushBleTelemetryNow();
        return;
      }
      digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
      setBuzzer(true); delay(60); setBuzzer(false); delay(190);
      digitalWrite(PIN_LED_LEFT, LOW);  digitalWrite(PIN_LED_RIGHT, LOW);
      for (int s = 0; s < 15; s++) {
        if (pendingRemoteDisarm) break;
        delay(50);
      }
    }
    if (pendingRemoteDisarm) {
      pendingRemoteDisarm = false;
      updateBrakeTailLed();
      Serial.println("🔓 倒數結束前收到手機關閉防盜指令，已取消上鎖");
      pushBleTelemetryNow();
      return;
    }
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
    delay(150);
  }

  theftBleState   = THEFT_ARMED;
  theftStateTimer = millis();
  theftFlashOn    = false;
  theftBeaconOn   = false;
  lastTheftFlash  = millis();
  Serial.println("🛡️ 已進入【BLE 防盜警戒】！BLE 保持連線，尾燈每 5 秒以 10% 亮度閃一下，可由手機關閉防盜");
  pushBleTelemetryNow();
}

void disarmBleTheftMode(const char* source) {
  bool wasArmed = (theftBleState != THEFT_OFF);
  theftBleState = THEFT_OFF;
  theftFlashOn  = false;
  theftBeaconOn = false;
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  setBuzzer(false);
  updateBrakeTailLed();
  lastActivityTime = millis();
  if (wasArmed) {
    Serial.print("🔓 防盜已解除（來源：");
    Serial.print(source);
    Serial.println("）");
    beepCount(2, 60, 60);
  }
  pushBleTelemetryNow();
}

bool verifyBlePin(const String& candidate) {
  size_t expectedLen = strlen(BLE_PAIRING_PIN);
  if (candidate.length() != expectedLen) return false;
  uint8_t diff = 0;
  for (size_t i = 0; i < expectedLen; i++) {
    diff |= (uint8_t)(candidate[i] ^ BLE_PAIRING_PIN[i]);
  }
  return diff == 0;
}

// ================= BLE GATT 回呼與初始化 (放在 enum/struct 與輔助函式之後以相容 Arduino 前處理器) =================
class BikeBleServerCb : public BLEServerCallbacks {
  void onConnect(BLEServer* s) override {
    bleConnected   = true;
    blePinVerified = false; // 剛連線先鎖定資料傳輸，等待手機送出 PIN=<配對碼>
    Serial.println("📱 BLE 裝置已連線（等待配對碼驗證，未驗證前不傳資料）");
  }
  void onDisconnect(BLEServer* s) override {
    bleConnected   = false;
    blePinVerified = false;
    Serial.println("📱 BLE 已斷線，重新開啟廣播等待重連");
    BLEDevice::startAdvertising();
  }
};

class PhoneSyncCb : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* ch) override {
    if (!blePinVerified) return; // 配對碼不符：僅連線不接收/不傳送任何資料
    // 接收格式：EPOCH=1765712800;SPD=24.6;SAT=26;ACC=1.8;ACK=0 (向下相容舊格式)
    String val = ch->getValue().c_str();
    int epIdx  = val.indexOf("EPOCH=");
    int spIdx  = val.indexOf("SPD=");
    int satIdx = val.indexOf("SAT=");
    int accIdx = val.indexOf("ACC=");
    int akIdx  = val.indexOf("ACK=");
    if (epIdx >= 0) {
      long epoch = val.substring(epIdx + 6).toInt();
      if (epoch > 1700000000L) {
        struct timeval tv;
        tv.tv_sec = epoch;
        tv.tv_usec = 0;
        settimeofday(&tv, nullptr);
        phoneTimeSynced = true;
      }
    }
    if (spIdx >= 0)  phoneGpsSpeedKmh = val.substring(spIdx + 4).toFloat();
    if (satIdx >= 0) phoneGnssSats    = val.substring(satIdx + 4).toInt();
    if (accIdx >= 0) phoneGnssAccM    = val.substring(accIdx + 4).toFloat();
    if (akIdx >= 0 && val.substring(akIdx + 4).toInt() == 1) pendingCancelSos = true;
  }
};

class BikeCmdCb : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* ch) override {
    String cmd = ch->getValue().c_str();
    cmd.trim();
    if (cmd.startsWith("PIN=")) {
      if (verifyBlePin(cmd.substring(4))) {
        blePinVerified = true;
        Serial.println("🔐 BLE 配對碼驗證通過，開始雙向傳輸車燈與 GNSS 資料");
      } else {
        blePinVerified = false;
        Serial.println("⛔ BLE 配對碼錯誤：維持連線但拒絕傳輸任何資料");
      }
      return;
    }
    if (!blePinVerified) {
      Serial.println("⛔ 未通過配對碼驗證，已忽略控制指令");
      return;
    }
    if (cmd == "CANCEL_SOS") {
      pendingCancelSos = true;
    } else if (cmd == "DISARM_THEFT" || cmd == "UNLOCK_ALARM") {
      pendingRemoteDisarm = true;
    } else if (cmd == "ARM_THEFT") {
      pendingRemoteArm = true;
    }
  }
};

void initBikeBle() {
  BLEDevice::init(BLE_DEVICE_NAME);
  BLEDevice::setMTU(128); // v2.6.6: 擴大 ATT MTU 至 128 bytes，避免防盜狀態 ALM= 被預設 20 bytes 截斷
  pBleServer = BLEDevice::createServer();
  pBleServer->setCallbacks(new BikeBleServerCb());
  BLEService* svc = pBleServer->createService(BLE_SERVICE_UUID);
  pTelemetryChr = svc->createCharacteristic(
    BLE_CHAR_TELEMETRY, BLECharacteristic::PROPERTY_READ | BLECharacteristic::PROPERTY_NOTIFY
  );
  pTelemetryChr->addDescriptor(new BLE2902());

  BLECharacteristic* syncChr = svc->createCharacteristic(
    BLE_CHAR_PHONE_SYNC, BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  syncChr->setCallbacks(new PhoneSyncCb());

  BLECharacteristic* cmdChr = svc->createCharacteristic(
    BLE_CHAR_COMMAND, BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  cmdChr->setCallbacks(new BikeCmdCb());

  svc->start();
  BLEAdvertising* adv = BLEDevice::getAdvertising();
  adv->addServiceUUID(BLE_SERVICE_UUID);
  adv->setScanResponse(true);
  BLEDevice::startAdvertising();
  Serial.println("📡 BLE GATT 廣播啟動完成（ESP32_BikeLight_v26 · MTU 128 · 需配對碼驗證）");
}

void startSignal(bool isLeft) {
  currentState = isLeft ? LEFT_WAIT : RIGHT_WAIT;
  turnAngle = 0; straightTimer = 0;
  signalStartTime = millis(); lastBlinkTime = millis(); ledOn = true;
  digitalWrite(PIN_LED_LEFT,  isLeft ? HIGH : LOW);
  digitalWrite(PIN_LED_RIGHT, isLeft ? LOW  : HIGH);
  triggerShortBeep();
  Serial.println(isLeft ? ">>> 開啟【左】方向燈" : ">>> 開啟【右】方向燈");
}

void startHazard() {
  currentState = HAZARD; turnAngle = 0; straightTimer = 0;
  buzzerActive = false; leftLongTriggered = true; rightLongTriggered = true; ledOn = true;
  digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
  beepCount(2); lastBlinkTime = millis();
  Serial.println(">>> ⚠️ 開啟【雙黃警示燈】");
}

bool updateButton(Button &btn, unsigned long debounceMs = 40) {
  bool reading = digitalRead(btn.pin);
  if (reading != btn.lastReading) btn.lastDebounceTime = millis();
  btn.lastReading = reading;
  if ((millis() - btn.lastDebounceTime) > debounceMs) {
    if (reading != btn.stableState) {
      btn.stableState = reading;
      if (btn.stableState == LOW) return true;
    }
  }
  return false;
}

bool isMpuHealthy() {
  Wire.beginTransmission(0x68); Wire.write(0x6B);
  if (Wire.endTransmission(false) != 0) return false;
  if (Wire.requestFrom((uint8_t)0x68, (uint8_t)1) != 1) return false;
  return !(Wire.read() & 0x40);
}

// 計算車身相對於立車基準的 3D 傾角 (0~180度，不受安裝角度影響)
float getTiltAngleDeg() {
  float magNow = sqrt(fAx * fAx + fAy * fAy + fAz * fAz);
  float magUp  = sqrt(upAx * upAx + upAy * upAy + upAz * upAz);
  if (magNow < 2.0 || magUp < 2.0) return 0.0;
  float cosVal = (fAx * upAx + fAy * upAy + fAz * upAz) / (magNow * magUp);
  if (cosVal > 1.0)  cosVal = 1.0;
  if (cosVal < -1.0) cosVal = -1.0;
  return acos(cosVal) * 57.29578;
}

void calibrateMPU() {
  Serial.println("正在校正 MPU6050...");
  digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
  float sumGx = 0, sumGz = 0, sumAcc = 0, maxAbsGz = 0;
  float sumAx = 0, sumAy = 0, sumAz = 0;
  sensors_event_t a, g, temp;
  for (int i = 0; i < 200; i++) {
    mpu.getEvent(&a, &g, &temp);
    float gx = g.gyro.x * 57.29578;
    float gz = g.gyro.z * 57.29578;
    if (abs(gz) > maxAbsGz) maxAbsGz = abs(gz);
    sumGx += gx; sumGz += gz; sumAcc += getForwardAccel(a);
    sumAx += a.acceleration.x; sumAy += a.acceleration.y; sumAz += a.acceleration.z;
    delay(5);
  }
  if (maxAbsGz < 15.0 || !hasSavedOffset) {
    gx_offset = sumGx / 200.0; gz_offset = sumGz / 200.0;
    upAx = sumAx / 200.0; upAy = sumAy / 200.0; upAz = sumAz / 200.0;
    savedGxOffset = gx_offset; savedGzOffset = gz_offset;
    savedUpAx = upAx; savedUpAy = upAy; savedUpAz = upAz;
    hasSavedOffset = true;
    Serial.println("MPU6050 靜止校正完成！");
  } else {
    gx_offset = savedGxOffset; gz_offset = savedGzOffset;
    upAx = savedUpAx; upAy = savedUpAy; upAz = savedUpAz;
    Serial.println("⚡ 偵測牽車移動中，自動沿用上次靜止基準！");
  }
  fAx = upAx; fAy = upAy; fAz = upAz;
  accelBaseline = sumAcc / 200.0; filteredAccel = accelBaseline;
  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);

  welcomeSweep(); // 校正完成執行迎賓掃描自檢
}

bool initAndCalibrateMPU() {
  Wire.end(); delay(30); Wire.begin(PIN_SDA, PIN_SCL);
  if (!mpu.begin()) return false;
  mpu.enableCycle(false);
  mpu.setGyroStandby(false, false, false);
  mpu.setTemperatureStandby(false);
  mpu.setMotionInterrupt(false);
  mpu.setHighPassFilter(MPU6050_HIGHPASS_DISABLE);
  mpu.setAccelerometerRange(MPU6050_RANGE_4_G);
  mpu.setGyroRange(MPU6050_RANGE_500_DEG);
  mpu.setFilterBandwidth(MPU6050_BAND_21_HZ);
  delay(200);
  calibrateMPU();
  turnAngle = 0; straightTimer = 0; essActive = false; hardBrakeTimer = 0;
  crashSosActive = false; crashTiltTimer = 0;
  lastSensorTime = millis();
  return true;
}

// ================= 深度休眠核心 (防盜休眠 ＆ 靜止自動深睡) =================
void enterDeepSleepMode(SleepType mode, bool withExitDelay) {
  stopCrashSos();
  turnOffSignal();
  analogWrite(PIN_LED_BRAKE, 0);

  Wire.begin(PIN_SDA, PIN_SCL);
  if (!mpu.begin()) {
    Serial.println("❌ 找不到 MPU6050，取消進入深睡！");
    beepCount(4, 50, 50);
    return;
  }

  if (mode == SLEEP_THEFT && withExitDelay) {
    Serial.println("🔒 3 秒後進入【深度休眠防盜】，請放開車子...");
    for (int i = 0; i < 3; i++) {
      digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
      setBuzzer(true); delay(60); setBuzzer(false); delay(190);
      digitalWrite(PIN_LED_LEFT, LOW);  digitalWrite(PIN_LED_RIGHT, LOW);
      delay(750);
    }
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
    delay(200);
  } else if (mode == SLEEP_IDLE) {
    Serial.println("😴 靜止滿 5 分鐘！自動關閉 BLE 與尾燈，進入【省電深睡】(下次牽車秒醒)");
    analogWrite(PIN_LED_BRAKE, 0);
    beepCount(1, 25, 0);
    delay(150);
  }

  mpu.setAccelerometerRange(MPU6050_RANGE_2_G);
  mpu.setHighPassFilter(MPU6050_HIGHPASS_0_63_HZ);
  mpu.setInterruptPinPolarity(false);
  mpu.setInterruptPinLatch(true);
  mpu.setMotionDetectionThreshold(ALARM_MOTION_THR);
  mpu.setMotionDetectionDuration(ALARM_MOTION_DUR);
  mpu.setMotionInterrupt(true);
  mpu.setGyroStandby(true, true, true);
  mpu.setTemperatureStandby(true);
  mpu.setCycleRate(MPU6050_CYCLE_20_HZ);
  mpu.enableCycle(true);
  delay(50);
  mpu.getMotionInterruptStatus();

  lastSleepType = mode;
  esp_sleep_enable_ext0_wakeup((gpio_num_t)PIN_MPU_INT, 1);

  esp_sleep_pd_config(ESP_PD_DOMAIN_RTC_PERIPH, ESP_PD_OPTION_ON);
  rtc_gpio_pullup_en((gpio_num_t)PIN_BTN_LEFT);  rtc_gpio_pulldown_dis((gpio_num_t)PIN_BTN_LEFT);
  rtc_gpio_pullup_en((gpio_num_t)PIN_BTN_RIGHT); rtc_gpio_pulldown_dis((gpio_num_t)PIN_BTN_RIGHT);
  uint64_t btnMask = (1ULL << PIN_BTN_LEFT) | (1ULL << PIN_BTN_RIGHT);
  esp_sleep_enable_ext1_wakeup(btnMask, ESP_EXT1_WAKEUP_ALL_LOW);

  bleConnected = false; blePinVerified = false;
  BLEDevice::getAdvertising()->stop();
  BLEDevice::deinit(false); // 5 分鐘深睡徹底關閉 BLE 射頻與尾燈確保極致省電
  Serial.flush();
  esp_deep_sleep_start();
}

void handleTheftWakeup() {
  Serial.println("🚨 偵測到動車！3 秒內雙鍵同按可解除防盜...");
  beepCount(2, 40, 60);

  unsigned long start = millis();
  while (millis() - start < ALARM_GRACE_MS) {
    if (digitalRead(PIN_BTN_LEFT) == LOW && digitalRead(PIN_BTN_RIGHT) == LOW) {
      lastSleepType = SLEEP_NONE;
      Serial.println("🔓 車主解鎖成功！");
      beepCount(2, 60, 60);
      while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
      return;
    }
    delay(20);
  }

  Serial.println("🚨🚨 防盜警報啟動！！");
  unsigned long alarmStart = millis();
  bool flashState = false;
  while (millis() - alarmStart < ALARM_SIREN_MS) {
    if (digitalRead(PIN_BTN_LEFT) == LOW && digitalRead(PIN_BTN_RIGHT) == LOW) {
      lastSleepType = SLEEP_NONE;
      digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
      analogWrite(PIN_LED_BRAKE, 0); setBuzzer(false);
      Serial.println("🔓 車主解除警報！");
      beepCount(2, 60, 60);
      while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
      return;
    }
    flashState = !flashState;
    digitalWrite(PIN_LED_LEFT,  flashState ? HIGH : LOW);
    digitalWrite(PIN_LED_RIGHT, flashState ? HIGH : LOW);
    analogWrite(PIN_LED_BRAKE,  flashState ? 255  : 0);
    setBuzzer(flashState);
    delay(120);
  }

  enterDeepSleepMode(SLEEP_THEFT, false);
}

// ================= Setup =================
void setup() {
  Serial.begin(115200);
  Serial.println("=== 腳踏車智慧車燈系統 v2.6.6-BLE ===");
  analogReadResolution(12);

  rtc_gpio_deinit((gpio_num_t)PIN_BTN_LEFT);
  rtc_gpio_deinit((gpio_num_t)PIN_BTN_RIGHT);
  rtc_gpio_deinit((gpio_num_t)PIN_MPU_INT);

  pinMode(PIN_MPU_INT,     INPUT);
  pinMode(PIN_LIGHT_AO,    INPUT);
  pinMode(PIN_BTN_LEFT,    INPUT_PULLUP);
  pinMode(PIN_BTN_RIGHT,   INPUT_PULLUP);
  pinMode(PIN_BTN_BRAKE_L, INPUT_PULLUP);
  pinMode(PIN_BTN_BRAKE_R, INPUT_PULLUP);
  pinMode(PIN_LED_LEFT,    OUTPUT);
  pinMode(PIN_LED_RIGHT,   OUTPUT);
  pinMode(PIN_LED_BRAKE,   OUTPUT);
  pinMode(PIN_BUZZER_MOS,  OUTPUT);

  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
  analogWrite(PIN_LED_BRAKE, 0); setBuzzer(false);

  esp_sleep_wakeup_cause_t reason = esp_sleep_get_wakeup_cause();
  if (lastSleepType == SLEEP_THEFT && reason == ESP_SLEEP_WAKEUP_EXT0) {
    handleTheftWakeup();
  } else if (lastSleepType == SLEEP_THEFT && reason == ESP_SLEEP_WAKEUP_EXT1) {
    lastSleepType = SLEEP_NONE;
    Serial.println("🔓 雙鍵喚醒解除防盜！");
    beepCount(2, 60, 60);
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
  } else if (lastSleepType == SLEEP_IDLE && (reason == ESP_SLEEP_WAKEUP_EXT0 || reason == ESP_SLEEP_WAKEUP_EXT1)) {
    lastSleepType = SLEEP_NONE;
    Serial.println("👋 牽車自動喚醒！歡迎回來騎車");
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
  } else {
    lastSleepType = SLEEP_NONE;
  }

  long lightSum = 0;
  for (int i = 0; i < 10; i++) { lightSum += readDarkness(); delay(5); }
  currentDarkness = lightSum / 10;
  isDark = (currentDarkness > DARK_ENTER_TH);
  updateBrakeTailLed();

  Wire.begin(PIN_SDA, PIN_SCL); delay(300);
  mpuOnline = initAndCalibrateMPU();
  if (!mpuOnline) {
    Serial.println("⚠️ 未偵測到 MPU6050！暫以純手動模式啟動");
    welcomeSweep();
  }
  initBikeBle(); // 啟動 BLE GATT 服務供 Android 懸浮儀表與摔車通報連線
  lastSensorTime = lastHealthCheck = lastLightRead = lastActivityTime = millis();
}

// ================= Loop =================
void loop() {
  unsigned long now = millis();

  // 0. 處理來自手機 BLE 的遠端非阻塞指令 (已在 GATT 回呼完成配對碼驗證)
  if (pendingCancelSos) {
    pendingCancelSos = false;
    stopCrashSos();
  }
  if (pendingRemoteDisarm) {
    pendingRemoteDisarm = false;
    disarmBleTheftMode("手機 BLE 遠端");
  }
  if (pendingRemoteArm) {
    pendingRemoteArm = false;
    if (theftBleState == THEFT_OFF) armBleTheftMode(true);
  }

  // 0A. 每 200ms 讀光敏 (5 秒防路燈干擾)
  if (now - lastLightRead >= 200) {
    lastLightRead = now;
    currentDarkness = (currentDarkness * 3 + readDarkness()) / 4;
    if (!isDark) {
      if (currentDarkness > DARK_ENTER_TH) {
        if (lightChangeTimer == 0) lightChangeTimer = now;
        if (now - lightChangeTimer >= LIGHT_HOLD_MS) {
          isDark = true; lightChangeTimer = 0;
          if (tailMode == TAIL_AUTO) { Serial.println("🌙 天黑開尾燈＋照地燈"); updateBrakeTailLed(); }
        }
      } else lightChangeTimer = 0;
    } else {
      if (currentDarkness < DARK_EXIT_TH) {
        if (lightChangeTimer == 0) lightChangeTimer = now;
        if (now - lightChangeTimer >= LIGHT_HOLD_MS) {
          isDark = false; lightChangeTimer = 0;
          if (tailMode == TAIL_AUTO) { Serial.println("☀️ 天亮關尾燈＋照地燈"); updateBrakeTailLed(); }
        }
      } else lightChangeTimer = 0;
    }
  }

  // 0B. 每 500ms 檢查 MPU6050 熱插拔自動重連 ＋ 5分鐘忘關機自動深睡
  if (now - lastHealthCheck >= 500) {
    lastHealthCheck = now;
    if (mpuOnline) {
      if (!isMpuHealthy()) {
        mpuOnline = false; essActive = false; turnAngle = 0; straightTimer = 0; hardBrakeTimer = 0;
        stopCrashSos();
        updateBrakeTailLed();
        Serial.println("⚠️ MPU6050 斷線，暫轉手動模式...");
      } else if (currentState == OFF && !isBraking && !crashSosActive && theftBleState == THEFT_OFF && (now - lastActivityTime >= IDLE_SLEEP_MS)) {
        enterDeepSleepMode(SLEEP_IDLE, false);
      }
    } else {
      Wire.end(); Wire.begin(PIN_SDA, PIN_SCL);
      Wire.beginTransmission(0x68);
      if (Wire.endTransmission() == 0) {
        delay(250);
        if (initAndCalibrateMPU()) {
          mpuOnline = true;
          lastActivityTime = millis();
          Serial.println("✅ MPU6050 自動重連完成！");
        }
      }
    }
  }

  // 1. 按鈕與雙霍爾煞車更新
  bool leftPressed  = updateButton(btnLeft,  40);
  bool rightPressed = updateButton(btnRight, 40);
  updateButton(btnBrakeL, 20);
  updateButton(btnBrakeR, 20);

  // 1A. 若處於【BLE 防盜警戒 / 緩衝 / 警報】模式：保持 BLE 連線，不執行一般燈號操作
  if (theftBleState != THEFT_OFF) {
    // 實體雙鍵同按立即解除防盜（與手機遠端 DISARM_THEFT 並行）
    if (btnLeft.stableState == LOW && btnRight.stableState == LOW) {
      disarmBleTheftMode("實體雙鍵");
      bothTriggered = true;
      ignorePressUntil = now + 500;
      return;
    }

    // 警戒待命期：尾燈每 5 秒以 10% 亮度閃一下警示 (200ms)，同時監測 MPU6050 晃動觸發 3 秒緩衝
    if (theftBleState == THEFT_ARMED) {
      bool beaconOn = ((now - theftStateTimer) % THEFT_BEACON_PERIOD_MS) < THEFT_BEACON_ON_MS;
      if (beaconOn != theftBeaconOn) {
        theftBeaconOn = beaconOn;
        analogWrite(PIN_LED_BRAKE, beaconOn ? PWM_THEFT_BEACON : 0);
      }
      if (mpuOnline && (now - lastSensorTime >= 50)) {
        lastSensorTime = now;
        sensors_event_t a, g, temp;
        mpu.getEvent(&a, &g, &temp);
        float gx = (g.gyro.x * 57.29578) - gx_offset;
        float gz = ((g.gyro.z * 57.29578) - gz_offset) * GYRO_Z_SIGN;
        float rawAccel = getForwardAccel(a);
        if (abs(gx) > 12.0 || abs(gz) > 12.0 || abs(rawAccel - accelBaseline) > 1.8) {
          theftBleState   = THEFT_GRACE;
          theftStateTimer = now;
          theftBeaconOn   = false;
          analogWrite(PIN_LED_BRAKE, PWM_TAIL);
          beepCount(2, 40, 60);
          Serial.println("🚨 防盜偵測到動車！3 秒內雙鍵同按或從手機解除...");
        }
      }
    } else if (theftBleState == THEFT_GRACE && (now - theftStateTimer >= ALARM_GRACE_MS)) {
      theftBleState   = THEFT_ALARM;
      theftStateTimer = now;
      lastTheftFlash  = now;
      theftFlashOn    = true;
      digitalWrite(PIN_LED_LEFT,  HIGH);
      digitalWrite(PIN_LED_RIGHT, HIGH);
      analogWrite(PIN_LED_BRAKE,  255);
      setBuzzer(true);
      Serial.println("🚨🚨 防盜警報啟動！（全車燈＋蜂鳴器 120ms 同步爆閃，BLE 保持連線可由手機解除）");
    } else if (theftBleState == THEFT_ALARM) {
      if (now - theftStateTimer >= ALARM_SIREN_MS) {
        digitalWrite(PIN_LED_LEFT,  LOW);
        digitalWrite(PIN_LED_RIGHT, LOW);
        analogWrite(PIN_LED_BRAKE,  0);
        setBuzzer(false);
        theftFlashOn    = false;
        theftBeaconOn   = false;
        theftBleState   = THEFT_ARMED;
        theftStateTimer = now;
        Serial.println("🛡️ 15 秒警報結束，返回 BLE 防盜警戒待命（尾燈每 5 秒閃一下）");
      } else if (now - lastTheftFlash >= 120) {
        lastTheftFlash = now;
        theftFlashOn   = !theftFlashOn;
        digitalWrite(PIN_LED_LEFT,  theftFlashOn ? HIGH : LOW);
        digitalWrite(PIN_LED_RIGHT, theftFlashOn ? HIGH : LOW);
        analogWrite(PIN_LED_BRAKE,  theftFlashOn ? 255  : 0);
        setBuzzer(theftFlashOn);
      }
    }

    // 防盜期間持續透過 BLE 10Hz 推播狀態（需已通過配對碼驗證，ALM 置前避免截斷）
    if (bleConnected && blePinVerified && pTelemetryChr != nullptr && (now - lastBleNotifyMs >= 100)) {
      pushBleTelemetryNow();
    }
    return;
  }

  if (btnLeft.stableState == LOW || btnRight.stableState == LOW) {
    lastActivityTime = now;
  }

  // 若正在摔車 SOS 求救中，按任一鍵可立即手動解除
  if (crashSosActive && (leftPressed || rightPressed)) {
    stopCrashSos();
    ignorePressUntil = now + 400;
    leftPressed = false; rightPressed = false;
  }

  bool brakeL = BRAKE_SWITCH_ACTIVE_LOW ? (btnBrakeL.stableState == LOW) : (btnBrakeL.stableState == HIGH);
  bool brakeR = BRAKE_SWITCH_ACTIVE_LOW ? (btnBrakeR.stableState == LOW) : (btnBrakeR.stableState == HIGH);
  bool brakeNow = brakeL || brakeR;
  if (brakeNow) lastActivityTime = now;

  if (brakeNow && !isBraking) {
    isBraking = true; essActive = false; hardBrakeTimer = 0;
    updateBrakeTailLed();
    Serial.println(brakeL && brakeR ? "🛑 [雙煞]" : (brakeL ? "🛑 [左煞]" : "🛑 [右煞]"));
  } else if (!brakeNow && isBraking) {
    isBraking = false; essActive = false; hardBrakeTimer = 0;
    updateBrakeTailLed();
  }

  // 1B. 雙鍵長按 0.4 秒：雙黃燈
  if (btnLeft.stableState == LOW && btnRight.stableState == LOW) {
    if (!bothTriggered) {
      if (bothHoldTimer == 0) bothHoldTimer = now;
      if (now - bothHoldTimer >= HAZARD_HOLD_MS) { startHazard(); bothTriggered = true; }
    }
  } else {
    bothHoldTimer = 0;
    if (btnLeft.stableState == HIGH && btnRight.stableState == HIGH) bothTriggered = false;
  }

  // 1C. 單獨長按【左鍵】2 秒：進入防盜模式（v2.6.6 保持 BLE 連線，可由手機開關並觸發手機警報聲）
  if (btnLeft.stableState == LOW && btnRight.stableState == HIGH) {
    if (!leftLongTriggered) {
      if (leftHoldTimer == 0) leftHoldTimer = now;
      if (now - leftHoldTimer >= ARM_HOLD_MS) {
        leftLongTriggered = true;
        armBleTheftMode(true);
      }
    }
  } else {
    leftHoldTimer = 0;
    if (btnLeft.stableState == HIGH) leftLongTriggered = false;
  }

  // 1D. 單獨長按【右鍵】1.2 秒：切換尾燈模式 (自動/開/關)
  if (btnRight.stableState == LOW && btnLeft.stableState == HIGH) {
    if (!rightLongTriggered) {
      if (rightHoldTimer == 0) rightHoldTimer = now;
      if (now - rightHoldTimer >= TAIL_HOLD_MS) {
        rightLongTriggered = true;
        if (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) turnOffSignal();
        cycleTailMode();
      }
    }
  } else {
    rightHoldTimer = 0;
    if (btnRight.stableState == HIGH) rightLongTriggered = false;
  }

  // 1E. 左右單鍵短按
  if (now >= ignorePressUntil) {
    if (leftPressed) {
      if (currentState == HAZARD) { turnOffSignal(); ignorePressUntil = now + 300; bothTriggered = true; }
      else if (currentState == LEFT_WAIT || currentState == LEFT_TURNING) turnOffSignal();
      else startSignal(true);
    } else if (rightPressed) {
      if (currentState == HAZARD) { turnOffSignal(); ignorePressUntil = now + 300; bothTriggered = true; }
      else if (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) turnOffSignal();
      else startSignal(false);
    }
  }

  // 2. 蜂鳴器短音結束 (非 SOS 時)
  if (!crashSosActive && buzzerActive && (now - buzzerStartTime >= BUZZER_BEEP_MS)) {
    setBuzzer(false); buzzerActive = false;
  }

  // 3. 燈號閃爍控制 (若觸發摔車 SOS 則執行非阻塞摩斯密碼 ... --- ... 全車求救！)
  if (crashSosActive) {
    if (now - lastCrashBlink >= SOS_PATTERN_MS[sosStep]) {
      lastCrashBlink = now;
      sosStep = (sosStep + 1) % 18;
      crashFlashOn = (sosStep % 2 == 0); // 偶數步 ON (亮燈+響)，奇數步 OFF (滅燈+靜音)
      digitalWrite(PIN_LED_LEFT,  crashFlashOn ? HIGH : LOW);
      digitalWrite(PIN_LED_RIGHT, crashFlashOn ? HIGH : LOW);
      updateBrakeTailLed();
      setBuzzer(crashFlashOn);
    }
  } else {
    // 3A. ESS 急煞爆閃
    if (isBraking && essActive && mpuOnline) {
      if (now >= essEndTime) { essActive = false; updateBrakeTailLed(); }
      else if (now - lastEssBlink >= ESS_BLINK_MS) {
        lastEssBlink = now; essLedOn = !essLedOn; updateBrakeTailLed();
      }
    }

    // 3B. 方向燈 / 雙黃燈閃爍
    if (currentState != OFF) {
      if (currentState != HAZARD && (now - signalStartTime >= MAX_SIGNAL_MS)) {
        Serial.println("⏰ 超過 120 秒自動關閉"); turnOffSignal();
      } else if (now - lastBlinkTime >= BLINK_INTERVAL_MS) {
        lastBlinkTime = now; ledOn = !ledOn;
        if (currentState == HAZARD) {
          digitalWrite(PIN_LED_LEFT,  ledOn ? HIGH : LOW);
          digitalWrite(PIN_LED_RIGHT, ledOn ? HIGH : LOW);
          if (ledOn && HAZARD_BUZZER) triggerShortBeep();
        } else {
          bool isLeft = (currentState == LEFT_WAIT || currentState == LEFT_TURNING);
          digitalWrite(PIN_LED_LEFT,  (ledOn && isLeft)  ? HIGH : LOW);
          digitalWrite(PIN_LED_RIGHT, (ledOn && !isLeft) ? HIGH : LOW);
          if (ledOn) triggerShortBeep();
        }
      }
    }
  }

  // 4. 每 10ms (100Hz) 讀取 MPU6050
  if (now - lastSensorTime >= 10) {
    float dt = (now - lastSensorTime) / 1000.0;
    lastSensorTime = now;
    if (mpuOnline) {
      sensors_event_t a, g, temp;
      mpu.getEvent(&a, &g, &temp);

      float gx = (g.gyro.x * 57.29578) - gx_offset;
      float gz = ((g.gyro.z * 57.29578) - gz_offset) * GYRO_Z_SIGN;
      float rawAccel = getForwardAccel(a);

      // 三軸加速度低通濾波 (計算 3D 傾角)
      fAx = fAx * 0.80 + a.acceleration.x * 0.20;
      fAy = fAy * 0.80 + a.acceleration.y * 0.20;
      fAz = fAz * 0.80 + a.acceleration.z * 0.20;

      if (abs(gx) > IDLE_MOTION_GYRO_TH || abs(gz) > IDLE_MOTION_GYRO_TH || abs(rawAccel - accelBaseline) > 0.6) {
        lastActivityTime = now;
      }

      // 4A. 摔車倒地自動求救判定 (傾角 > 65度持續 5 秒觸發摩斯 SOS，扶正 < 35度自動解除)
      float tiltDeg = getTiltAngleDeg();
      if (!crashSosActive) {
        if (tiltDeg > CRASH_TILT_DEG && abs(gx) < 25.0 && abs(gz) < 25.0) {
          if (crashTiltTimer == 0) crashTiltTimer = now;
          if (now - crashTiltTimer >= CRASH_HOLD_MS) {
            startCrashSos();
          }
        } else {
          crashTiltTimer = 0;
        }
      } else {
        if (tiltDeg < UPRIGHT_TILT_DEG) {
          stopCrashSos(); // 車子扶正立即自動解除 SOS！
        }
      }

      // 4B. ESS 急煞偵測
      filteredAccel = filteredAccel * 0.70 + rawAccel * 0.30;
      if (!isBraking) {
        accelBaseline = accelBaseline * 0.99 + filteredAccel * 0.01;
      } else {
        float decel = (accelBaseline - filteredAccel) * BRAKE_AXIS_SIGN;
        if (decel > HARD_BRAKE_THRESHOLD) {
          if (hardBrakeTimer == 0) hardBrakeTimer = now;
          if (now - hardBrakeTimer >= HARD_BRAKE_HOLD_MS) {
            if (!essActive) {
              essActive = true; essLedOn = false; lastEssBlink = now;
              updateBrakeTailLed();
              Serial.println("🚨 急煞爆閃觸發！");
            }
            essEndTime = now + ESS_MIN_FLASH_MS;
          }
        } else hardBrakeTimer = 0;
      }

      // 4C. 轉彎回正自動關燈
      if (currentState != OFF && currentState != HAZARD && !crashSosActive) {
        if (abs(gz) < GYRO_DEADZONE) gz = 0.0;
        turnAngle += gz * dt;
        bool isStraight = (abs(gz) < STRAIGHT_RATE) && (abs(gx) < STRAIGHT_RATE);

        if (currentState == LEFT_WAIT && turnAngle > START_TURN_ANGLE) currentState = LEFT_TURNING;
        else if (currentState == LEFT_TURNING) {
          if (turnAngle > FINISH_TURN_ANGLE && isStraight) {
            if (straightTimer == 0) straightTimer = now;
            if (now - straightTimer >= STRAIGHT_HOLD_MS) { Serial.println("✅ 左轉回正關燈"); turnOffSignal(); }
          } else straightTimer = 0;
        } else if (currentState == RIGHT_WAIT && turnAngle < -START_TURN_ANGLE) currentState = RIGHT_TURNING;
        else if (currentState == RIGHT_TURNING) {
          if (turnAngle < -FINISH_TURN_ANGLE && isStraight) {
            if (straightTimer == 0) straightTimer = now;
            if (now - straightTimer >= STRAIGHT_HOLD_MS) { Serial.println("✅ 右轉回正關燈"); turnOffSignal(); }
          } else straightTimer = 0;
        }

        if (now - lastPrintTime >= 250) {
          lastPrintTime = now;
          Serial.print("轉角:"); Serial.print(turnAngle, 1);
          Serial.print("° | 傾角:"); Serial.print(tiltDeg, 0);
          Serial.print("° | 暗度:"); Serial.println(currentDarkness);
        }
      }
    }
  }

  // 5. BLE 10Hz 即時遙測推送（僅在配對碼驗證通過後傳送；未通過時保持連線但不傳資料）
  if (bleConnected && blePinVerified && pTelemetryChr != nullptr && (now - lastBleNotifyMs >= 100)) {
    pushBleTelemetryNow();
    if (phoneGpsSpeedKmh > 2.0f) lastActivityTime = now; // GNSS 移動中也重置 5 分鐘靜止深睡計時
  }
}