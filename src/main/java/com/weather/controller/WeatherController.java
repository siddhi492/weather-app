package com.weather.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
public class WeatherController {

	private final String API_KEY = "29aa1d7950c89518d52f4fdd7fa13488";
    private final String BASE_URL =
            "https://api.openweathermap.org/data/2.5/weather?q=%s&appid=%s&units=metric";

    @GetMapping("/weather")
    public Map getWeather(@RequestParam String city) {

        RestTemplate rest = new RestTemplate();

        String url = String.format(BASE_URL, city, API_KEY);

        return rest.getForObject(url, Map.class);
    }
}
