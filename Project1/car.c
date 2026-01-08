#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 5   // Maximum parking capacity

// Structure to store car details
struct Car {
    char ownerName[30];
    char numberPlate[15];
    char carModel[20];
    char mobileNo[15];
};

// Queue declaration
struct Car parking[MAX];
int front = -1, rear = -1;

// Function to park a car (ENQUEUE)
void parkCar() {
    if (rear == MAX - 1) {
        printf("\nParking is FULL! No space available.\n");
        return;
    }

    struct Car c;

    printf("\nEnter Owner Name: ");
    scanf(" %[^\n]", c.ownerName);

    printf("Enter Car Number Plate: ");
    scanf(" %[^\n]", c.numberPlate);

    printf("Enter Car Model: ");
    scanf(" %[^\n]", c.carModel);

    printf("Enter Mobile Number: ");
    scanf(" %[^\n]", c.mobileNo);

    if (front == -1)
        front = 0;

    rear++;
    parking[rear] = c;

    printf("\nCar parked successfully.\n");
}

// Function to remove a car
void removeCar() {
    if (front == -1) {
        printf("\nParking is EMPTY! No cars to remove.\n");
        return;
    }

    char plate[15];
    printf("\nEnter Car Number Plate to remove: ");
    scanf(" %[^\n]", plate);

    int found = 0;
    int index = -1;
    for (int i = front; i <= rear; i++) {
        if (strcmp(parking[i].numberPlate, plate) == 0) {
            found = 1;
            index = i;
            break;
        }
    }

    if (!found) {
        printf("\nCar with number plate %s not found in parking.\n", plate);
        return;
    }

    printf("\n--- Car Leaving Parking ---");
    printf("\nOwner Name    : %s", parking[index].ownerName);
    printf("\nNumber Plate  : %s", parking[index].numberPlate);
    printf("\nCar Model     : %s", parking[index].carModel);
    printf("\nMobile Number : %s\n", parking[index].mobileNo);

    // Shift elements to the left
    for (int i = index; i < rear; i++) {
        parking[i] = parking[i+1];
    }

    rear--;

    if (front > rear) {
        front = rear = -1;
    }
}

// Function to display all parked cars
void displayParking() {
    if (front == -1) {
        printf("\nParking is EMPTY.\n");
        return;
    }

    printf("\n--- ALL PARKED CARS ---\n");
    for (int i = front; i <= rear; i++) {
        printf("\nCar %d:", i - front + 1);
        printf("\nOwner Name    : %s", parking[i].ownerName);
        printf("\nNumber Plate  : %s", parking[i].numberPlate);
        printf("\nCar Model     : %s", parking[i].carModel);
        printf("\nMobile Number : %s\n", parking[i].mobileNo);
    }
}

// Main function
int main() {
    int choice;

    while (1) {
        printf("\n\n===== CAR PARKING SYSTEM =====");
        printf("\n1. Park Car");
        printf("\n2. Remove Car");
        printf("\n3. Display All Parked Cars");
        printf("\n4. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice) {
        case 1:
            parkCar();
            break;
        case 2:
            removeCar();
            break;
        case 3:
            displayParking();
            break;
        case 4:
            printf("\nExiting system... Thank you!\n");
            exit(0);
        default:
            printf("\nInvalid choice! Try again.\n");
        }
    }
}
