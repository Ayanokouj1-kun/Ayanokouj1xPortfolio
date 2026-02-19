// ---------- BLYNK TEMPLATE CREDENTIALS ----------
#define BLYNK_TEMPLATE_ID "TMPL6ccHeqWTt"
#define BLYNK_TEMPLATE_NAME "Emotion Room"
#define BLYNK_AUTH_TOKEN "MndvCD1IBfFpofuq3m9HYJRu22SMfQEA"

#define BLYNK_PRINT Serial

#include <WiFi.h>
#include <BlynkSimpleEsp32.h>
#include <DHT.h>

// ---------- OLED LIBRARIES ----------
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

// ---------- WIFI ----------
char ssid[] = "Gittas Boys";
char pass[] = "gittasAARRC22";

// ---------- SENSOR PINS ----------
#define DHTPIN 33
#define DHTTYPE DHT11
#define LDR_PIN 32

// ---------- OUTPUT PINS ----------
#define LED_CALM 25
#define LED_NEUTRAL 26
#define LED_STRESS 27
#define BUZZER 14

// ---------- OLED CONFIG ----------
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1
#define SDA_PIN 21
#define SCL_PIN 22

Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);

DHT dht(DHTPIN, DHTTYPE);
BlynkTimer timer;

// ---------- FUNCTION ----------
void readSensors() {
  float temperature = dht.readTemperature();
  float humidity = dht.readHumidity();
  int lightValue = analogRead(LDR_PIN);

  String mood = "Neutral";

  // ---------- LOGIC RULES ----------
  if (temperature < 28 && lightValue < 1500) {
    mood = "Calm";
  } 
  if (temperature >= 28 && temperature < 30) {
    mood = "Neutral";
  } 
  if (temperature >= 30 && lightValue > 3000) {
    mood = "Stress";
  }

  // ---------- LED & BUZZER ----------
  digitalWrite(LED_CALM, LOW);
  digitalWrite(LED_NEUTRAL, LOW);
  digitalWrite(LED_STRESS, LOW);
  digitalWrite(BUZZER, LOW);

  if (mood == "Calm") {
    digitalWrite(LED_CALM, HIGH);
  } 
  else if (mood == "Neutral") {
    digitalWrite(LED_NEUTRAL, HIGH);
  } 
  else if (mood == "Stress") {
    digitalWrite(LED_STRESS, HIGH);
    digitalWrite(BUZZER, HIGH);
  }

  // ---------- BLYNK DASHBOARD ----------
  Blynk.virtualWrite(V0, temperature);
  Blynk.virtualWrite(V1, humidity);
  Blynk.virtualWrite(V2, lightValue);
  Blynk.virtualWrite(V3, mood);

  // ---------- OLED DISPLAY ----------
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(0, 0);

  display.println("Emotion Room");
  display.println("----------------");
  display.print("Temp: ");
  display.print(temperature);
  display.println(" C");

  display.print("Humidity: ");
  display.print(humidity);
  display.println(" %");

  display.print("Light: ");
  display.println(lightValue);

  display.print("Mood: ");
  display.println(mood);

  display.display();

  // ---------- SERIAL MONITOR ----------
  Serial.print("Temp: ");
  Serial.print(temperature);
  Serial.print(" °C | Humidity: ");
  Serial.print(humidity);
  Serial.print(" % | Light: ");
  Serial.print(lightValue);
  Serial.print(" | Mood: ");
  Serial.println(mood);
}

void setup() {
  Serial.begin(9600);

  pinMode(LED_CALM, OUTPUT);
  pinMode(LED_NEUTRAL, OUTPUT);
  pinMode(LED_STRESS, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  dht.begin();

  // ---------- OLED INIT ----------
  Wire.begin(SDA_PIN, SCL_PIN);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("OLED not found");
    while (true);
  }

  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(0, 0);
  display.println("Emotion Room");
  display.println("Initializing...");
  display.display();

  Blynk.begin(BLYNK_AUTH_TOKEN, ssid, pass);

  timer.setInterval(2000L, readSensors);
}

void loop() {
  Blynk.run();
  timer.run();
}
