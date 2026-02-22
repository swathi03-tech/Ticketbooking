#include <stdio.h>
#include <stdlib.h>

int main() {
    float speed, rpm, fuel_level = 0.85, temperature = 80.0;
    int outside_temp = 27;
    char gear = 'D';

    // Get user input for simulation
    printf("Enter speed (km/h): ");
    scanf("%f", &speed);

    printf("Enter RPM (x1000): ");
    scanf("%f", &rpm);

    // Clear the screen
    system("cls || clear");

    // Tank-like ASCII dashboard
    printf("\n   ===================== TANK COMMAND PANEL =====================\n");
    printf("   |                                                            |\n");
    printf("   |   [ SPEED     ]   [ RPM        ]   [ FUEL      ]   [ TEMP ]|\n");
    printf("   |     %5.1f km/h     %4.1f x1000      %3.0f%%           %3.0f°C    |\n", speed, rpm, fuel_level*100, temperature);
    printf("   |------------------------------------------------------------|\n");
    printf("   | GEAR: %c        OUTSIDE TEMP: %d°C                            |\n", gear, outside_temp);
    printf("   |------------------------------------------------------------|\n");

    // Gauges with bars
    printf("   | SPEED  : |");
    for (int i = 0; i < (int)(speed / 10); i++) printf("=");
    printf(">\n");

    printf("   | RPM    : |");
    for (int i = 0; i < (int)rpm; i++) printf("#");
    printf(">\n");

    printf("   | FUEL   : |");
    for (int i = 0; i < (int)(fuel_level * 10); i++) printf("*");
    printf(">\n");

    printf("   | TEMP   : |");
    for (int i = 0; i < (int)(temperature / 10); i++) printf("+");
    printf(">\n");

    printf("   ==============================================================\n");
    printf("          <<<<<<< TANK SYSTEM READY FOR OPERATION >>>>>>>        \n");

    return 0;
}
