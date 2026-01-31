#include <WiFi.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>
#include <ArduinoJson.h>

// --- Configuration ---
const char *SSID = "Your-Network-Name";
const char *PASSWORD = "Your-Network-Password";
const char *SERVER_URL = "ngrok-tunnel-URL_OR_backend-URL/update-seats";

int seatPins[4] = {18, 19, 21, 23};
bool seatState[4];

void setup()
{
  Serial.begin(115200);
  WiFi.begin(SSID, PASSWORD);
  Serial.print("Connecting to your WiFi...");
  while (WiFi.status() != WL_CONNECTED)
  {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected to WiFi!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  for (int i = 0; i < 4; i++)
  {
    pinMode(seatPins[i], INPUT_PULLUP);
  }
}

void loop()
{
  // 1) Read all 4 seat pins
  for (int i = 0; i < 4; i++)
  {
    // With INPUT_PULLUP: LOW means pressed/occupied, HIGH means free.
    // Adjust meaning as you like:
    seatState[i] = (digitalRead(seatPins[i]) == HIGH);  // true = available
  }

  if (WiFi.status() == WL_CONNECTED)
  {
    WiFiClientSecure client;
    client.setInsecure();

    HTTPClient http;

    if (!http.begin(client, SERVER_URL))
    {
      Serial.println("HTTP begin failed.");
      delay(2000);
      return;
    }

    http.addHeader("Content-Type", "application/json");

    StaticJsonDocument<256> doc;  // a bit larger for 4 values
    JsonArray arr = doc.createNestedArray("seats");

    // 2) Send all 4 seats
    for (int i = 0; i < 4; i++)
    {
      arr.add(seatState[i]);  // becomes true/false in JSON
    }

    String requestBody;
    serializeJson(doc, requestBody);
    Serial.print("Request body: ");
    Serial.println(requestBody);

    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0)
    {
      String response = http.getString();
      Serial.printf("HTTP Response code: %d\n", httpResponseCode);
      Serial.println(response);
    }
    else
    {
      Serial.printf("Error in HTTP request: %s\n", http.errorToString(httpResponseCode).c_str());
    }

    http.end();
  }
  else
  {
    Serial.println("WiFi Disconnected.");
  }

  delay(500); // avoid spamming your server; tweak as needed
}