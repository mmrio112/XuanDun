package com.park.utmstack.service.app_info;

import org.springframework.core.io.ClassPathResource;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.park.utmstack.service.dto.app_info.AppInfoDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;

@Service
@Slf4j
public class AppInfoService {

    private static final String CLASSNAME = "AppInfoService";
    private static final AppInfoDto DEFAULT_APP_INFO = new AppInfoDto("dev", "community");

    public AppInfoDto loadVersionInfo() {
        final String ctx = "loadVersionInfo";
        ClassPathResource resource = new ClassPathResource("updates/version.json");
        if (!resource.exists()) {
            log.warn("{}: version file not found, using default app info", CLASSNAME + "." + ctx);
            return DEFAULT_APP_INFO;
        }

        try (InputStream inputStream = resource.getInputStream()) {
            ObjectMapper mapper = new ObjectMapper();
            return mapper.readValue(inputStream, AppInfoDto.class);
        } catch (IOException e) {
            log.warn("{}: Unable to read version file, using default app info: {}", CLASSNAME + "." + ctx, e.getMessage());
            return DEFAULT_APP_INFO;
        }
    }
}

