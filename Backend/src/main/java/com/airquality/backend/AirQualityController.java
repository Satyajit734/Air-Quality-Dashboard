package com.airquality.backend;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AirQualityController {

    @Value("${openweather.api.key}")
    private String apiKey;

    @GetMapping("/air-quality")
    public String getAirQuality(
            @RequestParam String city,
            @RequestParam String country) {

        RestTemplate restTemplate = new RestTemplate();

        try {

            String geoUrl =
                    "https://api.openweathermap.org/geo/1.0/direct"
                    + "?q=" + city + "," + country
                    + "&limit=1"
                    + "&appid=" + apiKey;

            String geoResponse =
                    restTemplate.getForObject(
                            geoUrl,
                            String.class
                    );

            System.out.println("Geo Response: " + geoResponse);

            JsonMapper mapper = new JsonMapper();

            JsonNode data = mapper.readTree(geoResponse);

            if (data == null || data.isEmpty()) {
                return "{\"error\":\"City not found\"}";
            }

            double lat =
                    data.get(0)
                        .get("lat")
                        .asDouble();

            double lon =
                    data.get(0)
                        .get("lon")
                        .asDouble();

            System.out.println("Latitude: " + lat);
            System.out.println("Longitude: " + lon);

            String airUrl =
                    "https://api.openweathermap.org/data/2.5/air_pollution"
                    + "?lat=" + lat
                    + "&lon=" + lon
                    + "&appid=" + apiKey;

            String airResponse =
                    restTemplate.getForObject(
                            airUrl,
                            String.class
                    );

            System.out.println("Air Quality Response: " + airResponse);

            return airResponse;

        } catch (Exception e) {

            e.printStackTrace();

            return "{\"error\":\"Something went wrong\"}";
        }
    }
}