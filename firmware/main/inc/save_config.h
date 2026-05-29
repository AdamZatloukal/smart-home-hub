#ifndef SAVE_CONFIG_H__
#define SAVE_CONFIG_H__

#ifdef __cplusplus
extern "C" {
#endif

#include "led.h"

typedef enum {
    color_config,
    brightness_config,
    speed_config,
    mode_config,
    onoff_config
}config_t;

typedef struct {
    rgb_color_t color;
    uint8_t brightness;
    uint16_t speed;
    uint8_t mode;
}sconfig_t;

extern rgb_color_t default_color;

void save_config(config_t config_type);
sconfig_t load_config(void);

void load_enabled();

#ifdef __cplusplus
}
#endif
#endif